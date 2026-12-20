"use client";

import Link from "next/link";
import { BrandLogo } from "@/components/layout/brand-logo";
import { useLanguage } from "@/lib/i18n";

export function PublicFooter() {
  const { t } = useLanguage();

  const footerColumns = [
    {
      title: t("Produk", "Product"),
      links: [
        { label: t("Fitur", "Features"), href: "/features" },
        { label: t("Harga", "Pricing"), href: "/pricing" },
        { label: t("Papan Taktik", "Tactical Board"), href: "/features#tactical" },
        { label: t("Pusat Latihan", "Training Center"), href: "/features#training" },
      ],
    },
    {
      title: t("Format", "Formats"),
      links: [
        { label: t("Sepak Bola 11v11", "Football 11v11"), href: "/solutions#football-11" },
        { label: "Mini Soccer 7v7 & 8v8", href: "/solutions#mini-soccer" },
        { label: "Futsal 5v5", href: "/solutions#futsal-5" },
        { label: t("Basket 5v5", "Basketball 5v5"), href: "/#demo" },
      ],
    },
    {
      title: t("Perusahaan", "Company"),
      links: [
        { label: t("Tentang", "About"), href: "/about" },
        { label: t("Masuk", "Sign in"), href: "/login" },
        { label: t("Buat akun", "Create account"), href: "/register" },
        { label: t("Lupa kata sandi", "Reset password"), href: "/forgot-password" },
      ],
    },
  ];

  return (
    <footer className="border-t border-white/10 bg-[#050706] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <BrandLogo variant="light" />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#A3AAB3]">
              {t(
                "Platform manajemen tim, latihan, dan taktik modern untuk klub Sepak Bola 11v11, Mini Soccer 7v7 & 8v8, Futsal 5v5, dan Basket 5v5.",
                "Modern team management, training organization, and tactical planning for Football 11v11, Mini Soccer 7v7 & 8v8, Futsal 5v5, and Basketball 5v5 clubs."
              )}
            </p>
            <p className="mt-5 text-xs text-[#A3AAB3]">
              {t(
                "Workspace demo frontend dengan data klub contoh yang realistis.",
                "Frontend demonstration workspace with realistic seeded club data."
              )}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            {footerColumns.map((column) => (
              <div key={column.title}>
                <h4 className="text-xs font-semibold text-[#A3AAB3]">
                  {column.title}
                </h4>
                <ul className="mt-4 space-y-2.5">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm text-slate-200 transition-colors hover:text-white"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-[#A3AAB3] sm:flex-row sm:items-center">
          <p>&copy; 2026 TaktikPro. {t("Hak cipta dilindungi.", "All rights reserved.")}</p>
          <p>{t("Platform manajemen tim olahraga untuk pelatih serius.", "Multi-sport management platform for serious coaches.")}</p>
        </div>
      </div>
    </footer>
  );
}
