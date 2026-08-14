"use client";

import { motion } from "framer-motion";
import { Flame, ArrowRight, UserPlus, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useWizardStore } from "@/stores/create-memorial/wizard.store";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

// Use a dynamic import for canvas-confetti since it uses browser APIs
function fireConfetti() {
  if (typeof window === "undefined") return;
  // Gentle confetti burst
  const defaults = { startVelocity: 20, spread: 360, ticks: 60, zIndex: 999 };
  const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

  setTimeout(() => {
    import("canvas-confetti").then(({ default: confetti }) => {
      confetti({
        ...defaults,
        particleCount: 60,
        origin: { x: randomInRange(0.2, 0.4), y: 0.4 },
        colors: ["#b45309", "#d97706", "#fbbf24", "#ffffff"],
      });
      confetti({
        ...defaults,
        particleCount: 60,
        origin: { x: randomInRange(0.6, 0.8), y: 0.4 },
        colors: ["#b45309", "#d97706", "#fbbf24", "#ffffff"],
      });
    });
  }, 300);
}

export function Step8Completion() {
  const { formData, clearDraft } = useWizardStore();
  const router = useRouter();

  const firstName = formData.personalDetails?.firstName ?? "Your Loved One";
  const subdomainSlug = formData.personalDetails?.subdomain;

  useEffect(() => {
    fireConfetti();
  }, []);

  const handleGetStarted = () => {
    clearDraft();
    // Navigate to memorial dashboard (to be built)
    router.push(`/memorial/${subdomainSlug}/dashboard`);
  };

  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl border border-white/60 p-8 sm:p-12 max-w-md w-full text-center"
      >
        {/* Icon */}
        <div className="flex items-center justify-center w-16 h-16 mx-auto mb-5 rounded-full bg-primary/10 border-2 border-primary/20">
          <Flame className="w-8 h-8 text-primary" />
        </div>

        {/* Heading */}
        <h2 className="text-2xl font-bold font-serif text-foreground mb-2">
          {firstName}&apos;s online memorial is ready
        </h2>
        <p className="text-sm text-muted-foreground mb-8 leading-relaxed">
          You can begin adding photos and memories, and invite others to join in creating a meaningful tribute.
        </p>

        {/* Primary CTA */}
        <Button
          onClick={handleGetStarted}
          className="w-full bg-primary hover:bg-primary/90 text-primary-foreground mb-4"
          size="lg"
        >
          Get started
          <ArrowRight className="w-4 h-4 ml-1" />
        </Button>

        {/* Secondary actions */}
        <div className="grid grid-cols-2 gap-3">
          <Button
            variant="outline"
            className="flex items-center gap-2 text-sm"
            onClick={() => {/* TODO: open invite modal */}}
          >
            <UserPlus className="w-4 h-4" />
            Invite family
          </Button>
          <Button
            variant="outline"
            className="flex items-center gap-2 text-sm"
            onClick={() => {
              if (navigator.share) {
                navigator.share({
                  title: `${firstName}'s Memorial`,
                  url: `https://${subdomainSlug}.tribute.com`,
                });
              }
            }}
          >
            <Share2 className="w-4 h-4" />
            Share
          </Button>
        </div>

        {/* URL */}
        <p className="mt-6 text-xs text-muted-foreground">
          Your memorial is live at{" "}
          <span className="font-medium text-primary">
            https://{subdomainSlug}.tribute.com
          </span>
        </p>
      </motion.div>
    </div>
  );
}
