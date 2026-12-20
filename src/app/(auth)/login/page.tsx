import type { Metadata } from "next";
import Link from "next/link";
import { AuthShell } from "@/components/layout/auth-shell";
import { LoginForm } from "@/features/auth/login-form";

export const metadata: Metadata = {
  title: "Sign in",
  description: "Sign in to your TaktikPro football and futsal coaching workspace.",
};

export default function LoginPage() {
  return (
    <AuthShell
      title="Sign in to TaktikPro"
      description="Access your squads, training schedule, and tactical boards."
      footer={
        <>
          New to TaktikPro?{" "}
          <Link href="/register" className="font-semibold text-brand hover:underline">
            Create an account
          </Link>
        </>
      }
    >
      <LoginForm />
    </AuthShell>
  );
}
