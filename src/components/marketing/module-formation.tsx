"use client";

import { useState } from "react";
import { useLanguage } from "@/lib/i18n";
import { cn } from "@/lib/utils";

type PresetId = "football" | "parent";

interface ModuleSlot {
  num: number;
  pos: string;
  x: number;
  y: number;
  name: [string, string];
  desc: [string, string];
  href: string;
  preset: PresetId;
}

/** The app's eleven real modules, lined up as a 4-3-3. Positions are % of a portrait pitch. */
const XI: ModuleSlot[] = [
  {
    num: 1, pos: "GK", x: 50, y: 89, href: "/dashboard", preset: "football",
    name: ["Beranda", "Portal"],
    desc: [
      "Titik awal setiap hari: laga berikutnya, kotak masuk, form tim, dan klasemen liga di satu layar.",
      "Where every day starts: next match, inbox, team form, and the league table on one screen.",
    ],
  },
  {
    num: 2, pos: "RB", x: 85, y: 70, href: "/squad", preset: "football",
    name: ["Skuad", "Squad"],
    desc: [
      "Profil pemain dengan nomor punggung, posisi, kaki dominan, status kebugaran, dan catatan pelatih.",
      "Player profiles with shirt number, position, preferred foot, fitness status, and coach notes.",
    ],
  },
  {
    num: 3, pos: "LB", x: 15, y: 70, href: "/staff", preset: "football",
    name: ["Staf", "Staff"],
    desc: [
      "Pelatih, lisensi, tim medis, dan manajer tercatat di satu daftar.",
      "Coaches, licences, medical support, and managers in one list.",
    ],
  },
  {
    num: 4, pos: "CB", x: 37, y: 74, href: "/attendance", preset: "football",
    name: ["Absensi", "Roll call"],
    desc: [
      "RSVP hadir, izin, atau sakit dari orang tua masuk lebih dulu. Pelatih tinggal mencatat absensi final.",
      "Parents send attending, excused, or sick first. The coach records the final roll call.",
    ],
  },
  {
    num: 5, pos: "CB", x: 63, y: 74, href: "/calendar", preset: "football",
    name: ["Kalender", "Calendar"],
    desc: [
      "Latihan, laga, dan rapat tim dalam tampilan bulanan, mingguan, atau agenda.",
      "Training, matches, and team meetings in month, week, or agenda view.",
    ],
  },
  {
    num: 6, pos: "CDM", x: 50, y: 56, href: "/training", preset: "football",
    name: ["Latihan", "Training"],
    desc: [
      "Pustaka drill per kategori dan perencana sesi yang menjumlahkan menit latihan sendiri.",
      "A drill library by category and a session planner that adds up the minutes for you.",
    ],
  },
  {
    num: 8, pos: "CM", x: 27, y: 45, href: "/tactical", preset: "football",
    name: ["Taktik", "Tactics"],
    desc: [
      "Papan taktik interaktif untuk 11v11, Mini Soccer 7v7/8v8, dan Futsal 5v5 lengkap dengan animasi belajar dan editor kustom.",
      "An interactive board for 11v11, Mini Soccer 7v7/8v8, and Futsal 5v5 with learning animations and a custom editor.",
    ],
  },
  {
    num: 10, pos: "CM", x: 73, y: 45, href: "/analytics", preset: "football",
    name: ["Analisis", "Analysis"],
    desc: [
      "Performa tim, tren kehadiran, perkembangan pemain, dan analisis laga.",
      "Team performance, attendance trends, player development, and match analysis.",
    ],
  },
  {
    num: 7, pos: "RW", x: 82, y: 22, href: "/matches", preset: "football",
    name: ["Pertandingan", "Matches"],
    desc: [
      "Jadwal laga, lawan, hasil, dan catatan per pertandingan.",
      "Fixtures, opponents, results, and notes for every match.",
    ],
  },
  {
    num: 9, pos: "ST", x: 50, y: 14, href: "/lineup", preset: "football",
    name: ["Persiapan laga", "Match prep"],
    desc: [
      "Halaman detail laga berikutnya: lawan, tempat, jam, dan susunan pemain.",
      "The next match in detail: opponent, venue, kickoff time, and lineup.",
    ],
  },
  {
    num: 11, pos: "LW", x: 18, y: 22, href: "/parent", preset: "parent",
    name: ["Portal orang tua", "Parent portal"],
    desc: [
      "Orang tua melihat progres anaknya sendiri, pemanggilan laga, iuran, dan catatan yang Anda bagikan.",
      "Parents see their own child's progress, call-ups, dues, and the notes you share.",
    ],
  },
];

