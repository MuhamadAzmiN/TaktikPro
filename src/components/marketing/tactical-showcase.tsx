"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, MoveRight, RotateCcw } from "lucide-react";
import { PRIMARY_SPORT_FORMATS, SPORT_FORMATS } from "@/lib/sport-formats";
import type { SportFormatId } from "@/types";
import { useLanguage } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const W = 1000;
const H = 620;
const PAD = 34;
const IW = W - PAD * 2;
const IH = H - PAD * 2;

function toLandscape(slot: { x: number; y: number }) {
  return {
    cx: PAD + ((100 - slot.y) / 100) * IW,
    cy: PAD + (slot.x / 100) * IH,
  };
}

export function TacticalShowcase() {
  const { t } = useLanguage();
  const [formatId, setFormatId] = useState<SportFormatId>("football-11");
  const [formationIdx, setFormationIdx] = useState(0);
  const [showArrows, setShowArrows] = useState(true);
  const [surfaceMode, setSurfaceMode] = useState<"slate" | "classic">("slate");
  const [selectedSlotIdx, setSelectedSlotIdx] = useState<number>(0);

  const format = SPORT_FORMATS[formatId];
  const formation = format.formations[formationIdx] ?? format.formations[0];
  const activeSlot = formation.slots[selectedSlotIdx] ?? formation.slots[0];
  const isBasketball = formatId === "basketball-5";
  const isFutsal = formatId === "futsal-5";
  const isSlate = surfaceMode === "slate";

  const bgFill = isSlate
    ? "#141414"
    : isBasketball
      ? "#9C6A3E"
      : isFutsal
        ? "#1C4B3A"
        : "#1B5535";
  const stripeFill = isSlate
    ? "#191919"
    : isBasketball
      ? "#926137"
      : isFutsal
        ? "#1C4B3A"
        : "#21613E";
  const paintFill = isBasketball ? (isSlate ? "#1F1F1F" : "#754C28") : "none";
  const lineStroke = isSlate ? "rgba(255,255,255,0.28)" : "rgba(255,255,255,0.72)";
  const lineSubtle = isSlate ? "rgba(255,255,255,0.16)" : "rgba(255,255,255,0.45)";

  const handleFormatChange = (id: SportFormatId) => {
    setFormatId(id);
    setFormationIdx(0);
    setSelectedSlotIdx(0);
  };

  const points = formation.slots.map(toLandscape);

  // Clean passing chain between meaningful slots
  const passPairs: [number, number, boolean][] =
    points.length >= 5
      ? isBasketball
        ? [
            [0, 1, false],
            [0, 2, true],
            [1, 3, false],
          ]
        : [
            [0, 2, false],
            [2, Math.min(5, points.length - 2), false],
            [Math.min(5, points.length - 2), points.length - 1, true],
          ]
      : [];

  return (
    <div className="overflow-hidden rounded-xl border border-[#262626] bg-[#0B0B0B] text-white">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#222222] bg-[#101010] px-4 py-3 sm:px-5">
        <div className="flex flex-wrap items-center gap-2">
          <div
            className="inline-flex flex-wrap gap-1 rounded-lg border border-[#262626] bg-[#0A0A0A] p-0.5"
            role="tablist"
            aria-label={t("Pilih format lapangan", "Choose field format")}
          >
            {PRIMARY_SPORT_FORMATS.map((f) => (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={f.id === formatId}
                onClick={() => handleFormatChange(f.id)}
                className={cn(
                  "rounded-md px-2.5 py-1 text-xs font-medium transition-colors",
                  f.id === formatId
                    ? "bg-white text-[#111111]"
                    : "text-[#B3B3B3] hover:bg-white/10 hover:text-white"
                )}
              >
                {f.shortName}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setSurfaceMode((m) => (m === "slate" ? "classic" : "slate"))}
            className="inline-flex h-8 items-center rounded-md border border-[#2E2E2E] bg-[#161616] px-2.5 text-xs font-medium text-[#E5E5E5] transition-colors hover:bg-[#222222]"
          >
            {isSlate
              ? "Slate"
              : isBasketball
                ? t("Kayu", "Hardwood")
                : t("Rumput", "Grass")}
          </button>

          <button
            type="button"
            onClick={() => setShowArrows((prev) => !prev)}
            className={cn(
              "inline-flex h-8 items-center gap-1.5 rounded-md border px-2.5 text-xs font-medium transition-colors",
              showArrows
                ? "border-white/35 bg-white/15 text-white"
                : "border-[#2E2E2E] bg-[#161616] text-[#B3B3B3] hover:bg-[#222222]"
            )}
          >
            <MoveRight className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">{t("Jalur umpan", "Passing lanes")}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setFormationIdx(0);
              setSelectedSlotIdx(0);
              setShowArrows(true);
            }}
            aria-label={t("Reset preview formasi", "Reset formation preview")}
            className="inline-flex h-8 items-center gap-1 rounded-md border border-[#2E2E2E] bg-[#161616] px-2.5 text-xs font-medium text-[#D4D4D4] transition-colors hover:bg-[#222222] hover:text-white"
          >
            <RotateCcw className="h-3 w-3" aria-hidden="true" />
            <span className="hidden sm:inline">Reset</span>
          </button>
        </div>
      </div>

      {/* Main Layout */}
      <div className="grid lg:grid-cols-12">
        {/* Widescreen Pitch / Court Canvas */}
        <div className="bg-[#0B0B0B] p-4 sm:p-6 lg:col-span-8">
          <svg
            viewBox={`0 0 ${W} ${H}`}
            className="block w-full overflow-hidden rounded-lg border border-white/12"
            role="img"
            aria-label={`${format.name} tactical board showing ${formation.name}`}
          >
            <defs>
              <marker
                id="tp-arrow-solid"
                markerWidth="8"
                markerHeight="8"
                refX="6"
                refY="4"
                orient="auto"
              >
                <path d="M0,1 L7,4 L0,7 Z" fill="#FFFFFF" />
              </marker>
              <marker
                id="tp-arrow-dash"
                markerWidth="8"
                markerHeight="8"
                refX="6"
                refY="4"
                orient="auto"
              >
                <path d="M0,1 L7,4 L0,7 Z" fill="#D4D4D4" />
              </marker>
            </defs>

            {/* Surface */}
            <rect x="0" y="0" width={W} height={H} fill={bgFill} />

            {isBasketball ? (
              <>
                {Array.from({ length: 12 }, (_, i) => (
                  <rect
                    key={i}
                    x={PAD}
                    y={PAD + (IH / 12) * i}
                    width={IW}
                    height={IH / 12}
                    fill={i % 2 === 0 ? bgFill : stripeFill}
                  />
                ))}

                {/* Outer court */}
                <rect x={PAD} y={PAD} width={IW} height={IH} fill="none" stroke={lineStroke} strokeWidth="2.4" />

                {/* Paint lanes */}
                <rect x={PAD} y={H / 2 - 82} width="190" height="164" fill={paintFill} stroke={lineStroke} strokeWidth="2" />
                <rect x={W - PAD - 190} y={H / 2 - 82} width="190" height="164" fill={paintFill} stroke={lineStroke} strokeWidth="2" />

                {/* Center line & jump circle */}
                <line x1={W / 2} y1={PAD} x2={W / 2} y2={H - PAD} stroke={lineStroke} strokeWidth="2" />
                <circle cx={W / 2} cy={H / 2} r="60" fill="none" stroke={lineStroke} strokeWidth="2" />
                <circle cx={W / 2} cy={H / 2} r="22" fill="none" stroke={lineSubtle} strokeWidth="1.6" />

                {/* Free-throw circles */}
                <path d={`M ${PAD + 190} ${H / 2 - 60} A 60 60 0 0 1 ${PAD + 190} ${H / 2 + 60}`} fill="none" stroke={lineStroke} strokeWidth="2" />
                <path d={`M ${PAD + 190} ${H / 2 - 60} A 60 60 0 0 0 ${PAD + 190} ${H / 2 + 60}`} fill="none" stroke={lineSubtle} strokeWidth="1.6" strokeDasharray="7 6" />
                <path d={`M ${W - PAD - 190} ${H / 2 - 60} A 60 60 0 0 0 ${W - PAD - 190} ${H / 2 + 60}`} fill="none" stroke={lineStroke} strokeWidth="2" />
                <path d={`M ${W - PAD - 190} ${H / 2 - 60} A 60 60 0 0 1 ${W - PAD - 190} ${H / 2 + 60}`} fill="none" stroke={lineSubtle} strokeWidth="1.6" strokeDasharray="7 6" />

                {/* Left 3pt line */}
                <path
                  d={`M ${PAD} 126 L 191 126 A 212 212 0 0 1 191 494 L ${PAD} 494`}
                  fill="none"
                  stroke={lineStroke}
                  strokeWidth="2"
                />
                {/* Right 3pt line */}
                <path
                  d={`M ${W - PAD} 126 L ${W - 191} 126 A 212 212 0 0 0 ${W - 191} 494 L ${W - PAD} 494`}
                  fill="none"
                  stroke={lineStroke}
                  strokeWidth="2"
                />

                {/* Restricted arcs + hoops */}
                <path d={`M 86 ${H / 2 - 42} A 42 42 0 0 1 86 ${H / 2 + 42}`} fill="none" stroke={lineSubtle} strokeWidth="1.6" />
                <path d={`M ${W - 86} ${H / 2 - 42} A 42 42 0 0 0 ${W - 86} ${H / 2 + 42}`} fill="none" stroke={lineSubtle} strokeWidth="1.6" />
                <line x1="74" y1="281" x2="74" y2="339" stroke={lineStroke} strokeWidth="3" />
                <circle cx="86" cy={H / 2} r="9" fill="none" stroke={lineStroke} strokeWidth="2.2" />
                <line x1={W - 74} y1="281" x2={W - 74} y2="339" stroke={lineStroke} strokeWidth="3" />
                <circle cx={W - 86} cy={H / 2} r="9" fill="none" stroke={lineStroke} strokeWidth="2.2" />
              </>
            ) : (
              <>
                {!isFutsal &&
                  Array.from({ length: 10 }, (_, i) => (
                    <rect
                      key={i}
                      x={PAD + (IW / 10) * i}
                      y={PAD}
                      width={IW / 10}
                      height={IH}
                      fill={i % 2 === 0 ? bgFill : stripeFill}
                    />
                  ))}

                <rect x={PAD} y={PAD} width={IW} height={IH} fill="none" stroke={lineStroke} strokeWidth="2.4" />
                <line x1={W / 2} y1={PAD} x2={W / 2} y2={H - PAD} stroke={lineStroke} strokeWidth="2" />
                <circle cx={W / 2} cy={H / 2} r={isFutsal ? 68 : 78} fill="none" stroke={lineStroke} strokeWidth="2" />
                <circle cx={W / 2} cy={H / 2} r="4.5" fill={lineStroke} />

                {isFutsal ? (
                  <>
                    <path d={`M ${PAD} ${H / 2 - 128} A 128 128 0 0 1 ${PAD} ${H / 2 + 128}`} fill="none" stroke={lineStroke} strokeWidth="2" />
                    <path d={`M ${W - PAD} ${H / 2 - 128} A 128 128 0 0 0 ${W - PAD} ${H / 2 + 128}`} fill="none" stroke={lineStroke} strokeWidth="2" />
                    <circle cx={PAD + 128} cy={H / 2} r="3.5" fill={lineStroke} />
                    <circle cx={W - PAD - 128} cy={H / 2} r="3.5" fill={lineStroke} />
                  </>
                ) : (
                  <>
                    <rect x={PAD} y={H / 2 - 170} width="155" height="340" fill="none" stroke={lineStroke} strokeWidth="2" />
                    <rect x={PAD} y={H / 2 - 85} width="56" height="170" fill="none" stroke={lineStroke} strokeWidth="2" />
                    <circle cx={PAD + 105} cy={H / 2} r="3.5" fill={lineStroke} />
                    <path d={`M ${PAD + 155} ${H / 2 - 58} A 72 72 0 0 1 ${PAD + 155} ${H / 2 + 58}`} fill="none" stroke={lineSubtle} strokeWidth="1.8" />

                    <rect x={W - PAD - 155} y={H / 2 - 170} width="155" height="340" fill="none" stroke={lineStroke} strokeWidth="2" />
                    <rect x={W - PAD - 56} y={H / 2 - 85} width="56" height="170" fill="none" stroke={lineStroke} strokeWidth="2" />
                    <circle cx={W - PAD - 105} cy={H / 2} r="3.5" fill={lineStroke} />
                    <path d={`M ${W - PAD - 155} ${H / 2 - 58} A 72 72 0 0 0 ${W - PAD - 155} ${H / 2 + 58}`} fill="none" stroke={lineSubtle} strokeWidth="1.8" />
                  </>
                )}

                {/* Goals */}
                <rect x={PAD - 12} y={H / 2 - 44} width="12" height="88" fill="none" stroke={lineStroke} strokeWidth="2" />
                <rect x={W - PAD} y={H / 2 - 44} width="12" height="88" fill="none" stroke={lineStroke} strokeWidth="2" />
              </>
            )}

            {/* Passing & movement arrows */}
            {showArrows &&
              passPairs.map(([fromIdx, toIdx, isDashed], i) => {
                const a = points[fromIdx];
                const b = points[toIdx];
                if (!a || !b) return null;
                const dx = b.cx - a.cx;
                const dy = b.cy - a.cy;
                const len = Math.hypot(dx, dy) || 1;
                const shrinkStart = 28;
                const shrinkEnd = 32;
                const x1 = a.cx + (dx / len) * shrinkStart;
                const y1 = a.cy + (dy / len) * shrinkStart;
                const x2 = b.cx - (dx / len) * shrinkEnd;
                const y2 = b.cy - (dy / len) * shrinkEnd;
                return (
                  <line
                    key={i}
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke={isDashed ? "#D4D4D4" : "#FFFFFF"}
                    strokeWidth={isDashed ? "2.4" : "2.8"}
                    strokeDasharray={isDashed ? "9 6" : undefined}
                    strokeOpacity="0.9"
                    markerEnd={isDashed ? "url(#tp-arrow-dash)" : "url(#tp-arrow-solid)"}
                  />
                );
              })}

            {/* Player Markers */}
            {formation.slots.map((slot, idx) => {
              const { cx, cy } = points[idx];
              const isSelected = idx === selectedSlotIdx;
              const isGk = slot.code === "GK";

              return (
                <g
                  key={`${slot.code}-${idx}`}
                  role="button"
                  tabIndex={0}
                  aria-label={`${slot.label} (${slot.code})`}
                  onClick={() => setSelectedSlotIdx(idx)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelectedSlotIdx(idx);
                    }
                  }}
                  className="cursor-pointer focus:outline-none"
                >
                  {isSelected && (
                    <circle
                      cx={cx}
                      cy={cy}
                      r="30"
                      fill="none"
                      stroke="#FFFFFF"
                      strokeWidth="2"
                      strokeDasharray="5 4"
                      strokeOpacity="0.9"
                    />
                  )}
                  <circle
                    cx={cx}
                    cy={cy}
                    r="21"
                    fill={isSelected ? "#050505" : isGk ? "#262626" : "#FFFFFF"}
                    stroke={isSelected || isGk ? "#FFFFFF" : "#050505"}
                    strokeWidth="2.5"
                  />
                  <text
                    x={cx}
                    y={cy + 5.5}
                    textAnchor="middle"
                    fontSize="15"
                    fontWeight="700"
                    fill={isSelected || isGk ? "#FFFFFF" : "#050505"}
                  >
                    {idx + 1}
                  </text>
                  <rect
                    x={cx - 24}
                    y={cy + 27}
                    width="48"
                    height="18"
                    rx="4"
                    fill="rgba(5,5,5,0.82)"
                  />
                  <text
                    x={cx}
                    y={cy + 39.5}
                    textAnchor="middle"
                    fontSize="10.5"
                    fontWeight="600"
                    fill="#FFFFFF"
                  >
                    {slot.code}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Right Inspector Panel */}
        <div className="flex flex-col justify-between border-t border-[#222222] bg-[#101010] p-5 lg:col-span-4 lg:border-l lg:border-t-0">
          <div className="space-y-5">
            <div>
              <p className="text-[11px] font-medium text-[#A3A3A3]">
                {format.pitchLabel} · {format.dimensionsLabel}
              </p>
              <h3 className="mt-1.5 font-display text-xl font-bold text-white">
                {formation.name}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#B3B3B3]">
                {format.description}
              </p>
            </div>

            <div>
              <p className="text-[11px] font-semibold text-[#A3A3A3]">
                {t("Preset formasi", "Formation presets")}
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {format.formations.map((preset, idx) => (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => {
                      setFormationIdx(idx);
                      setSelectedSlotIdx(0);
                    }}
                    className={cn(
                      "rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors",
                      idx === formationIdx
                        ? "border-white bg-white text-[#111111]"
                        : "border-[#2E2E2E] bg-[#171717] text-[#D4D4D4] hover:bg-[#242424]"
                    )}
                  >
                    {preset.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="border-t border-[#222222] pt-4">
              <p className="text-[11px] font-medium text-[#A3A3A3]">
                {t("Posisi dipilih", "Selected role")} (#{selectedSlotIdx + 1})
              </p>
              <div className="mt-1.5 flex items-center justify-between gap-2">
                <p className="font-display text-base font-bold text-white">
                  {activeSlot.label}
                </p>
                <span className="rounded border border-[#2E2E2E] bg-[#1A1A1A] px-2 py-0.5 font-mono text-[11px] font-semibold text-white">
                  {activeSlot.code}
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#A3A3A3]">
                {t(
                  "Klik marker di lapangan untuk melihat perannya. Di editor penuh Anda bisa geser bebas, gambar panah, simpan proyek, dan ekspor PNG.",
                  "Click any marker to inspect its role. In the full editor you can drag players freely, draw arrows, save boards, and export PNG."
                )}
              </p>
            </div>
          </div>

          <div className="mt-6 flex items-center justify-between border-t border-[#222222] pt-4 text-xs text-[#A3A3A3]">
            <span className="tabular-nums">
              {format.playersOnField} {t("aktif", "active")} · {format.maxSubstitutes} {t("cadangan", "subs")}
            </span>
            <Link
              href="/tactical"
              className="inline-flex items-center gap-1 font-semibold text-white hover:underline"
            >
              {t("Buka editor penuh", "Open full editor")}
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
