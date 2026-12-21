"use client";

import Image from "next/image";
import {
  formatInstructionForMode,
  resolveArsenalAvatar,
} from "@/data/mock/arsenal-avatars";
import { Volume2, VolumeX } from "lucide-react";
import { useEffect, useState } from "react";
import type { TacticActionType, TacticPlayer, TacticStep } from "@/components/tactical/types";

interface CoachInstructionProps {
  step: TacticStep;
  stepIndex: number;
  totalSteps: number;
  players: TacticPlayer[];
  learningMode: boolean;
  photoMode?: boolean;
}

const ACTION_LABELS: Record<TacticActionType, string> = {
  passing: "Umpan",
  dribbling: "Dribbling",
  shooting: "Penyelesaian",
  movement: "Pergerakan",
  positioning: "Posisi",
  pressing: "Pressing",
  defending: "Bertahan",
};

function cleanStepTitle(raw: string): string {
  const cleaned = raw.replace(/^STEP\s*\d+\s*[:—-]?\s*/i, "").trim();
  if (!cleaned) return raw;
  return cleaned
    .toLowerCase()
    .replace(/\b([a-z])/g, (m) => m.toUpperCase());
}

/** Minimal geometric diagram depicting the core football action for the current step. */
function ActionMiniIllustration({ action }: { action: TacticActionType }) {
  return (
    <svg
      viewBox="0 0 96 58"
      className="h-[58px] w-[96px] shrink-0 rounded-lg bg-[#185A34]"
      aria-hidden="true"
    >
      <rect x="5" y="5" width="86" height="48" rx="3" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="1.2" />
      {action === "passing" && (
        <>
          <line x1="24" y1="36" x2="66" y2="20" stroke="#FFFFFF" strokeWidth="2.4" />
          <polygon points="63,16 72,18 66,25" fill="#FFFFFF" />
          <circle cx="20" cy="38" r="7.5" fill="#2563EB" stroke="#FFFFFF" strokeWidth="1.8" />
          <circle cx="75" cy="18" r="7.5" fill="#2563EB" stroke="#FACC15" strokeWidth="2" />
          <circle cx="46" cy="28" r="3.8" fill="#FFFFFF" stroke="#111111" strokeWidth="1" />
        </>
      )}
      {action === "dribbling" && (
        <>
          <path d="M 22 36 Q 32 24 42 34 T 62 25 T 74 20" fill="none" stroke="#FDBA74" strokeWidth="2.4" />
          <polygon points="70,17 79,18 74,25" fill="#FDBA74" />
          <circle cx="20" cy="38" r="7.5" fill="#2563EB" stroke="#FACC15" strokeWidth="2" />
          <circle cx="33" cy="32" r="3.6" fill="#FFFFFF" stroke="#111111" strokeWidth="1" />
        </>
      )}
      {action === "shooting" && (
        <>
          <rect x="78" y="14" width="9" height="30" fill="rgba(255,255,255,0.22)" stroke="#FFFFFF" strokeWidth="1.4" />
          <line x1="28" y1="35" x2="72" y2="21" stroke="#F87171" strokeWidth="2.8" />
          <polygon points="69,17 78,19 72,25" fill="#F87171" />
          <circle cx="23" cy="37" r="7.5" fill="#2563EB" stroke="#FACC15" strokeWidth="2" />
        </>
      )}
      {(action === "movement" || action === "positioning") && (
        <>
          <line x1="28" y1="40" x2="64" y2="20" stroke="#FDE047" strokeWidth="2.4" strokeDasharray="5 3.5" />
          <polygon points="62,16 70,17 66,24" fill="#FDE047" />
          <circle cx="22" cy="42" r="6.5" fill="rgba(37,99,235,0.45)" stroke="#FFFFFF" strokeWidth="1.4" strokeDasharray="2.5 2" />
          <circle cx="72" cy="18" r="7.5" fill="#2563EB" stroke="#FACC15" strokeWidth="2" />
        </>
      )}
      {(action === "pressing" || action === "defending") && (
        <>
          <circle cx="63" cy="29" r="7.5" fill="#DC2626" stroke="#FFFFFF" strokeWidth="1.8" />
          <line x1="28" y1="18" x2="50" y2="25" stroke="#FDE047" strokeWidth="2" strokeDasharray="4 3" />
          <line x1="28" y1="40" x2="50" y2="33" stroke="#FDE047" strokeWidth="2" strokeDasharray="4 3" />
          <circle cx="24" cy="17" r="7" fill="#2563EB" stroke="#FACC15" strokeWidth="1.8" />
          <circle cx="24" cy="41" r="7" fill="#2563EB" stroke="#FACC15" strokeWidth="1.8" />
        </>
      )}
    </svg>
  );
}

