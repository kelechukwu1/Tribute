import Link from "next/link";
import type { Metadata } from "next";
import { AuthBrandPanel } from "@/components/auth/components/auth-brand-panel";

export const metadata: Metadata = {
  title: "Sign Up | Tribute",
  description:
    "Create a free Tribute account and start building a beautiful digital memorial for your loved ones.",
};

export default function SignupPage() {
  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      {/* Left Panel – Branding */}
      <AuthBrandPanel
        quote="Creating a memorial for my father on Tribute helped our entire family heal together. It's more than a website — it's a living tribute."
        attribution="Sarah Johnson, daughter of Robert Johnson"
      />

      {/* Right Panel – Form */}
      <div className="flex flex-col justify-center items-center p-6 sm:p-12">
        <div className="w-full max-w-[420px] space-y-8">
          {/* Mobile logo */}
          <Link href="/" className="flex lg:hidden font-bold text-2xl tracking-tight text-foreground">
            Tribute
          </Link>

          <div className="space-y-2">
            <h1 className="text-2xl font-bold text-foreground">Create your account</h1>
            <p className="text-muted-foreground">
              Start building a meaningful memorial in minutes.
            </p>
          </div>

          {/* Dynamically import form to keep page as Server Component */}
          <RegisterFormWrapper />
        </div>
      </div>
    </div>
  );
}

// Thin wrapper to allow dynamic import of client component
import { RegisterForm } from "@/components/auth/components/register-form";

function RegisterFormWrapper() {
  return <RegisterForm />;
}
