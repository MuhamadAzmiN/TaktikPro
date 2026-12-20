import type { Metadata } from "next";
import Link from "next/link";
import { AuthShell } from "@/components/layout/auth-shell";
import { RegisterForm } from "@/features/auth/register-form";

export const metadata: Metadata = {
  title: "Create account",
  description: "Register your football, mini soccer, or futsal team on TaktikPro.",
};

export default function RegisterPage() {
  return (
    <AuthShell
      title="Create your account"
      description="Start managing Football 11v11, Mini Soccer, or Futsal in minutes."
      footer={
        <>
          Already have an account?{" "}
          <Link href="/login" className="font-semibold text-brand hover:underline">
            Sign in
          </Link>
        </>
      }
    >
      <RegisterForm />
    </AuthShell>
  );
}
