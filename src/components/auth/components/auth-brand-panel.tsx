import Image from "next/image";
import Link from "next/link";

interface AuthBrandPanelProps {
  quote: string;
  attribution: string;
}

export const AuthBrandPanel = ({ quote, attribution }: AuthBrandPanelProps) => {
  return (
    <div className="hidden lg:flex flex-col justify-between p-12 relative overflow-hidden min-h-screen">
      {/* Background Image */}
      <Image
        src="https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?q=80&w=1200&auto=format&fit=crop"
        alt="Peaceful forest light"
        fill
        className="object-cover"
        priority
      />

      {/* Dark gradient overlay for readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/40" />

      {/* Logo */}
      <Link href="/" className="relative z-10 font-bold text-2xl tracking-tight text-white">
        Tribute
      </Link>

      {/* Center decorative element */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center space-y-4 flex-1 py-16">
        <div className="w-16 h-px bg-white/30" />
        <p className="text-white/60 text-sm uppercase tracking-[0.2em] font-medium">
          Preserving Legacies
        </p>
        <div className="w-16 h-px bg-white/30" />
      </div>

      {/* Quote */}
      <blockquote className="relative z-10 space-y-4">
        <div className="w-10 h-0.5 bg-white/40 mb-6" />
        <p className="text-lg font-medium leading-relaxed text-white/90 max-w-sm">
          &ldquo;{quote}&rdquo;
        </p>
        <footer className="text-sm text-white/50">— {attribution}</footer>
      </blockquote>
    </div>
  );
};
