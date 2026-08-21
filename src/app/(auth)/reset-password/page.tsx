import type { Metadata } from "next";
import { AuthBrandPanel } from "@/components/auth/components/auth-brand-panel";
import { ResetPasswordForm } from "@/components/auth/components/reset-password-form";
import Link from "next/link";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Reset Password | Tribute",
  description: "Reset your Tribute account password.",
};

export default function ResetPasswordPage() {
  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      <AuthBrandPanel
        quote="Every time I visit my mother's memorial page, I feel close to her again. Tribute has made sure her memory lives on forever."
        attribution="Michael Adeyemi, son of Grace Adeyemi"
      />

      <div className="flex flex-col justify-center items-center p-6 sm:p-12">
        <div className="w-full max-w-[420px] space-y-8">
          {/* Mobile logo */}
          <Link href="/" className="flex lg:hidden font-bold text-2xl tracking-tight text-foreground">
            Tribute
          </Link>

          <div className="space-y-2">
            <h1 className="text-2xl font-bold text-foreground">Set new password</h1>
            <p className="text-muted-foreground">
              Please enter your new password below. Make sure it&apos;s strong and secure.
            </p>
          </div>

          <Suspense fallback={<div className="h-64" />}>
            <ResetPasswordForm />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