export function CoachInstruction({
  step,
  stepIndex,
  totalSteps,
  players,
  learningMode,
  photoMode = false,
}: CoachInstructionProps) {
  const activePlayers = players.filter(
    (p) => p.team === "home" && step.activePlayerIds.includes(p.id)
  );
  const actionLabel = ACTION_LABELS[step.actionType];
  const stepNum = String(stepIndex + 1).padStart(2, "0");
  const totalNum = String(totalSteps).padStart(2, "0");
  const displayedKidText = formatInstructionForMode(
    step.kidInstruction,
    players,
    photoMode
  );
  const [voiceOn, setVoiceOn] = useState(false);

  // Optional Indonesian Web Speech narration in Mode Belajar
  useEffect(() => {
    if (!learningMode || !voiceOn || typeof window === "undefined" || !("speechSynthesis" in window)) {
      return;
    }
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(displayedKidText);
    utter.lang = "id-ID";
    utter.rate = 0.96;
    window.speechSynthesis.speak(utter);
    return () => {
      window.speechSynthesis.cancel();
    };
  }, [learningMode, voiceOn, displayedKidText, stepIndex]);

  useEffect(() => {
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  if (learningMode) {
    return (
      <section
        aria-live="polite"
        className="flex flex-col gap-4 border-b border-line pb-5 sm:flex-row sm:items-center sm:justify-between"
      >
        <div className="flex items-start gap-4 sm:items-center">
          <ActionMiniIllustration action={step.actionType} />
          <div className="min-w-0 space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <p className="text-xs font-medium text-ink-muted tabular-nums">
                Langkah {stepNum} dari {totalNum} · {actionLabel}
              </p>
              <button
                type="button"
                aria-pressed={voiceOn}
                onClick={() => {
                  const next = !voiceOn;
                  if (!next && typeof window !== "undefined" && "speechSynthesis" in window) {
                    window.speechSynthesis.cancel();
                  }
                  setVoiceOn(next);
                }}
                className="inline-flex h-6 items-center gap-1 rounded-full border border-line bg-surface px-2 text-[10.5px] font-medium text-ink-secondary transition-colors hover:border-line-strong hover:text-ink"
              >
                {voiceOn ? (
                  <>
                    <Volume2 className="h-3 w-3 text-[#2563EB]" aria-hidden="true" />
                    <span>Suara Aktif</span>
                  </>
                ) : (
                  <>
                    <VolumeX className="h-3 w-3" aria-hidden="true" />
                    <span>Bacakan</span>
                  </>
                )}
              </button>
            </div>
            <p className="font-display text-lg font-bold leading-snug text-ink sm:text-[22px]">
              &ldquo;{displayedKidText}&rdquo;
            </p>
          </div>
        </div>

        {activePlayers.length > 0 && (
          <div className="flex shrink-0 flex-wrap items-center gap-2">
            {activePlayers.map((p) => (
              <span
                key={p.id}
                className="inline-flex items-center gap-1.5 rounded-full bg-surface px-2.5 py-1 text-xs font-semibold text-ink shadow-xs"
              >
                <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#2563EB] text-[10px] font-bold text-white tabular-nums">
                  {p.number}
                </span>
                <span>{p.label ?? p.position}</span>
              </span>
            ))}
          </div>
        )}
      </section>
    );
  }

  return (
    <section
      aria-live="polite"
      className="flex h-full flex-col justify-between gap-6 py-1 lg:pl-2"
    >
      <div className="space-y-5">
        {/* Step index & title */}
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0 space-y-1.5">
            <p className="text-xs font-medium text-ink-muted tabular-nums">
              Langkah {stepNum} / {totalNum} · {actionLabel}
            </p>
            <h3 className="font-display text-xl font-bold leading-tight tracking-tight text-ink">
              {cleanStepTitle(step.title)}
            </h3>
          </div>
          <ActionMiniIllustration action={step.actionType} />
        </div>

        {/* Main explanation */}
        <p className="text-[14px] leading-relaxed text-ink-secondary">
          {step.explanation}
        </p>

        {/* Active Players row (real Arsenal portraits in Photo Mode) */}
        {activePlayers.length > 0 && (
          <div className="space-y-2.5 border-t border-line pt-5">
            <p className="text-xs font-medium text-ink-muted">Pemain aktif</p>
            <div className="flex flex-wrap gap-2">
              {activePlayers.map((p) => {
                const avatar = photoMode ? resolveArsenalAvatar(p) : null;
                return (
                  <span
                    key={p.id}
                    className="inline-flex items-center gap-2 rounded-full bg-surface py-1 pl-1 pr-3 text-xs font-medium text-ink shadow-xs"
                  >
                    {avatar ? (
                      <Image
                        src={avatar.photoUrl}
                        alt={avatar.fullName}
                        width={24}
                        height={24}
                        className="h-6 w-6 rounded-full object-cover object-top ring-1 ring-[#2563EB]/40"
                      />
                    ) : (
                      <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#2563EB] text-[10.5px] font-bold text-white tabular-nums">
                        {p.number}
                      </span>
                    )}
                    <span>
                      {avatar ? avatar.shortName : (p.label ?? p.position)}
                    </span>
                    <span className="text-[10.5px] text-ink-muted tabular-nums">
                      #{avatar ? avatar.number : p.number}
                    </span>
                  </span>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Coach voice & tip separated cleanly by hairline rules */}
      <div className="space-y-5 border-t border-line pt-5">
        <div className="space-y-1.5">
          <p className="text-xs font-medium text-ink-muted">Arahan ke pemain</p>
          <blockquote className="border-l-2 border-ink pl-3.5 text-[13.5px] font-medium leading-relaxed text-ink">
            &ldquo;{displayedKidText}&rdquo;
          </blockquote>
        </div>

        <div className="space-y-1">
          <p className="text-xs font-medium text-ink-muted">Catatan pelatih</p>
          <p className="text-[13px] leading-relaxed text-ink-secondary">
            {step.coachTip}
          </p>
        </div>
      </div>
    </section>
  );
}
