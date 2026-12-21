import { PITCH_H, PITCH_PAD, PITCH_W, type TacticTemplate } from "@/components/tactical/types";

interface TacticsPreviewProps {
  template: TacticTemplate;
  className?: string;
  featured?: boolean;
}

/** Crisp miniature tactical diagram thumbnail using each template's real positions & arrows. */
export function TacticsPreview({
  template,
  className = "",
  featured = false,
}: TacticsPreviewProps) {
  const firstStep = template.steps[0];
  const lastStep = template.steps[template.steps.length - 1] ?? firstStep;
  const positions = firstStep?.playerPositions ?? {};
  const previewArrows = lastStep?.arrows?.length ? lastStep.arrows : firstStep?.arrows ?? [];
  const ball = firstStep?.ballStart ?? { x: 500, y: 310 };
  const innerW = PITCH_W - PITCH_PAD * 2;
  const innerH = PITCH_H - PITCH_PAD * 2;
  const baseGreen = "#185A34";
  const stripeGreen = "#1B6339";

  return (
    <div
      className={`relative w-full overflow-hidden rounded-xl bg-[#185A34] ${className}`}
      style={{ aspectRatio: "16 / 10" }}
    >
      <svg
        viewBox={`0 0 ${PITCH_W} ${PITCH_H}`}
        className="block h-full w-full"
        aria-hidden="true"
      >
        <rect x={0} y={0} width={PITCH_W} height={PITCH_H} fill={baseGreen} />
        {Array.from({ length: 10 }, (_, i) => (
          <rect
            key={i}
            x={PITCH_PAD + (innerW / 10) * i}
            y={PITCH_PAD}
            width={innerW / 10 + 1}
            height={innerH}
            fill={i % 2 === 0 ? baseGreen : stripeGreen}
          />
        ))}
        <g stroke="rgba(255,255,255,0.52)" strokeWidth={featured ? 2.6 : 3} fill="none">
          <rect x={PITCH_PAD} y={PITCH_PAD} width={innerW} height={innerH} />
          <line x1={PITCH_W / 2} y1={PITCH_PAD} x2={PITCH_W / 2} y2={PITCH_H - PITCH_PAD} />
          <circle cx={PITCH_W / 2} cy={PITCH_H / 2} r={74} />
          <circle cx={PITCH_W / 2} cy={PITCH_H / 2} r={4} fill="rgba(255,255,255,0.52)" stroke="none" />
          <rect x={PITCH_PAD} y={(PITCH_H - 340) / 2} width={150} height={340} />
          <rect x={PITCH_W - PITCH_PAD - 150} y={(PITCH_H - 340) / 2} width={150} height={340} />
        </g>

        {/* Subtle zone wash */}
        {firstStep?.zones?.map((z) => (
          <rect
            key={z.id}
            x={z.x}
            y={z.y}
            width={z.width}
            height={z.height}
            rx={10}
            fill={z.color === "red" ? "rgba(220,38,38,0.22)" : "rgba(59,130,246,0.22)"}
            stroke="rgba(255,255,255,0.5)"
            strokeWidth={2.5}
            strokeDasharray="9 7"
          />
        ))}

        {/* Tactical movement lines */}
        {previewArrows.slice(0, 3).map((arr) => (
          <line
            key={arr.id}
            x1={arr.from.x}
            y1={arr.from.y}
            x2={arr.to.x}
            y2={arr.to.y}
            stroke={
              arr.kind === "shoot"
                ? "#FCA5A5"
                : arr.kind === "run"
                  ? "#FDE047"
                  : "rgba(255,255,255,0.92)"
            }
            strokeWidth={featured ? 4.5 : 5.5}
            strokeDasharray={arr.kind === "run" ? "13 9" : undefined}
            strokeLinecap="round"
          />
        ))}

        {/* Player tokens */}
        {template.players.map((p) => {
          const pos = positions[p.id];
          if (!pos) return null;
          const isActive = firstStep?.activePlayerIds.includes(p.id);
          return (
            <g key={p.id} transform={`translate(${pos.x}, ${pos.y})`}>
              {isActive && (
                <circle r={featured ? 28 : 30} fill="rgba(250,204,21,0.24)" stroke="#FACC15" strokeWidth={4} />
              )}
              <circle
                r={featured ? 19 : 20}
                fill={p.team === "home" ? "#2563EB" : "#DC2626"}
                stroke="#FFFFFF"
                strokeWidth={3}
              />
            </g>
          );
        })}

        {/* Ball */}
        <circle cx={ball.x} cy={ball.y} r={11} fill="#FFFFFF" stroke="#111111" strokeWidth={2.5} />
      </svg>
    </div>
  );
}
