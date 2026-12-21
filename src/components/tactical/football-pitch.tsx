"use client";

import { forwardRef, useCallback, useImperativeHandle, useRef, useState } from "react";
import { AnimatedPlayer } from "@/components/tactical/animated-player";
import {
  clampToPitch,
  PITCH_H,
  PITCH_PAD,
  PITCH_W,
  type EditorTool,
  type PitchTheme,
  type PlayerDisplayMode,
  type Point2D,
  type TacticArrow,
  type TacticDefenseLine,
  type TacticNoteMarker,
  type TacticPlayer,
  type TacticZone,
} from "@/components/tactical/types";

export interface FootballPitchHandle {
  /** Directly mutates SVG transforms on players, ball, and trail without React re-renders. */
  setFrame: (
    positions: Record<string, Point2D>,
    ball: Point2D,
    ballSpinDeg?: number,
    ballLiftPx?: number,
    ballTrailPath?: string,
    ballTrailOpacity?: number
  ) => void;
}

interface FootballPitchProps {
  players: TacticPlayer[];
  positions: Record<string, Point2D>;
  ball: Point2D;
  arrows?: TacticArrow[];
  zones?: TacticZone[];
  defenseLines?: TacticDefenseLine[];
  notes?: TacticNoteMarker[];
  activePlayerIds?: string[];
  selectedPlayerId?: string | null;
  learningMode?: boolean;
  displayMode?: PlayerDisplayMode;
  pitchTheme?: PitchTheme;
  showAway?: boolean;
  showLabels?: boolean;
  /** Optional editor interactivity */
  editorTool?: EditorTool;
  isEditor?: boolean;
  onSelectPlayer?: (playerId: string | null) => void;
  onMovePlayer?: (playerId: string, pt: Point2D) => void;
  onMovePlayerEnd?: () => void;
  onMoveBall?: (pt: Point2D) => void;
  onAddArrow?: (arrow: TacticArrow) => void;
  onAddZone?: (zone: TacticZone) => void;
  onAddDefenseLine?: (line: TacticDefenseLine) => void;
  onAddNote?: (pt: Point2D) => void;
  onDeleteNote?: (id: string) => void;
  className?: string;
}

/** Builds a smooth wavy SVG path between two points for dribbling trajectories. */
function buildWavyPath(from: Point2D, to: Point2D): string {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const len = Math.hypot(dx, dy);
  if (len < 12) return `M ${from.x} ${from.y} L ${to.x} ${to.y}`;
  const ux = dx / len;
  const uy = dy / len;
  const nx = -uy;
  const ny = ux;
  const waves = Math.max(2, Math.round(len / 24));
  const amp = 7;
  let d = `M ${from.x} ${from.y}`;
  for (let i = 0; i < waves; i++) {
    const t1 = (i + 0.5) / waves;
    const t2 = (i + 1) / waves;
    const sign = i % 2 === 0 ? 1 : -1;
    const cx = from.x + dx * t1 + nx * amp * sign;
    const cy = from.y + dy * t1 + ny * amp * sign;
    const ex = from.x + dx * t2;
    const ey = from.y + dy * t2;
    d += ` Q ${cx} ${cy} ${ex} ${ey}`;
  }
  return d;
}

function shortenEnd(from: Point2D, to: Point2D, amount: number): Point2D {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const len = Math.hypot(dx, dy);
  if (len <= amount + 4) return to;
  return {
    x: to.x - (dx / len) * amount,
    y: to.y - (dy / len) * amount,
  };
}

