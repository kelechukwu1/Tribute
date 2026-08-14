import Link from "next/link";
import type { Metadata } from "next";
import { LoginForm } from "@/components/auth/components/login-form";
import { AuthBrandPanel } from "@/components/auth/components/auth-brand-panel";

export const metadata: Metadata = {
  title: "Log In | Tribute",
  description:
    "Log in to your Tribute account to manage and share your memorial pages.",
};

export default function LoginPage() {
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
            <h1 className="text-2xl font-bold text-foreground">Welcome back</h1>
            <p className="text-muted-foreground">
              Log in to continue managing your tribute pages.
            </p>
          </div>

          <LoginForm />
        </div>
      </div>
    </div>
  );
}
