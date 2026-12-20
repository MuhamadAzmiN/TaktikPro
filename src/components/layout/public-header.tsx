"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu } from "lucide-react";
import { useState } from "react";
import { BrandLogo } from "@/components/layout/brand-logo";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { LanguageToggle } from "@/components/ui/language-toggle";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { useLanguage } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function PublicHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { t } = useLanguage();

  const navItems = [
    { href: "/", label: t("Beranda", "Home") },
    { href: "/features", label: t("Fitur", "Features") },
    { href: "/solutions", label: t("Olahraga", "Sports") },
    { href: "/pricing", label: t("Harga", "Pricing") },
    { href: "/about", label: t("Tentang", "About") },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-canvas-inner/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-8">
          <Link href="/" className="focus-visible:outline-none">
            <BrandLogo variant="dark" />
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
            {navItems.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "relative flex h-16 items-center px-3 text-sm font-medium transition-colors after:absolute after:inset-x-3 after:bottom-3 after:h-0.5 after:rounded-full after:transition-colors",
                    active
                      ? "text-ink after:bg-ink"
                      : "text-ink-secondary after:bg-transparent hover:text-ink hover:after:bg-line-strong"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="hidden items-center gap-2 lg:flex">
          <LanguageToggle />
          <ThemeToggle />
          <Button variant="ghost" size="sm" asChild>
            <Link href="/login">{t("Masuk", "Sign in")}</Link>
          </Button>
          <Button variant="primary" size="sm" asChild>
            <Link href="/register">
              {t("Coba Gratis", "Try It Free")}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
        </div>

        {/* Mobile menu */}
        <div className="flex items-center gap-2 lg:hidden">
          <LanguageToggle />
          <ThemeToggle />
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" aria-label={t("Buka menu", "Open menu")}>
                <Menu className="h-4 w-4" />
              </Button>
            </SheetTrigger>
            <SheetContent>
              <SheetTitle className="sr-only">Navigation menu</SheetTitle>
              <div className="mb-6">
                <BrandLogo variant="dark" />
              </div>
              <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "rounded-md px-3 py-2 text-sm font-medium",
                      pathname === item.href
                        ? "bg-brand-soft text-brand"
                        : "text-ink-secondary hover:bg-surface-subtle hover:text-ink"
                    )}
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
              <div className="mt-6 flex flex-col gap-2 border-t border-line pt-6">
                <Button variant="outline" asChild>
                  <Link href="/login" onClick={() => setOpen(false)}>
                    {t("Masuk", "Sign in")}
                  </Link>
                </Button>
                <Button variant="primary" asChild>
                  <Link href="/register" onClick={() => setOpen(false)}>
                    {t("Coba Gratis", "Try It Free")}
                  </Link>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
