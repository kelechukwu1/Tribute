import Link from "next/link";
import type { Metadata } from "next";
import { AuthBrandPanel } from "@/components/auth/components/auth-brand-panel";
import { ForgotPasswordForm } from "@/components/auth/components/forgot-password-form";

export const metadata: Metadata = {
  title: "Forgot Password | Tribute",
  description: "Reset your Tribute account password.",
};

export default function ForgotPasswordPage() {
  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      {/* Left Panel – Branding */}
      <AuthBrandPanel
        quote="Every time I visit my mother's memorial page, I feel close to her again. Tribute has made sure her memory lives on forever."
        attribution="Michael Adeyemi, son of Grace Adeyemi"
      />

      {/* Right Panel – Form */}
      <div className="flex flex-col justify-center items-center p-6 sm:p-12">
        <div className="w-full max-w-[420px] space-y-8">
          {/* Mobile logo */}
          <Link href="/" className="flex lg:hidden font-bold text-2xl tracking-tight text-foreground">
            Tribute
          </Link>

          <div className="space-y-2">
            <h1 className="text-2xl font-bold text-foreground">Forgot Password</h1>
            <p className="text-muted-foreground">
              Enter your email address and we&apos;ll send you a 6-digit code to reset your password.
            </p>
          </div>

          <ForgotPasswordForm />

          <p className="text-center text-sm text-muted-foreground">
            Remembered your password?{" "}
            <Link href="/login" className="text-primary font-medium hover:underline underline-offset-4">
              Back to login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
