"use client";

import { memo, useId } from "react";
import { resolveArsenalAvatar } from "@/data/mock/arsenal-avatars";
import type { PlayerDisplayMode, TacticPlayer } from "@/components/tactical/types";

interface AnimatedPlayerProps {
  player: TacticPlayer;
  x: number;
  y: number;
  isActive?: boolean;
  isSelected?: boolean;
  learningMode?: boolean;
  displayMode?: PlayerDisplayMode;
  interactive?: boolean;
  showLabel?: boolean;
  registerRef?: (playerId: string, el: SVGGElement | null) => void;
  onPointerDown?: (e: React.PointerEvent<SVGGElement>, playerId: string) => void;
  onClick?: (playerId: string) => void;
}

export const AnimatedPlayer = memo(function AnimatedPlayer({
  player,
  x,
  y,
  isActive = false,
  isSelected = false,
  learningMode = false,
  displayMode,
  interactive = false,
  showLabel = true,
  registerRef,
  onPointerDown,
  onClick,
}: AnimatedPlayerProps) {
  const rawClipId = useId();
  const clipId = `tp-avatar-${rawClipId.replace(/[^a-zA-Z0-9_-]/g, "")}`;

  const effectiveMode: PlayerDisplayMode =
    displayMode ?? (learningMode ? "learning" : "marker");

  const isHome = player.team === "home";
  const isGK = player.position === "GK";
  const arsenalInfo = effectiveMode === "photo" ? resolveArsenalAvatar(player) : null;
  const isPhoto = effectiveMode === "photo" && arsenalInfo !== null;
  const isLearning = effectiveMode === "learning";

  // Distinct team colors: Blue for own team, Red for opponent
  const primaryFill = isHome ? (isGK ? "#1E40AF" : "#2563EB") : isGK ? "#991B1B" : "#DC2626";
  const darkShade = isHome ? "#1D4ED8" : "#B91C1C";
  const ringColor = "#FACC15";

  const radius = isPhoto ? 24 : isLearning ? 22 : 18.5;
  const displayName = arsenalInfo ? arsenalInfo.shortName : player.position;
  const displayNum = arsenalInfo ? arsenalInfo.number : player.number;

  return (
    <g
      ref={(el) => registerRef?.(player.id, el)}
      data-player-id={player.id}
      transform={`translate(${x.toFixed(2)}, ${y.toFixed(2)})`}
      role={interactive ? "button" : undefined}
      tabIndex={interactive ? 0 : undefined}
      aria-label={
        interactive
          ? `Pemain ${isHome ? (arsenalInfo?.fullName ?? "Tim Kita") : "Lawan"} nomor ${displayNum} posisi ${player.position}`
          : undefined
      }
      style={{
        cursor: interactive ? "grab" : "default",
        outline: "none",
        willChange: "transform",
      }}
      onPointerDown={(e) => {
        if (interactive && onPointerDown) onPointerDown(e, player.id);
      }}
      onClick={(e) => {
        if (onClick) {
          e.stopPropagation();
          onClick(player.id);
        }
      }}
      onKeyDown={(e) => {
        if (interactive && onClick && (e.key === "Enter" || e.key === " ")) {
          e.preventDefault();
          onClick(player.id);
        }
      }}
    >
      {/* Active highlight ring */}
      {isActive && (
        <>
          <circle
            r={radius + 11}
            fill={ringColor}
            fillOpacity={isLearning || isPhoto ? 0.3 : 0.18}
          />
          <circle
            r={radius + 6}
            fill="none"
            stroke={ringColor}
            strokeWidth={isLearning || isPhoto ? 3.5 : 2.6}
            strokeDasharray={isLearning || isPhoto ? undefined : "6 4"}
          />
        </>
      )}

      {/* Selected ring in editor */}
      {isSelected && (
        <circle
          r={radius + 8}
          fill="none"
          stroke="#FFFFFF"
          strokeWidth={2.5}
          strokeDasharray="5 3"
        />
      )}

      {/* Ground shadow */}
      <ellipse
        cx={0}
        cy={isLearning ? 24 : isPhoto ? 22 : 5}
        rx={isLearning ? 15 : radius - 2}
        ry={isLearning ? 6 : isPhoto ? 6.5 : radius - 3}
        fill="rgba(0,0,0,0.34)"
      />

      {isPhoto && arsenalInfo ? (
        /* Real Arsenal Player Portrait Mode */
        <g>
          <defs>
            <clipPath id={clipId}>
              <circle cx={0} cy={0} r={radius - 2.5} />
            </clipPath>
          </defs>

          <circle
            r={radius}
            fill={primaryFill}
            stroke="#FFFFFF"
            strokeWidth={isActive ? 2.8 : 2.2}
          />

          {/* Tighter uniform head-and-shoulders crop centered on player's face */}
          <image
            href={arsenalInfo.photoUrl}
            x={-(radius - 2) * 1.24}
            y={-(radius - 2) * 1.06}
            width={(radius - 2) * 2.48}
            height={(radius - 2) * 3.1}
            preserveAspectRatio="xMidYMin slice"
            clipPath={`url(#${clipId})`}
          />

          <circle
            r={radius - 2.2}
            fill="none"
            stroke={isActive ? ringColor : primaryFill}
            strokeWidth={isActive ? 2.2 : 1.6}
          />

          <g transform={`translate(${radius - 6}, ${-(radius - 6)})`}>
            <circle r={9.5} fill="#111111" stroke="#FFFFFF" strokeWidth={1.5} />
            <text
              x={0}
              y={3.5}
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize={9}
              fontWeight={800}
              style={{ fontVariantNumeric: "tabular-nums", userSelect: "none" }}
            >
              {displayNum}
            </text>
          </g>

          {showLabel && (
            <g transform={`translate(0, ${radius + 10})`}>
              <rect
                x={-(Math.max(24, displayName.length * 3.4 + 8))}
                y={-8}
                width={Math.max(48, displayName.length * 6.8 + 16)}
                height={16}
                rx={5}
                fill={isActive ? ringColor : "rgba(10,10,10,0.88)"}
              />
              <text
                x={0}
                y={3.5}
                textAnchor="middle"
                fill={isActive ? "#111111" : "#FFFFFF"}
                fontSize={10}
                fontWeight={700}
                style={{ userSelect: "none" }}
              >
                {displayName}
              </text>
            </g>
          )}
        </g>
      ) : isLearning ? (
        /* Kid-friendly recognizable jersey character */
        <g transform="translate(0, -4)">
          <path
            d="M -18 5 C -18 -5 -12 -9 -6 -9 L 6 -9 C 12 -9 18 -5 18 5 L 15 16 C 14 21 10 23 5 23 L -5 23 C -10 23 -14 21 -15 16 Z"
            fill={primaryFill}
            stroke="#FFFFFF"
            strokeWidth={2.4}
            strokeLinejoin="round"
          />
          <path
            d="M -6 -9 Q 0 -3 6 -9"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth={2}
          />
          <circle
            cx={0}
            cy={-16}
            r={8.5}
            fill={isHome ? "#FDE68A" : "#FCA5A5"}
            stroke="#FFFFFF"
            strokeWidth={2}
          />
          <path
            d="M -8 -18 A 8 8 0 0 1 8 -18"
            fill={isHome ? "#1E293B" : "#450A0A"}
          />
          <text
            x={0}
            y={12}
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize={14}
            fontWeight={800}
            style={{ fontVariantNumeric: "tabular-nums", userSelect: "none" }}
          >
            {player.number}
          </text>
          {showLabel && (isActive || isHome) && (
            <g transform="translate(0, 34)">
              <rect
                x={-26}
                y={-9}
                width={52}
                height={18}
                rx={9}
                fill={isActive ? ringColor : "rgba(17,17,17,0.82)"}
              />
              <text
                x={0}
                y={4}
                textAnchor="middle"
                fill={isActive ? "#111111" : "#FFFFFF"}
                fontSize={10.5}
                fontWeight={700}
                style={{ userSelect: "none" }}
              >
                {isActive && player.label ? player.label.split(" ")[0] : player.position}
              </text>
            </g>
          )}
        </g>
      ) : (
        /* Standard Football Manager style clean numbered marker */
        <g>
          <circle
            r={radius}
            fill={primaryFill}
            stroke="#FFFFFF"
            strokeWidth={isActive ? 2.8 : 2.1}
          />
          <circle
            r={radius - 3.5}
            fill="none"
            stroke={darkShade}
            strokeWidth={1.2}
          />
          <text
            x={0}
            y={5}
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize={13.5}
            fontWeight={700}
            style={{ fontVariantNumeric: "tabular-nums", userSelect: "none" }}
          >
            {player.number}
          </text>
          {showLabel && isHome && (
            <g transform={`translate(0, ${radius + 11})`}>
              <rect
                x={-20}
                y={-7}
                width={40}
                height={14}
                rx={4}
                fill={isActive ? "rgba(250,204,21,0.95)" : "rgba(10,10,10,0.72)"}
              />
              <text
                x={0}
                y={3.5}
                textAnchor="middle"
                fill={isActive ? "#111111" : "#FFFFFF"}
                fontSize={9.5}
                fontWeight={700}
                style={{ userSelect: "none" }}
              >
                {player.position}
              </text>
            </g>
          )}
        </g>
      )}
    </g>
  );
});
