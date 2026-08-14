"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { useWizardStore } from "@/stores/create-memorial/wizard.store";
import { WizardProgress } from "./wizard-progress";
import { WizardStepWrapper } from "./wizard-step-wrapper";
import { FileEdit } from "lucide-react";
import { cn } from "@/lib/utils";

// ─── Lazy-load each step ──────────────────────────────────────────────────────

const StepComponents = {
  "personal-details": dynamic(() =>
    import("./steps/step-1-personal-details").then((m) => ({ default: m.Step1PersonalDetails })),
    { ssr: false }
  ),
  "life-dates": dynamic(() =>
    import("./steps/step-2-life-dates").then((m) => ({ default: m.Step2LifeDates })),
    { ssr: false }
  ),
  "subscription": dynamic(() =>
    import("./steps/step-3-subscription").then((m) => ({ default: m.Step3Subscription })),
    { ssr: false }
  ),
  "privacy": dynamic(() =>
    import("./steps/step-4-privacy").then((m) => ({ default: m.Step4Privacy })),
    { ssr: false }
  ),
  "theme": dynamic(() =>
    import("./steps/step-5-theme").then((m) => ({ default: m.Step5Theme })),
    { ssr: false }
  ),
  "completion": dynamic(() =>
    import("./steps/step-8-completion").then((m) => ({ default: m.Step8Completion })),
    { ssr: false }
  ),
} as const;

// ─── Draft Restoration Banner ─────────────────────────────────────────────────

function DraftRestorationBanner({ onDismiss, onRestore }: { onDismiss: () => void; onRestore: () => void }) {
  return (
    <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 bg-primary text-primary-foreground px-5 py-3 rounded-xl shadow-xl text-sm font-medium animate-in slide-in-from-top-3 duration-300">
      <span className="flex items-center gap-1.5">
        <FileEdit className="w-4 h-4" />
        Draft found. Continue where you left off?
      </span>
      <button onClick={onRestore} className="underline underline-offset-2 hover:no-underline">Resume</button>
      <button onClick={onDismiss} className="text-primary-foreground/70 hover:text-primary-foreground">✕</button>
    </div>
  );
}

// ─── Main Wizard Component ────────────────────────────────────────────────────

export function MemorialCreationWizard() {
  const {
    currentStep,
    currentStepIndex,
    hasDraft,
    isDirty,
    lastSavedAt,
    markSaved,
    resetWizard,
  } = useWizardStore();

  const [showDraftBanner, setShowDraftBanner] = useState(false);
  const [direction, setDirection] = useState<"forward" | "backward">("forward");
  const prevIndexRef = useRef(currentStepIndex);

  // Show draft restoration banner on initial mount if draft exists
  useEffect(() => {
    if (hasDraft && currentStepIndex > 0) {
      setShowDraftBanner(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Only run once on mount

  // Detect transition direction
  useEffect(() => {
    if (currentStepIndex > prevIndexRef.current) {
      setDirection("forward");
    } else {
      setDirection("backward");
    }
    prevIndexRef.current = currentStepIndex;
  }, [currentStepIndex]);

  // Autosave: flush dirty state every 5 seconds
  useEffect(() => {
    if (!isDirty) return;
    const timer = setTimeout(() => {
      markSaved();
    }, 5000);
    return () => clearTimeout(timer);
  }, [isDirty, markSaved]);

  const isCompletion = currentStep === "completion";
  const isTheme = currentStep === "theme";
  const isFullScreenStep = isCompletion || isTheme;
  const StepComponent = StepComponents[currentStep as keyof typeof StepComponents];

  // Safeguard against outdated local storage draft states
  useEffect(() => {
    if (!StepComponent) {
      resetWizard();
    }
  }, [StepComponent, resetWizard]);

  if (!StepComponent) return null;
  return (
    <div className="min-h-screen flex flex-col">
      {/* Draft Banner */}
      {showDraftBanner && (
        <DraftRestorationBanner
          onDismiss={() => { resetWizard(); setShowDraftBanner(false); }}
          onRestore={() => setShowDraftBanner(false)}
        />
      )}

      {/* Header */}
      {!isFullScreenStep && (
        <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-border/40">
          <div className="max-w-4xl mx-auto p-3">
            <div className="flex items-center justify-between mb-2">
              <span className="font-serif text-xl font-bold text-foreground tracking-tight">Tribute</span>
              <span className="text-xs text-muted-foreground hidden sm:block">
                Create a Memorial
              </span>
            </div>
            <WizardProgress currentStepIndex={currentStepIndex} />
          </div>
        </header>
      )}

      {/* Content */}
      <main className={cn("flex flex-col items-center justify-start flex-1", isFullScreenStep ? "" : "p-4")}>
        <div className={cn("w-full", isTheme ? "max-w-none h-[100dvh]" : isCompletion ? "max-w-lg p-4" : "max-w-3xl")}>
          <WizardStepWrapper stepKey={currentStep} direction={direction}>
            <StepComponent />
          </WizardStepWrapper>
        </div>
      </main>
    </div>
  );
}
