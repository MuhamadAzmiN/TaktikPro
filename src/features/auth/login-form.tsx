"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { loginSchema, type LoginValues } from "@/features/auth/schemas";
import { authService, DEMO_ACCOUNTS, type DemoAccountPreset } from "@/services/auth-service";
import { useTaktikStore } from "@/lib/store";
import { useLanguage } from "@/lib/i18n";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";

export function LoginForm() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const setDemoUser = useTaktikStore((s) => s.setDemoUser);
  const setActiveFormat = useTaktikStore((s) => s.setActiveFormat);
  const { t } = useLanguage();

  const {
    register,
    handleSubmit,
    control,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
      remember: true,
    },
  });

  const fillDemoAccount = (account: DemoAccountPreset) => {
    setValue("email", account.email, { shouldValidate: true });
    setValue("password", account.password, { shouldValidate: true });
    setServerError(null);
  };

  const onSubmit = async (values: LoginValues) => {
    setServerError(null);
    try {
      const result = await authService.signIn(values.email, values.password);
      setDemoUser(result.user);
      if (result.defaultFormat) {
        setActiveFormat(result.defaultFormat);
      }
      router.push(result.hasSetup ? result.redirectTo : "/onboarding");
    } catch (err) {
      setServerError(
        err instanceof Error ? err.message : "Unable to sign in right now."
      );
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
      {serverError && (
        <div
          role="alert"
          className="rounded-md border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700"
        >
          {serverError}
        </div>
      )}

      <div className="space-y-1.5">
        <Label htmlFor="login-email">{t("Alamat email", "Email address")}</Label>
        <Input
          id="login-email"
          type="email"
          autoComplete="email"
          placeholder="coach@yourclub.com"
          aria-invalid={Boolean(errors.email)}
          {...register("email")}
        />
        {errors.email && (
          <p className="text-xs text-red-600">{errors.email.message}</p>
        )}
      </div>

      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <Label htmlFor="login-password">{t("Kata sandi", "Password")}</Label>
          <Link
            href="/forgot-password"
            className="text-xs font-medium text-brand hover:underline"
          >
            {t("Lupa kata sandi?", "Forgot password?")}
          </Link>
        </div>
        <div className="relative">
          <Input
            id="login-password"
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            placeholder="Enter your password"
            className="pr-10"
            aria-invalid={Boolean(errors.password)}
            {...register("password")}
          />
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-ink-muted hover:text-ink cursor-pointer"
          >
            {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        </div>
        {errors.password && (
          <p className="text-xs text-red-600">{errors.password.message}</p>
        )}
      </div>

      <div className="flex items-center gap-2 pt-1">
        <Controller
          control={control}
          name="remember"
          render={({ field }) => (
            <Checkbox
              id="remember-me"
              checked={field.value}
              onCheckedChange={field.onChange}
            />
          )}
        />
        <Label htmlFor="remember-me" className="text-xs font-normal text-ink-secondary cursor-pointer">
          {t("Tetap masuk di perangkat ini", "Keep me signed in on this device")}
        </Label>
      </div>

      <Button type="submit" className="w-full" disabled={isSubmitting}>
        {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" />}
        {t("Masuk", "Sign in")}
      </Button>

      <div className="relative py-2">
        <div className="absolute inset-0 flex items-center">
          <span className="w-full border-t border-line" />
        </div>
        <div className="relative flex justify-center text-[11px] uppercase tracking-wider">
          <span className="bg-surface px-2 text-ink-muted">{t("Akses Demo", "Demo Access")}</span>
        </div>
      </div>

      <div className="space-y-2">
        {DEMO_ACCOUNTS.map((account) => (
          <button
            key={account.id}
            type="button"
            onClick={() => fillDemoAccount(account)}
            className="flex w-full items-center justify-between gap-3 rounded-lg border border-line bg-surface-subtle px-3 py-2 text-left transition-colors hover:border-line-strong hover:bg-surface-hover"
          >
            <div className="min-w-0">
              <p className="text-xs font-semibold text-ink">
                {account.id === "football"
                  ? t("Pelatih Sepak Bola", "Football Coach")
                  : account.id === "basketball"
                    ? t("Pelatih Basket", "Basketball Coach")
                    : t("Orang Tua / Wali", "Parent / Guardian")}
              </p>
              <p className="truncate text-[11px] text-ink-secondary">
                {account.subtitle}
              </p>
            </div>
            <span className="shrink-0 text-[11px] font-medium text-ink-muted">
              {account.email}
            </span>
          </button>
        ))}
      </div>
      <p className="text-center text-[11px] text-ink-muted">
        {t("Klik salah satu akun di atas untuk isi otomatis (kata sandi: ", "Click any account above to autofill (password: ")}
        <span className="font-medium text-ink-secondary">Taktik2026!</span>).
      </p>
    </form>
  );
}
