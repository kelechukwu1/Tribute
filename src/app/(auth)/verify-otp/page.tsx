"use client";

import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { AuthBrandPanel } from "@/components/auth/components/auth-brand-panel";
import { OtpVerificationForm } from "@/components/auth/components/otp-verification-form";
import { Button } from "@/components/ui/button";
import { Suspense, useState, useEffect } from "react";
import { toast } from "sonner";

function VerifyOtpContent() {
  const searchParams = useSearchParams();
  const typeParam = searchParams.get("type");
  const type = typeParam === "reset" ? "reset" : "email";

  const [countdown, setCountdown] = useState(60);

  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [countdown]);

  const handleResend = () => {
    toast.success("Code resent!", {
      description: "Please check your email for the new code.",
    });
    setCountdown(60);
  };

  return (
    <div className="w-full max-w-[420px] space-y-8 text-center">
      {/* Mobile logo */}
      <Link href="/" className="flex lg:hidden justify-center font-bold text-2xl tracking-tight text-foreground">
        Tribute
      </Link>

      <div className="space-y-3">
        <h1 className="text-3xl font-bold text-foreground">
          {type === "email" ? "Check your inbox" : "Enter reset code"}
        </h1>
        <p className="text-muted-foreground text-sm">
          {type === "email"
            ? "We sent you a 5-digit verification code. Enter it below to activate your account."
            : "We sent a 5-digit reset code to your email. Enter it below to securely reset your password."}
        </p>
      </div>

      <OtpVerificationForm type={type} />

      {/* Actions */}
      <div className="flex items-center justify-center gap-2 pt-2">
        <Button
          variant="ghost"
          size="sm"
          className="text-muted-foreground hover:text-foreground hover:underline"
          disabled={countdown > 0}
          onClick={handleResend}
        >
          {countdown > 0 ? `Resend code in ${countdown}s` : "Resend code"}
        </Button>
        <span className="text-muted-foreground/30">•</span>
        <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground hover:underline" asChild>
          <Link href="/login">Back to login</Link>
        </Button>
      </div>

      <p className="text-xs text-muted-foreground pt-4">
        Need help?{" "}
        <Link href="/support" className="underline underline-offset-4 hover:text-foreground">
          Contact support
        </Link>
      </p>
    </div>
  );
}

export default function VerifyOtpPage() {
  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      {/* Left Panel – Branding */}
      <AuthBrandPanel
        quote="Every time I visit my mother's memorial page, I feel close to her again. Tribute has made sure her memory lives on forever."
        attribution="Michael Adeyemi, son of Grace Adeyemi"
      />

      {/* Right Panel – Form */}
      <div className="flex flex-col justify-center items-center p-6 sm:p-12">
        <Suspense fallback={<div className="h-full flex items-center justify-center text-muted-foreground">Loading...</div>}>
          <VerifyOtpContent />
        </Suspense>
      </div>
    </div>
  );
}