export function ModuleFormation({ onOpen }: { onOpen: (preset: PresetId, href: string) => void }) {
  const { lang, t } = useLanguage();
  const [selected, setSelected] = useState(8);
  const active = XI.find((m) => m.num === selected) ?? XI[0];
  const i = lang === "id" ? 0 : 1;

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
      {/* Paper pitch: ink lines on the page surface, the inverse of the black tactics board. */}
      <div className="mx-auto w-full max-w-[460px] lg:col-span-6 lg:max-w-none">
        <div className="relative aspect-[3/4] w-full rounded-xl border-2 border-ink/80 text-ink/25">
          <svg viewBox="0 0 300 400" className="absolute inset-0 h-full w-full" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5">
            <line x1="0" y1="200" x2="300" y2="200" />
            <circle cx="150" cy="200" r="40" />
            <circle cx="150" cy="200" r="2.5" fill="currentColor" />
            <rect x="66" y="0" width="168" height="64" />
            <rect x="111" y="0" width="78" height="22" />
            <rect x="66" y="336" width="168" height="64" />
            <rect x="111" y="378" width="78" height="22" />
            <path d="M 118 64 A 40 40 0 0 0 182 64" />
            <path d="M 118 336 A 40 40 0 0 1 182 336" />
          </svg>

          <ul className="absolute inset-0" aria-label={t("Sebelas modul TaktikPro", "TaktikPro's eleven modules")}>
            {XI.map((m) => {
              const isActive = m.num === selected;
              return (
                <li
                  key={m.num}
                  className="absolute -translate-x-1/2 -translate-y-1/2"
                  style={{ left: `${m.x}%`, top: `${m.y}%` }}
                >
                  <button
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setSelected(m.num)}
                    className="group flex flex-col items-center gap-1 rounded-lg p-1"
                  >
                    <span
                      className={cn(
                        "flex h-11 w-11 items-center justify-center rounded-full border-2 border-ink font-display text-base font-extrabold tabular-nums transition-colors sm:h-12 sm:w-12 sm:text-lg",
                        isActive
                          ? "bg-ink text-canvas"
                          : "bg-surface text-ink group-hover:bg-surface-hover group-active:bg-surface-subtle"
                      )}
                    >
                      {m.num}
                    </span>
                    <span
                      className={cn(
                        "whitespace-nowrap rounded px-1 text-[11px] font-semibold leading-tight sm:text-xs",
                        isActive ? "bg-ink text-canvas" : "bg-surface/90 text-ink"
                      )}
                    >
                      {m.name[i]}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      {/* Selected module: the shirt number is the headline, the way a matchday programme lists a player. */}
      <div className="lg:col-span-6" aria-live="polite">
        <div className="flex items-end gap-5 border-b-2 border-ink pb-5">
          <span className="font-display text-[6.5rem] font-extrabold leading-[0.8] tracking-[-0.06em] text-ink tabular-nums sm:text-[8.5rem]">
            {active.num}
          </span>
          <div className="pb-1">
            <span className="block text-sm font-semibold text-ink-secondary tabular-nums">{active.pos}</span>
            <span className="block font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
              {active.name[i]}
            </span>
          </div>
        </div>
        <p className="mt-5 max-w-md text-base leading-relaxed text-ink-secondary sm:text-[17px]">{active.desc[i]}</p>
        <button
          type="button"
          onClick={() => onOpen(active.preset, active.href)}
          className="mt-7 inline-flex h-12 items-center rounded-lg bg-brand px-6 text-[15px] font-semibold text-brand-fg transition-colors hover:bg-brand-hover active:opacity-90"
        >
          {t(`Buka ${active.name[0]} di demo`, `Open ${active.name[1]} in the demo`)}
        </button>
        <p className="mt-4 text-sm text-ink-secondary">
          {t("Ketuk nomor lain di lapangan untuk ganti modul.", "Tap another number on the pitch to switch module.")}
        </p>
      </div>
    </div>
  );
}
