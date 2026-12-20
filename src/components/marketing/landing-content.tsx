"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { DemoPortalCards } from "@/components/marketing/demo-portal-cards";
import { FaqAccordion } from "@/components/marketing/faq-accordion";
import { ModuleFormation } from "@/components/marketing/module-formation";
import { DEMO_ACCOUNTS } from "@/services/auth-service";
import { useTaktikStore } from "@/lib/store";
import { useLanguage } from "@/lib/i18n";
import type { SportFormatId } from "@/types";

type PresetId = "football" | "basketball" | "parent";

export function LandingContent() {
  const router = useRouter();
  const { lang, t } = useLanguage();
  const setDemoUser = useTaktikStore((s) => s.setDemoUser);
  const setActiveFormat = useTaktikStore((s) => s.setActiveFormat);

  const openPreset = (id: PresetId, destination: string, format?: SportFormatId) => {
    const account = DEMO_ACCOUNTS.find((a) => a.id === id);
    if (!account) return;
    setDemoUser(account.user);
    const nextFormat = format ?? account.defaultFormat;
    if (nextFormat) setActiveFormat(nextFormat);
    router.push(destination);
  };

  const sports = [
    { name: t("Sepak Bola", "Football"), detail: "11v11" },
    { name: "Mini Soccer", detail: "7v7 · 8v8" },
    { name: "Futsal", detail: "5v5" },
    { name: t("Basket", "Basketball"), detail: "5v5" },
  ];

  // Numbers point at real controls in the screenshot (positions are % of the image).

  const accessRows = [
    {
      area: t("Papan taktik & formasi", "Tactics board & formations"),
      coach: t("Ubah dan simpan", "Edit and save"),
      parent: t("Tidak ditampilkan", "Not shown"),
    },
    {
      area: t("Data pemain", "Player data"),
      coach: t("Seluruh skuad", "Whole squad"),
      parent: t("Hanya anak sendiri", "Own child only"),
    },
    {
      area: t("Catatan pelatih", "Coach notes"),
      coach: t("Internal dan yang dibagikan", "Internal and shared"),
      parent: t("Hanya yang dibagikan", "Shared notes only"),
    },
    {
      area: t("Absensi & jadwal", "Attendance & schedule"),
      coach: t("Mencatat absensi final", "Records final roll call"),
      parent: t("Mengirim RSVP dan alasan izin", "Sends RSVP and reason"),
    },
    {
      area: t("Iuran & dokumen", "Dues & documents"),
      coach: t("Rekap seluruh klub", "Club-wide overview"),
      parent: t("Melihat dan konfirmasi bayar", "Views and confirms payment"),
    },
  ];

  const faqs =
    lang === "id"
      ? [
          {
            question: "Perlu daftar akun untuk mencoba demo?",
            answer:
              "Tidak perlu. Tekan Lihat Demo di atas, atau pilih salah satu akun di bagian Akun demo di bawah: Sepak Bola, Basket, atau Orang Tua.",
          },
          {
            question: "Apakah akun demo Sepak Bola dan Basket terpisah?",
            answer:
              "Ya. coach@garudaputra.fc membuka Arsenal (11v11), sedangkan coach@garudahoops.id membuka Golden State Warriors (Basket 5v5) dan langsung menampilkan lapangan basket di menu Taktik.",
          },
          {
            question: "Apakah perubahan di demo tersimpan?",
            answer:
              "Tersimpan di browser Anda (localStorage): RSVP orang tua, catatan kondisi, pesan, jadwal, dan papan taktik. Belum ada database server yang terhubung.",
          },
          {
            question: "Bisa ganti bahasa dan tema gelap?",
            answer:
              "Bisa. Gunakan tombol ID / EN dan ikon tema di kanan atas. Pilihan Anda diingat untuk kunjungan berikutnya.",
          },
        ]
      : [
          {
            question: "Do I need an account to try the demo?",
            answer:
              "No. Press See the Demo above, or pick an account under Demo accounts below: Football, Basketball, or Parent.",
          },
          {
            question: "Are the Football and Basketball demo accounts separate?",
            answer:
              "Yes. coach@garudaputra.fc opens Arsenal (11v11), while coach@garudahoops.id opens Golden State Warriors (Basketball 5v5) and shows the full court in Tactics.",
          },
          {
            question: "Are changes kept during the demo?",
            answer:
              "Yes, in your browser (localStorage): parent RSVPs, health notes, messages, calendar events, and tactics boards. No server database is connected yet.",
          },
          {
            question: "Can I switch language and dark mode?",
            answer:
              "Yes. Use the ID / EN switch and the theme icon in the top bar. Your choice is remembered next time.",
          },
        ];

  return (
    <>
      {/* Hero: copy on the left, the real product on a laptop and tablet on the right. */}
      <section className="relative overflow-hidden bg-canvas">
        {/* Diagonal panel grounds the devices and splits copy from product without a hard edge. */}
        <div
          aria-hidden="true"
          className="absolute inset-y-0 right-0 hidden w-[52%] bg-[#EDEDED] [clip-path:polygon(28%_0,100%_0,100%_100%,0_100%)] lg:block dark:bg-[#161616]"
        />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pb-16 pt-10 sm:px-6 sm:pt-14 lg:grid-cols-12 lg:gap-6 lg:px-8 lg:pb-24 lg:pt-16">
          <div className="lg:col-span-5 lg:pt-4">
            <h1 className="font-display text-[2.5rem] font-extrabold leading-[1.02] tracking-[-0.035em] text-ink sm:text-[3.6rem] lg:text-[3.2rem] xl:text-[3.5rem]">
              {t("Dari absensi Senin", "From Monday's roll call")}
              <span className="block text-ink-muted">
                {t("sampai susunan pemain hari Sabtu.", "to Saturday's starting lineup.")}
              </span>
            </h1>
            <p className="mt-6 max-w-md text-base leading-relaxed text-ink-secondary sm:text-[17px]">
              {t(
                "Untuk pelatih klub, akademi, dan sekolah. Skuad, latihan, papan taktik, dan portal orang tua dalam satu aplikasi.",
                "For club, academy, and school coaches. Squad, training, tactics board, and a parent portal in one app."
              )}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/register"
                className="inline-flex h-12 items-center gap-2 rounded-lg bg-brand px-6 text-[15px] font-semibold text-brand-fg transition-colors hover:bg-brand-hover active:opacity-90"
              >
                {t("Coba Gratis Sekarang", "Try It Free Now")}
                {/* The only arrows on the page sit on the sign-up action, pointing forward to it. */}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <button
                type="button"
                onClick={() => openPreset("football", "/dashboard")}
                className="inline-flex h-12 items-center rounded-lg border-2 border-ink px-6 text-[15px] font-semibold text-ink transition-colors hover:bg-surface-hover active:bg-surface-subtle"
              >
                {t("Lihat Demo", "See the Demo")}
              </button>
            </div>
            <p className="mt-3 text-sm text-ink-secondary">
              {t(
                "Demo tanpa daftar, langsung masuk sebagai pelatih Arsenal.",
                "The demo needs no sign-up and opens as the Arsenal coach."
              )}
            </p>

            <ul className="mt-9 grid grid-cols-2 gap-y-4 border-t border-line pt-6 sm:flex sm:divide-x sm:divide-line">
              {sports.map((s) => (
                <li key={s.name} className="sm:px-5 sm:first:pl-0">
                  <span className="block font-display text-[15px] font-bold text-ink">{s.name}</span>
                  <span className="block text-sm text-ink-secondary tabular-nums">{s.detail}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Devices: real screenshots of the Arsenal and Golden State Warriors demo accounts. */}
          <div className="relative pb-[14%] lg:col-span-7 lg:pb-[12%] lg:pl-6">
            <div className="relative w-[90%]">
              <div className="rounded-[14px] bg-[#0B0B0B] p-[1.6%] shadow-[0_30px_60px_-30px_rgba(0,0,0,0.45)] ring-1 ring-black/10 dark:ring-white/10">
                {/* Screens follow the site theme, so a dark-mode visitor sees the app in dark mode. */}
                <Image
                  src="/images/landing/hero-dashboard-arsenal.png"
                  alt={t(
                    "Dashboard TaktikPro untuk Arsenal: kotak masuk, laga berikutnya, form tim, dan klasemen Premier League",
                    "TaktikPro dashboard for Arsenal: inbox, next match, team form, and Premier League table"
                  )}
                  width={2880}
                  height={1800}
                  loading="eager"
                  fetchPriority="high"
                  sizes="(min-width: 1280px) 640px, (min-width: 1024px) 50vw, 90vw"
                  className="block h-auto w-full rounded-[6px] dark:hidden"
                />
                <Image
                  src="/images/landing/hero-dashboard-arsenal-dark.png"
                  alt={t(
                    "Dashboard TaktikPro untuk Arsenal: kotak masuk, laga berikutnya, form tim, dan klasemen Premier League",
                    "TaktikPro dashboard for Arsenal: inbox, next match, team form, and Premier League table"
                  )}
                  width={2880}
                  height={1800}
                  sizes="(min-width: 1280px) 640px, (min-width: 1024px) 50vw, 90vw"
                  className="hidden h-auto w-full rounded-[6px] dark:block"
                />
              </div>
              <div aria-hidden="true" className="relative -mx-[6%] h-3 rounded-b-[14px] bg-gradient-to-b from-[#D9D9D9] to-[#9E9E9E] dark:from-[#3A3A3A] dark:to-[#1E1E1E]">
                <span className="absolute left-1/2 top-0 h-1.5 w-[14%] -translate-x-1/2 rounded-b-md bg-[#BDBDBD] dark:bg-[#2A2A2A]" />
              </div>
            </div>

            <div className="absolute bottom-0 right-0 w-[46%] rounded-[18px] bg-[#0B0B0B] p-[1.4%] shadow-[0_24px_50px_-20px_rgba(0,0,0,0.55)] ring-2 ring-[#2A2A2A]">
              <Image
                src="/images/landing/hero-tactics-warriors.png"
                alt={t(
                  "Papan taktik TaktikPro untuk Golden State Warriors di lapangan Basket 5v5 dengan formasi 5-Out Motion",
                  "TaktikPro tactics board for the Golden State Warriors on a Basketball 5v5 court with a 5-Out Motion set"
                )}
                width={2360}
                height={1640}
                sizes="(min-width: 1024px) 320px, 45vw"
                className="block h-auto w-full rounded-[12px] dark:hidden"
              />
              <Image
                src="/images/landing/hero-tactics-warriors-dark.png"
                alt={t(
                  "Papan taktik TaktikPro untuk Golden State Warriors di lapangan Basket 5v5 dengan formasi 5-Out Motion",
                  "TaktikPro tactics board for the Golden State Warriors on a Basketball 5v5 court with a 5-Out Motion set"
                )}
                width={2360}
                height={1640}
                sizes="(min-width: 1024px) 320px, 45vw"
                className="hidden h-auto w-full rounded-[12px] dark:block"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Starting XI: the app has exactly eleven modules, so they line up as a team instead of a card grid. */}
      <section className="border-t border-line bg-surface py-16 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-extrabold tracking-[-0.025em] text-ink sm:text-5xl">
              Starting XI TaktikPro
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-secondary sm:text-[17px]">
              {t(
                "Aplikasinya punya sebelas modul, jadi mereka berbaris 4-3-3. Beranda jaga gawang, Persiapan laga jadi ujung tombak. Ketuk nomor mana pun.",
                "The app has eleven modules, so they line up in a 4-3-3. The Portal keeps goal, Match prep leads the line. Tap any number."
              )}
            </p>
          </div>
          <div className="mt-12">
            <ModuleFormation onOpen={(preset, href) => openPreset(preset, href)} />
          </div>
        </div>
      </section>
      {/* Access split: the coach column is inverted so the boundary is visible, not just described. */}
      <section className="border-t border-line bg-surface py-16 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <h2 className="font-display text-3xl font-extrabold tracking-[-0.025em] text-ink sm:text-4xl lg:col-span-8">
              {t(
                "Orang tua melihat anaknya. Catatan internal tetap milik pelatih.",
                "Parents see their child. Internal notes stay with the coach."
              )}
            </h2>
            <div className="lg:col-span-4 lg:justify-self-end">
              <button
                type="button"
                onClick={() => openPreset("parent", "/parent")}
                className="inline-flex h-11 items-center rounded-lg border border-line-strong bg-surface px-4 text-sm font-semibold text-ink transition-colors hover:bg-surface-hover active:bg-surface-subtle"
              >
                {t("Coba portal orang tua", "Try the parent portal")}
              </button>
            </div>
          </div>

          <div className="mt-10 overflow-hidden rounded-2xl border border-line bg-surface">
            <div className="grid grid-cols-2 text-sm font-semibold lg:grid-cols-[1.1fr_1fr_1fr]">
              <span className="hidden px-5 py-4 text-ink-secondary lg:block">{t("Bagian", "Area")}</span>
              <span className="bg-brand px-4 py-4 text-brand-fg sm:px-5">{t("Pelatih", "Coach")}</span>
              <span className="px-4 py-4 text-ink sm:px-5">{t("Orang tua / wali", "Parent / guardian")}</span>
            </div>
            {accessRows.map((row) => (
              <div key={row.area} className="grid grid-cols-2 border-t border-line text-sm lg:grid-cols-[1.1fr_1fr_1fr]">
                <span className="col-span-2 px-4 pt-4 text-xs font-medium text-ink-secondary sm:px-5 lg:col-span-1 lg:py-4 lg:text-sm lg:text-ink">
                  {row.area}
                </span>
                <span className="bg-brand px-4 pb-4 pt-2 font-medium text-brand-fg max-lg:mt-2 max-lg:pt-3 sm:px-5 lg:py-4">
                  {row.coach}
                </span>
                <span className="px-4 pb-4 pt-2 text-ink-secondary max-lg:mt-2 max-lg:pt-3 sm:px-5 lg:py-4">
                  {row.parent}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ: only questions that come up while trying the demo. */}
      <section className="border-t border-line bg-canvas py-16 lg:py-24">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <h2 className="font-display text-3xl font-extrabold tracking-[-0.025em] text-ink sm:text-4xl lg:col-span-4">
            {t("Sebelum mencoba demo", "Before you try the demo")}
          </h2>
          <div className="lg:col-span-8">
            <FaqAccordion items={faqs} />
          </div>
        </div>
      </section>

      {/* Demo launcher closes the page: by now the visitor knows which seat to pick. */}
      <section id="demo" className="scroll-mt-20 border-t border-line bg-surface py-16 lg:py-24">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:items-start lg:px-8">
          <div className="lg:col-span-5">
            <h2 className="font-display text-3xl font-extrabold tracking-[-0.025em] text-ink sm:text-4xl">
              {t("Akun demo", "Demo accounts")}
            </h2>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-ink-secondary sm:text-base">
              {t(
                "Masuk sebagai pelatih sepak bola, pelatih basket, atau orang tua. Satu tekan, tanpa formulir.",
                "Sign in as a football coach, a basketball coach, or a parent. One press, no form."
              )}
            </p>
            <p className="mt-5 text-sm text-ink-secondary">
              {t("Mau pakai tim sendiri?", "Want to use your own team?")}{" "}
              <Link href="/register" className="font-semibold text-ink underline underline-offset-4 hover:no-underline">
                {t("Coba gratis", "Try it free")}
              </Link>
            </p>
          </div>
          <div className="lg:col-span-7">
            <DemoPortalCards />
          </div>
        </div>
      </section>
    </>
  );
}
