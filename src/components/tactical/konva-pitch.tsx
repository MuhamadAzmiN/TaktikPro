"use client";

import { useEffect, useRef, useState } from "react";
import {
  Arc,
  Arrow,
  Circle,
  Group,
  Layer,
  Line,
  Rect,
  Stage,
  Text,
} from "react-konva";
import type Konva from "konva";
import type { SportFormatId } from "@/types";
import {
  BOARD_H,
  BOARD_W,
  type BoardAnnotation,
  type BoardToken,
  type PitchStyle,
  type TacticalTool,
} from "@/components/tactical/types";

interface KonvaPitchProps {
  formatId: Exclude<SportFormatId, "custom">;
  pitchStyle: PitchStyle;
  tool: TacticalTool;
  showAway: boolean;
  tokens: BoardToken[];
  annotations: BoardAnnotation[];
  selectedTokenId: string | null;
  stageRef: React.RefObject<Konva.Stage | null>;
  onSelectToken: (id: string | null) => void;
  onMoveToken: (id: string, x: number, y: number) => void;
  onAddAnnotation: (annotation: BoardAnnotation) => void;
}

const PAD = 32;
const INNER_W = BOARD_W - PAD * 2;
const INNER_H = BOARD_H - PAD * 2;

export function KonvaPitch({
  formatId,
  pitchStyle,
  tool,
  showAway,
  tokens,
  annotations,
  selectedTokenId,
  stageRef,
  onSelectToken,
  onMoveToken,
  onAddAnnotation,
}: KonvaPitchProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const [draft, setDraft] = useState<BoardAnnotation | null>(null);
  const isDrawingRef = useRef(false);

  const isFutsal = formatId === "futsal-5";
  const isBasketball = formatId === "basketball-5";
  const isGrass = pitchStyle === "grass";

  const bgColor = isBasketball
    ? isGrass
      ? "#A37042"
      : "#161616"
    : isGrass
      ? isFutsal
        ? "#1E4D3B"
        : "#185C34"
      : "#161616";
  const stripeColor = isBasketball
    ? isGrass
      ? "#9A673B"
      : "#1A1A1A"
    : isGrass
      ? isFutsal
        ? "#1E4D3B"
        : "#1D693C"
      : "#1B1B1B";
  const paintFill = isBasketball
    ? isGrass
      ? "#7D5029"
      : "#202020"
    : undefined;
  const lineColor = isGrass
    ? isBasketball
      ? "rgba(255,255,255,0.82)"
      : "rgba(255,255,255,0.72)"
    : "rgba(255,255,255,0.34)";

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const update = () => {
      const nextWidth = el.clientWidth;
      if (nextWidth > 0) setScale(nextWidth / BOARD_W);
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const getLogicalPointer = (stage: Konva.Stage) => {
    const pointer = stage.getPointerPosition();
    if (!pointer) return null;
    return {
      x: Math.max(0, Math.min(BOARD_W, pointer.x / scale)),
      y: Math.max(0, Math.min(BOARD_H, pointer.y / scale)),
    };
  };

  const handlePointerDown = (e: Konva.KonvaEventObject<MouseEvent | TouchEvent>) => {
    const stage = e.target.getStage();
    if (!stage) return;

    if (tool === "select") {
      if (e.target === stage || e.target.name() === "pitch-bg") {
        onSelectToken(null);
      }
      return;
    }

    const pos = getLogicalPointer(stage);
    if (!pos) return;
    isDrawingRef.current = true;
    setDraft({
      id: `ann-${Date.now()}`,
      kind: tool,
      points: [pos.x, pos.y, pos.x, pos.y],
      color: tool === "run" ? "#D4D4D4" : "#FFFFFF",
    });
  };

  const handlePointerMove = (e: Konva.KonvaEventObject<MouseEvent | TouchEvent>) => {
    if (!isDrawingRef.current || !draft) return;
    const stage = e.target.getStage();
    if (!stage) return;
    const pos = getLogicalPointer(stage);
    if (!pos) return;

    if (draft.kind === "draw") {
      setDraft({ ...draft, points: [...draft.points, pos.x, pos.y] });
    } else {
      setDraft({ ...draft, points: [draft.points[0], draft.points[1], pos.x, pos.y] });
    }
  };

  const handlePointerUp = () => {
    if (!isDrawingRef.current || !draft) return;
    isDrawingRef.current = false;
    const [x1, y1, x2, y2] = draft.points;
    const dist = Math.hypot(x2 - x1, y2 - y1);
    if (draft.kind === "draw" ? draft.points.length >= 6 : dist >= 16) {
      onAddAnnotation(draft);
    }
    setDraft(null);
  };

  const visibleTokens = tokens.filter((t) => showAway || t.team !== "away");
  const allAnnotations = draft ? [...annotations, draft] : annotations;

  const boxW = isFutsal ? 135 : 155;
  const boxH = isFutsal ? 280 : 340;
  const boxY = (BOARD_H - boxH) / 2;
  const goalBoxW = isFutsal ? 58 : 56;
  const goalBoxH = isFutsal ? 150 : 170;
  const goalBoxY = (BOARD_H - goalBoxH) / 2;

  return (
    <div
      ref={containerRef}
      className="tp-content-reveal w-full overflow-hidden rounded-xl border border-line bg-[#111111]"
      style={{
        aspectRatio: `${BOARD_W} / ${BOARD_H}`,
        cursor: tool === "select" ? "default" : "crosshair",
        touchAction: tool === "select" ? "auto" : "none",
      }}
    >
      <Stage
        ref={stageRef}
        width={BOARD_W * scale}
        height={BOARD_H * scale}
        scaleX={scale}
        scaleY={scale}
        onMouseDown={handlePointerDown}
        onMouseMove={handlePointerMove}
        onMouseUp={handlePointerUp}
        onMouseLeave={handlePointerUp}
        onTouchStart={handlePointerDown}
        onTouchMove={handlePointerMove}
        onTouchEnd={handlePointerUp}
      >
        {/* Pitch / Court Surface & Markings */}
        <Layer>
          <Rect x={0} y={0} width={BOARD_W} height={BOARD_H} fill={bgColor} name="pitch-bg" />

          {isBasketball ? (
            <>
              {/* Subtle hardwood court strips */}
              {Array.from({ length: 12 }, (_, i) => (
                <Rect
                  key={i}
                  x={PAD}
                  y={PAD + (INNER_H / 12) * i}
                  width={INNER_W}
                  height={INNER_H / 12}
                  fill={i % 2 === 0 ? bgColor : stripeColor}
                  name="pitch-bg"
                />
              ))}

              {/* Outer court boundary */}
              <Rect
                x={PAD}
                y={PAD}
                width={INNER_W}
                height={INNER_H}
                stroke={lineColor}
                strokeWidth={2.4}
                listening={false}
              />

              {/* Paint / Free-throw lanes */}
              <Rect
                x={PAD}
                y={BOARD_H / 2 - 82}
                width={190}
                height={164}
                fill={paintFill}
                stroke={lineColor}
                strokeWidth={2}
                listening={false}
              />
              <Rect
                x={BOARD_W - PAD - 190}
                y={BOARD_H / 2 - 82}
                width={190}
                height={164}
                fill={paintFill}
                stroke={lineColor}
                strokeWidth={2}
                listening={false}
              />

              {/* Half-court line & jump circle */}
              <Line
                points={[BOARD_W / 2, PAD, BOARD_W / 2, BOARD_H - PAD]}
                stroke={lineColor}
                strokeWidth={2}
                listening={false}
              />
              <Circle
                x={BOARD_W / 2}
                y={BOARD_H / 2}
                radius={60}
                stroke={lineColor}
                strokeWidth={2}
                listening={false}
              />
              <Circle
                x={BOARD_W / 2}
                y={BOARD_H / 2}
                radius={22}
                stroke={lineColor}
                strokeWidth={1.6}
                listening={false}
              />

              {/* Free-throw circles */}
              <Arc
                x={PAD + 190}
                y={BOARD_H / 2}
                innerRadius={60}
                outerRadius={60}
                angle={180}
                rotation={-90}
                stroke={lineColor}
                strokeWidth={2}
                listening={false}
              />
              <Arc
                x={PAD + 190}
                y={BOARD_H / 2}
                innerRadius={60}
                outerRadius={60}
                angle={180}
                rotation={90}
                stroke={lineColor}
                strokeWidth={1.6}
                dash={[7, 6]}
                listening={false}
              />
              <Arc
                x={BOARD_W - PAD - 190}
                y={BOARD_H / 2}
                innerRadius={60}
                outerRadius={60}
                angle={180}
                rotation={90}
                stroke={lineColor}
                strokeWidth={2}
                listening={false}
              />
              <Arc
                x={BOARD_W - PAD - 190}
                y={BOARD_H / 2}
                innerRadius={60}
                outerRadius={60}
                angle={180}
                rotation={-90}
                stroke={lineColor}
                strokeWidth={1.6}
                dash={[7, 6]}
                listening={false}
              />

              {/* Left 3-point line (corner + arc) */}
              <Line points={[PAD, 126, 189, 126]} stroke={lineColor} strokeWidth={2} listening={false} />
              <Line points={[PAD, 494, 189, 494]} stroke={lineColor} strokeWidth={2} listening={false} />
              <Arc
                x={84}
                y={BOARD_H / 2}
                innerRadius={212}
                outerRadius={212}
                angle={120.4}
                rotation={-60.2}
                stroke={lineColor}
                strokeWidth={2}
                listening={false}
              />

              {/* Right 3-point line (corner + arc) */}
              <Line points={[BOARD_W - PAD, 126, BOARD_W - 189, 126]} stroke={lineColor} strokeWidth={2} listening={false} />
              <Line points={[BOARD_W - PAD, 494, BOARD_W - 189, 494]} stroke={lineColor} strokeWidth={2} listening={false} />
              <Arc
                x={BOARD_W - 84}
                y={BOARD_H / 2}
                innerRadius={212}
                outerRadius={212}
                angle={120.4}
                rotation={119.8}
                stroke={lineColor}
                strokeWidth={2}
                listening={false}
              />

              {/* Restricted area arcs */}
              <Arc
                x={84}
                y={BOARD_H / 2}
                innerRadius={42}
                outerRadius={42}
                angle={180}
                rotation={-90}
                stroke={lineColor}
                strokeWidth={1.6}
                listening={false}
              />
              <Arc
                x={BOARD_W - 84}
                y={BOARD_H / 2}
                innerRadius={42}
                outerRadius={42}
                angle={180}
                rotation={90}
                stroke={lineColor}
                strokeWidth={1.6}
                listening={false}
              />

              {/* Backboards & Hoops */}
              <Line points={[72, 281, 72, 339]} stroke={lineColor} strokeWidth={3} listening={false} />
              <Circle x={84} y={BOARD_H / 2} radius={9} stroke={lineColor} strokeWidth={2.2} listening={false} />
              <Line points={[BOARD_W - 72, 281, BOARD_W - 72, 339]} stroke={lineColor} strokeWidth={3} listening={false} />
              <Circle x={BOARD_W - 84} y={BOARD_H / 2} radius={9} stroke={lineColor} strokeWidth={2.2} listening={false} />
            </>
          ) : (
            <>
              {/* Mowed grass stripes */}
              {!isFutsal &&
                Array.from({ length: 10 }, (_, i) => (
                  <Rect
                    key={i}
                    x={PAD + (INNER_W / 10) * i}
                    y={PAD}
                    width={INNER_W / 10}
                    height={INNER_H}
                    fill={i % 2 === 0 ? bgColor : stripeColor}
                    name="pitch-bg"
                  />
                ))}

              {/* Outer boundary */}
              <Rect
                x={PAD}
                y={PAD}
                width={INNER_W}
                height={INNER_H}
                stroke={lineColor}
                strokeWidth={2.2}
                listening={false}
              />

              {/* Halfway line & center circle */}
              <Line
                points={[BOARD_W / 2, PAD, BOARD_W / 2, BOARD_H - PAD]}
                stroke={lineColor}
                strokeWidth={2}
                listening={false}
              />
              <Circle
                x={BOARD_W / 2}
                y={BOARD_H / 2}
                radius={isFutsal ? 68 : 78}
                stroke={lineColor}
                strokeWidth={2}
                listening={false}
              />
              <Circle x={BOARD_W / 2} y={BOARD_H / 2} radius={4} fill={lineColor} listening={false} />

              {/* Penalty areas */}
              {isFutsal ? (
                <>
                  <Arc
                    x={PAD}
                    y={BOARD_H / 2}
                    innerRadius={128}
                    outerRadius={128}
                    angle={180}
                    rotation={-90}
                    stroke={lineColor}
                    strokeWidth={2}
                    listening={false}
                  />
                  <Arc
                    x={BOARD_W - PAD}
                    y={BOARD_H / 2}
                    innerRadius={128}
                    outerRadius={128}
                    angle={180}
                    rotation={90}
                    stroke={lineColor}
                    strokeWidth={2}
                    listening={false}
                  />
                  <Circle x={PAD + 128} y={BOARD_H / 2} radius={3.5} fill={lineColor} listening={false} />
                  <Circle x={BOARD_W - PAD - 128} y={BOARD_H / 2} radius={3.5} fill={lineColor} listening={false} />
                </>
              ) : (
                <>
                  <Rect x={PAD} y={boxY} width={boxW} height={boxH} stroke={lineColor} strokeWidth={2} listening={false} />
                  <Rect x={PAD} y={goalBoxY} width={goalBoxW} height={goalBoxH} stroke={lineColor} strokeWidth={2} listening={false} />
                  <Circle x={PAD + 105} y={BOARD_H / 2} radius={3.5} fill={lineColor} listening={false} />

                  <Rect
                    x={BOARD_W - PAD - boxW}
                    y={boxY}
                    width={boxW}
                    height={boxH}
                    stroke={lineColor}
                    strokeWidth={2}
                    listening={false}
                  />
                  <Rect
                    x={BOARD_W - PAD - goalBoxW}
                    y={goalBoxY}
                    width={goalBoxW}
                    height={goalBoxH}
                    stroke={lineColor}
                    strokeWidth={2}
                    listening={false}
                  />
                  <Circle x={BOARD_W - PAD - 105} y={BOARD_H / 2} radius={3.5} fill={lineColor} listening={false} />
                </>
              )}

              {/* Goals */}
              <Rect x={PAD - 12} y={BOARD_H / 2 - 44} width={12} height={88} stroke={lineColor} strokeWidth={2} listening={false} />
              <Rect x={BOARD_W - PAD} y={BOARD_H / 2 - 44} width={12} height={88} stroke={lineColor} strokeWidth={2} listening={false} />
            </>
          )}
        </Layer>

        {/* Drawing Annotations Layer */}
        <Layer listening={false}>
          {allAnnotations.map((ann) => {
            if (ann.kind === "draw") {
              return (
                <Line
                  key={ann.id}
                  points={ann.points}
                  stroke={ann.color}
                  strokeWidth={2.5}
                  tension={0.4}
                  lineCap="round"
                  lineJoin="round"
                />
              );
            }
            return (
              <Arrow
                key={ann.id}
                points={ann.points}
                stroke={ann.color}
                fill={ann.color}
                strokeWidth={ann.kind === "run" ? 2.2 : 2.8}
                pointerLength={11}
                pointerWidth={9}
                dash={ann.kind === "run" ? [9, 6] : undefined}
              />
            );
          })}
        </Layer>

        {/* Players & Ball Layer */}
        <Layer>
          {visibleTokens.map((token) => {
            const isSelected = token.id === selectedTokenId;
            if (token.team === "ball") {
              return (
                <Group
                  key={token.id}
                  x={token.x}
                  y={token.y}
                  draggable={tool === "select"}
                  onClick={() => onSelectToken(token.id)}
                  onTap={() => onSelectToken(token.id)}
                  onDragEnd={(e) =>
                    onMoveToken(
                      token.id,
                      Math.max(PAD, Math.min(BOARD_W - PAD, e.target.x())),
                      Math.max(PAD, Math.min(BOARD_H - PAD, e.target.y()))
                    )
                  }
                >
                  <Circle radius={10} fill="#FFFFFF" stroke="#050505" strokeWidth={2.2} />
                  <Circle radius={3.5} fill="#050505" />
                </Group>
              );
            }

            const isHome = token.team === "home";
            const fill = isHome ? "#FFFFFF" : "#0A0A0A";
            const stroke = isHome ? "#050505" : "#E5E5E5";
            const textColor = isHome ? "#050505" : "#FFFFFF";

            return (
              <Group
                key={token.id}
                x={token.x}
                y={token.y}
                draggable={tool === "select"}
                onClick={() => onSelectToken(token.id)}
                onTap={() => onSelectToken(token.id)}
                onDragEnd={(e) =>
                  onMoveToken(
                    token.id,
                    Math.max(PAD, Math.min(BOARD_W - PAD, e.target.x())),
                    Math.max(PAD, Math.min(BOARD_H - PAD, e.target.y()))
                  )
                }
              >
                {isSelected && (
                  <Circle
                    radius={25}
                    stroke="#FFFFFF"
                    strokeWidth={2}
                    dash={[5, 4]}
                    opacity={0.95}
                  />
                )}
                <Circle
                  radius={19}
                  fill={fill}
                  stroke={stroke}
                  strokeWidth={2.2}
                />
                <Text
                  text={String(token.number)}
                  fontSize={13}
                  fontStyle="bold"
                  fontFamily="Inter, system-ui, sans-serif"
                  fill={textColor}
                  width={38}
                  height={38}
                  offsetX={19}
                  offsetY={19}
                  align="center"
                  verticalAlign="middle"
                  listening={false}
                />
                <Text
                  text={token.label}
                  y={23}
                  width={88}
                  offsetX={44}
                  align="center"
                  fontSize={10.5}
                  fontStyle="600"
                  fontFamily="Inter, system-ui, sans-serif"
                  fill="#FFFFFF"
                  listening={false}
                />
              </Group>
            );
          })}
        </Layer>
      </Stage>
    </div>
  );
}