export const FootballPitch = forwardRef<FootballPitchHandle, FootballPitchProps>(
  function FootballPitch(
    {
      players,
      positions,
      ball,
      arrows = [],
      zones = [],
      defenseLines = [],
      notes = [],
      activePlayerIds = [],
      selectedPlayerId = null,
      learningMode = false,
      displayMode,
      pitchTheme = "grass",
      showAway = true,
      showLabels = true,
      editorTool = "select",
      isEditor = false,
      onSelectPlayer,
      onMovePlayer,
      onMovePlayerEnd,
      onMoveBall,
      onAddArrow,
      onAddZone,
      onAddDefenseLine,
      onAddNote,
      onDeleteNote,
      className = "",
    },
    ref
  ) {
  const svgRef = useRef<SVGSVGElement>(null);
  const playerNodeRefs = useRef<Map<string, SVGGElement>>(new Map());
  const ballGroupRef = useRef<SVGGElement>(null);
  const ballBodyRef = useRef<SVGGElement>(null);
  const ballShadowRef = useRef<SVGEllipseElement>(null);
  const ballTrailRef = useRef<SVGPathElement>(null);
  const dragTargetRef = useRef<{ type: "player" | "ball"; id?: string } | null>(null);
  const [drawStart, setDrawStart] = useState<Point2D | null>(null);
  const [drawCurrent, setDrawCurrent] = useState<Point2D | null>(null);

  const registerPlayerRef = useCallback((playerId: string, el: SVGGElement | null) => {
    if (el) {
      playerNodeRefs.current.set(playerId, el);
    } else {
      playerNodeRefs.current.delete(playerId);
    }
  }, []);

  useImperativeHandle(
    ref,
    () => ({
      setFrame(
        nextPositions,
        nextBall,
        ballSpinDeg = 0,
        ballLiftPx = 0,
        ballTrailPath = "",
        ballTrailOpacity = 0
      ) {
        playerNodeRefs.current.forEach((node, id) => {
          const p = nextPositions[id];
          if (p) {
            node.setAttribute("transform", `translate(${p.x.toFixed(2)}, ${p.y.toFixed(2)})`);
          }
        });
        if (ballTrailRef.current) {
          ballTrailRef.current.setAttribute("d", ballTrailPath);
          ballTrailRef.current.setAttribute("opacity", ballTrailOpacity.toFixed(2));
        }
        if (ballGroupRef.current) {
          ballGroupRef.current.setAttribute(
            "transform",
            `translate(${nextBall.x.toFixed(2)}, ${nextBall.y.toFixed(2)})`
          );
        }
        if (ballBodyRef.current) {
          const liftScale = 1 + ballLiftPx * 0.018;
          ballBodyRef.current.setAttribute(
            "transform",
            `translate(0, ${(-ballLiftPx).toFixed(2)}) scale(${liftScale.toFixed(3)}) rotate(${ballSpinDeg.toFixed(1)})`
          );
        }
        if (ballShadowRef.current) {
          const shadowScale = Math.max(0.65, 1 - ballLiftPx * 0.025);
          ballShadowRef.current.setAttribute("rx", (9 * shadowScale).toFixed(2));
          ballShadowRef.current.setAttribute("ry", (3.5 * shadowScale).toFixed(2));
          ballShadowRef.current.setAttribute(
            "fill-opacity",
            Math.max(0.18, 0.35 - ballLiftPx * 0.015).toFixed(2)
          );
        }
      },
    }),
    []
  );

  const isGrass = pitchTheme === "grass";
  const baseBg = isGrass ? "#1B6838" : "#18181B";
  const stripeBg = isGrass ? "#207340" : "#1E1E22";
  const lineCol = isGrass ? "rgba(255,255,255,0.82)" : "rgba(255,255,255,0.42)";
  const innerW = PITCH_W - PITCH_PAD * 2;
  const innerH = PITCH_H - PITCH_PAD * 2;
  const penaltyW = 152;
  const penaltyH = 344;
  const goalAreaW = 54;
  const goalAreaH = 164;

  const toLogical = (e: React.PointerEvent<SVGSVGElement>): Point2D => {
    const svg = svgRef.current;
    if (!svg) return { x: 0, y: 0 };
    const rect = svg.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * PITCH_W,
      y: ((e.clientY - rect.top) / rect.height) * PITCH_H,
    };
  };

  const handlePlayerPointerDown = (
    e: React.PointerEvent<SVGGElement>,
    playerId: string
  ) => {
    if (!isEditor || editorTool !== "select") return;
    e.stopPropagation();
    svgRef.current?.setPointerCapture(e.pointerId);
    dragTargetRef.current = { type: "player", id: playerId };
    onSelectPlayer?.(playerId);
  };

  const handleBallPointerDown = (e: React.PointerEvent<SVGGElement>) => {
    if (!isEditor || editorTool !== "select") return;
    e.stopPropagation();
    svgRef.current?.setPointerCapture(e.pointerId);
    dragTargetRef.current = { type: "ball" };
  };

  const handleSvgPointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!isEditor) return;
    const pt = clampToPitch(toLogical(e), 4);

    if (editorTool === "select") {
      onSelectPlayer?.(null);
      return;
    }

    if (editorTool === "note") {
      onAddNote?.(pt);
      return;
    }

    svgRef.current?.setPointerCapture(e.pointerId);
    setDrawStart(pt);
    setDrawCurrent(pt);
  };

  const handleSvgPointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!isEditor) return;
    const pt = clampToPitch(toLogical(e), 6);

    if (dragTargetRef.current) {
      if (dragTargetRef.current.type === "player" && dragTargetRef.current.id) {
        onMovePlayer?.(dragTargetRef.current.id, pt);
      } else if (dragTargetRef.current.type === "ball") {
        onMoveBall?.(pt);
      }
      return;
    }

    if (drawStart) {
      setDrawCurrent(pt);
    }
  };

  const handleSvgPointerUp = (e: React.PointerEvent<SVGSVGElement>) => {
    if (svgRef.current?.hasPointerCapture(e.pointerId)) {
      svgRef.current.releasePointerCapture(e.pointerId);
    }

    if (dragTargetRef.current) {
      dragTargetRef.current = null;
      onMovePlayerEnd?.();
      return;
    }

    if (drawStart && drawCurrent) {
      const start = drawStart;
      const end = drawCurrent;
      const dist = Math.hypot(end.x - start.x, end.y - start.y);

      if (dist >= 20) {
        if (editorTool === "pass" || editorTool === "run" || editorTool === "dribble") {
          onAddArrow?.({
            id: `arr-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
            kind: editorTool,
            from: start,
            to: end,
          });
        } else if (editorTool === "zone") {
          onAddZone?.({
            id: `zone-${Date.now()}`,
            x: Math.min(start.x, end.x),
            y: Math.min(start.y, end.y),
            width: Math.abs(end.x - start.x),
            height: Math.abs(end.y - start.y),
            color: "blue",
            label: "Area",
          });
        } else if (editorTool === "defenseLine") {
          onAddDefenseLine?.({
            id: `dl-${Date.now()}`,
            points: [start, end],
            team: "home",
            label: "Garis bertahan",
          });
        }
      }
    }

    setDrawStart(null);
    setDrawCurrent(null);
  };

  const visiblePlayers = players.filter((p) => showAway || p.team !== "away");

  const zoneFill = (color?: TacticZone["color"]) => {
    switch (color) {
      case "red":
        return { fill: "rgba(220, 38, 38, 0.22)", stroke: "rgba(252, 165, 165, 0.85)" };
      case "amber":
        return { fill: "rgba(250, 204, 21, 0.22)", stroke: "rgba(253, 224, 71, 0.9)" };
      case "white":
        return { fill: "rgba(255, 255, 255, 0.14)", stroke: "rgba(255, 255, 255, 0.65)" };
      default:
        return { fill: "rgba(37, 99, 235, 0.24)", stroke: "rgba(147, 197, 253, 0.85)" };
    }
  };

  const arrowStyle = (kind: TacticArrow["kind"]) => {
    switch (kind) {
      case "pass":
        return { color: "#FFFFFF", marker: "url(#tp-arrow-white)", width: 3.2, dash: undefined };
      case "run":
        return { color: "#FDE047", marker: "url(#tp-arrow-yellow)", width: 2.8, dash: "9 6" };
      case "dribble":
        return { color: "#FDBA74", marker: "url(#tp-arrow-orange)", width: 2.8, dash: undefined };
      case "shoot":
        return { color: "#F87171", marker: "url(#tp-arrow-red)", width: 3.6, dash: undefined };
    }
  };

  const svgCursor =
    !isEditor || editorTool === "select"
      ? "default"
      : editorTool === "note"
        ? "cell"
        : "crosshair";

  return (
    <div
      className={`relative w-full overflow-hidden rounded-xl border border-line bg-[#111111] select-none ${className}`}
      style={{ aspectRatio: `${PITCH_W} / ${PITCH_H}` }}
    >
      <svg
        ref={svgRef}
        viewBox={`0 0 ${PITCH_W} ${PITCH_H}`}
        className="block h-full w-full"
        style={{
          cursor: svgCursor,
          touchAction: isEditor && editorTool !== "select" ? "none" : "pan-y",
        }}
        role="img"
        aria-label="Lapangan sepak bola taktik interaktif"
        onPointerDown={handleSvgPointerDown}
        onPointerMove={handleSvgPointerMove}
        onPointerUp={handleSvgPointerUp}
      >
        <defs>
          <marker id="tp-arrow-white" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#FFFFFF" />
          </marker>
          <marker id="tp-arrow-yellow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#FDE047" />
          </marker>
          <marker id="tp-arrow-orange" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#FDBA74" />
          </marker>
          <marker id="tp-arrow-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#F87171" />
          </marker>
          <linearGradient id="tp-ball-trail-grad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.65" />
          </linearGradient>
        </defs>

        {/* Pitch outer grass */}
        <rect x={0} y={0} width={PITCH_W} height={PITCH_H} fill={baseBg} />

        {/* Mowed grass stripes */}
        {Array.from({ length: 12 }, (_, i) => (
          <rect
            key={i}
            x={PITCH_PAD + (innerW / 12) * i}
            y={PITCH_PAD}
            width={innerW / 12 + 0.5}
            height={innerH}
            fill={i % 2 === 0 ? baseBg : stripeBg}
          />
        ))}

        {/* Field regulation markings */}
        <g stroke={lineCol} strokeWidth={2.2} fill="none" pointerEvents="none">
          {/* Outer touchlines */}
          <rect x={PITCH_PAD} y={PITCH_PAD} width={innerW} height={innerH} />
          {/* Halfway line */}
          <line x1={PITCH_W / 2} y1={PITCH_PAD} x2={PITCH_W / 2} y2={PITCH_H - PITCH_PAD} />
          {/* Center circle & spot */}
          <circle cx={PITCH_W / 2} cy={PITCH_H / 2} r={74} />
          <circle cx={PITCH_W / 2} cy={PITCH_H / 2} r={4} fill={lineCol} stroke="none" />

          {/* Left penalty box */}
          <rect x={PITCH_PAD} y={(PITCH_H - penaltyH) / 2} width={penaltyW} height={penaltyH} />
          <rect x={PITCH_PAD} y={(PITCH_H - goalAreaH) / 2} width={goalAreaW} height={goalAreaH} />
          <circle cx={PITCH_PAD + 106} cy={PITCH_H / 2} r={3.5} fill={lineCol} stroke="none" />
          <path d={`M ${PITCH_PAD + penaltyW} ${PITCH_H / 2 - 58} A 72 72 0 0 1 ${PITCH_PAD + penaltyW} ${PITCH_H / 2 + 58}`} />

          {/* Right penalty box */}
          <rect x={PITCH_W - PITCH_PAD - penaltyW} y={(PITCH_H - penaltyH) / 2} width={penaltyW} height={penaltyH} />
          <rect x={PITCH_W - PITCH_PAD - goalAreaW} y={(PITCH_H - goalAreaH) / 2} width={goalAreaW} height={goalAreaH} />
          <circle cx={PITCH_W - PITCH_PAD - 106} cy={PITCH_H / 2} r={3.5} fill={lineCol} stroke="none" />
          <path d={`M ${PITCH_W - PITCH_PAD - penaltyW} ${PITCH_H / 2 - 58} A 72 72 0 0 0 ${PITCH_W - PITCH_PAD - penaltyW} ${PITCH_H / 2 + 58}`} />

          {/* Corner arcs */}
          <path d={`M ${PITCH_PAD + 16} ${PITCH_PAD} A 16 16 0 0 1 ${PITCH_PAD} ${PITCH_PAD + 16}`} />
          <path d={`M ${PITCH_W - PITCH_PAD - 16} ${PITCH_PAD} A 16 16 0 0 0 ${PITCH_W - PITCH_PAD} ${PITCH_PAD + 16}`} />
          <path d={`M ${PITCH_PAD + 16} ${PITCH_H - PITCH_PAD} A 16 16 0 0 0 ${PITCH_PAD} ${PITCH_H - PITCH_PAD - 16}`} />
          <path d={`M ${PITCH_W - PITCH_PAD - 16} ${PITCH_H - PITCH_PAD} A 16 16 0 0 1 ${PITCH_W - PITCH_PAD} ${PITCH_H - PITCH_PAD - 16}`} />

          {/* Goals */}
          <rect
            x={PITCH_PAD - 14}
            y={PITCH_H / 2 - 44}
            width={14}
            height={88}
            fill="rgba(255,255,255,0.12)"
            strokeWidth={2}
          />
          <rect
            x={PITCH_W - PITCH_PAD}
            y={PITCH_H / 2 - 44}
            width={14}
            height={88}
            fill="rgba(255,255,255,0.12)"
            strokeWidth={2}
          />
        </g>

        {/* Highlighted Zones / Areas */}
        <g pointerEvents="none">
          {zones.map((z) => {
            const zc = zoneFill(z.color);
            return (
              <g key={z.id}>
                <rect
                  x={z.x}
                  y={z.y}
                  width={z.width}
                  height={z.height}
                  rx={10}
                  fill={zc.fill}
                  stroke={zc.stroke}
                  strokeWidth={1.8}
                  strokeDasharray="6 5"
                />
                {z.label && displayMode !== "photo" && (
                  <text
                    x={z.x + z.width / 2}
                    y={z.y + 18}
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize={11}
                    fontWeight={700}
                    style={{ textShadow: "0 1px 2px rgba(0,0,0,0.65)" }}
                  >
                    {z.label}
                  </text>
                )}
              </g>
            );
          })}
        </g>

        {/* Defense Lines */}
        <g pointerEvents="none">
          {defenseLines.map((dl) => {
            const [p1, p2] = dl.points;
            const stroke = dl.team === "home" ? "#93C5FD" : "#FCA5A5";
            return (
              <g key={dl.id}>
                <line
                  x1={p1.x}
                  y1={p1.y}
                  x2={p2.x}
                  y2={p2.y}
                  stroke={stroke}
                  strokeWidth={4}
                  strokeDasharray="10 6"
                  strokeLinecap="round"
                  opacity={0.9}
                />
                {dl.label && (
                  <g transform={`translate(${(p1.x + p2.x) / 2}, ${Math.min(p1.y, p2.y) - 10})`}>
                    <rect x={-42} y={-10} width={84} height={18} rx={4} fill="rgba(17,17,17,0.78)" />
                    <text x={0} y={3} textAnchor="middle" fill={stroke} fontSize={10} fontWeight={700}>
                      {dl.label}
                    </text>
                  </g>
                )}
              </g>
            );
          })}
        </g>

        {/* Tactical Arrows (Pass / Run / Dribble / Shoot) */}
        <g pointerEvents="none">
          {arrows.map((arr) => {
            const style = arrowStyle(arr.kind);
            const target = shortenEnd(arr.from, arr.to, 18);
            const midX = (arr.from.x + target.x) / 2;
            const midY = (arr.from.y + target.y) / 2;

            return (
              <g key={arr.id}>
                {arr.kind === "dribble" ? (
                  <path
                    d={buildWavyPath(arr.from, target)}
                    fill="none"
                    stroke={style.color}
                    strokeWidth={style.width}
                    strokeLinecap="round"
                    markerEnd={style.marker}
                    opacity={0.95}
                  />
                ) : (
                  <line
                    x1={arr.from.x}
                    y1={arr.from.y}
                    x2={target.x}
                    y2={target.y}
                    stroke={style.color}
                    strokeWidth={style.width}
                    strokeDasharray={style.dash}
                    strokeLinecap="round"
                    markerEnd={style.marker}
                    opacity={0.95}
                  />
                )}
                {arr.label && !learningMode && displayMode !== "photo" && (
                  <g transform={`translate(${midX}, ${midY - 12})`}>
                    <rect
                      x={-(arr.label.length * 3.5 + 10)}
                      y={-9}
                      width={arr.label.length * 7 + 20}
                      height={17}
                      rx={4}
                      fill="rgba(17,17,17,0.8)"
                    />
                    <text
                      x={0}
                      y={3}
                      textAnchor="middle"
                      fill="#FFFFFF"
                      fontSize={9.8}
                      fontWeight={600}
                    >
                      {arr.label}
                    </text>
                  </g>
                )}
              </g>
            );
          })}
        </g>

        {/* Live editor draw preview */}
        {isEditor && drawStart && drawCurrent && (
          <g pointerEvents="none" opacity={0.85}>
            {editorTool === "zone" ? (
              <rect
                x={Math.min(drawStart.x, drawCurrent.x)}
                y={Math.min(drawStart.y, drawCurrent.y)}
                width={Math.abs(drawCurrent.x - drawStart.x)}
                height={Math.abs(drawCurrent.y - drawStart.y)}
                rx={10}
                fill="rgba(37, 99, 235, 0.25)"
                stroke="#93C5FD"
                strokeWidth={2}
                strokeDasharray="6 4"
              />
            ) : editorTool === "defenseLine" ? (
              <line
                x1={drawStart.x}
                y1={drawStart.y}
                x2={drawCurrent.x}
                y2={drawCurrent.y}
                stroke="#93C5FD"
                strokeWidth={4}
                strokeDasharray="10 6"
              />
            ) : editorTool === "dribble" ? (
              <path
                d={buildWavyPath(drawStart, drawCurrent)}
                fill="none"
                stroke="#FDBA74"
                strokeWidth={2.8}
                markerEnd="url(#tp-arrow-orange)"
              />
            ) : (
              <line
                x1={drawStart.x}
                y1={drawStart.y}
                x2={drawCurrent.x}
                y2={drawCurrent.y}
                stroke={editorTool === "run" ? "#FDE047" : "#FFFFFF"}
                strokeWidth={3}
                strokeDasharray={editorTool === "run" ? "9 6" : undefined}
                markerEnd={
                  editorTool === "run" ? "url(#tp-arrow-yellow)" : "url(#tp-arrow-white)"
                }
              />
            )}
          </g>
        )}

        {/* Note markers */}
        {notes.map((n) => (
          <g
            key={n.id}
            transform={`translate(${n.x}, ${n.y})`}
            style={{ cursor: isEditor ? "pointer" : "default" }}
            onClick={(e) => {
              if (isEditor && onDeleteNote) {
                e.stopPropagation();
                onDeleteNote(n.id);
              }
            }}
          >
            <rect
              x={-(Math.max(46, n.text.length * 3.8 + 14))}
              y={-12}
              width={Math.max(92, n.text.length * 7.6 + 28)}
              height={24}
              rx={6}
              fill="#FFFFFF"
              stroke="#111111"
              strokeWidth={1.6}
            />
            <text
              x={0}
              y={4}
              textAnchor="middle"
              fill="#111111"
              fontSize={11}
              fontWeight={700}
              style={{ userSelect: "none" }}
            >
              {n.text}
            </text>
          </g>
        ))}

        {/* Players */}
        <g>
          {visiblePlayers.map((player) => {
            const pos = positions[player.id] ?? { x: PITCH_W / 2, y: PITCH_H / 2 };
            return (
              <AnimatedPlayer
                key={player.id}
                player={player}
                x={pos.x}
                y={pos.y}
                isActive={activePlayerIds.includes(player.id)}
                isSelected={selectedPlayerId === player.id}
                learningMode={learningMode}
                displayMode={displayMode}
                interactive={isEditor}
                showLabel={showLabels}
                registerRef={registerPlayerRef}
                onPointerDown={handlePlayerPointerDown}
                onClick={isEditor ? (id) => onSelectPlayer?.(id) : undefined}
              />
            );
          })}
        </g>

        {/* Dynamic broadcast-style ball flight trail (mutated directly at 60fps) */}
        <path
          ref={ballTrailRef}
          d=""
          fill="none"
          stroke="rgba(255,255,255,0.52)"
          strokeWidth={learningMode ? 5 : 4}
          strokeLinecap="round"
          pointerEvents="none"
          opacity={0}
        />

        {/* Football (Ball) with independent body spin & lift shadow */}
        <g
          ref={ballGroupRef}
          transform={`translate(${ball.x.toFixed(2)}, ${ball.y.toFixed(2)})`}
          style={{
            cursor: isEditor && editorTool === "select" ? "grab" : "default",
            willChange: "transform",
          }}
          onPointerDown={handleBallPointerDown}
          aria-label="Bola"
        >
          <ellipse
            ref={ballShadowRef}
            cx={0}
            cy={11}
            rx={9}
            ry={3.5}
            fill="#000000"
            fillOpacity={0.35}
          />
          <g ref={ballBodyRef}>
            <circle r={learningMode ? 11.5 : 9.5} fill="#FFFFFF" stroke="#111111" strokeWidth={2} />
            <polygon points="0,-4.5 4.2,-1.4 2.6,3.6 -2.6,3.6 -4.2,-1.4" fill="#111111" />
            <line x1="0" y1="-4.5" x2="0" y2="-9" stroke="#111111" strokeWidth={1.1} />
            <line x1="4.2" y1="-1.4" x2="8.2" y2="-2.8" stroke="#111111" strokeWidth={1.1} />
            <line x1="-4.2" y1="-1.4" x2="-8.2" y2="-2.8" stroke="#111111" strokeWidth={1.1} />
            <line x1="2.6" y1="3.6" x2="5.6" y2="7.2" stroke="#111111" strokeWidth={1.1} />
            <line x1="-2.6" y1="3.6" x2="-5.6" y2="7.2" stroke="#111111" strokeWidth={1.1} />
          </g>
        </g>
      </svg>
    </div>
  );
});
