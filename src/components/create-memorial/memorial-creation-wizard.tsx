"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { useWizardStore } from "@/stores/create-memorial/wizard.store";
import { WizardProgress } from "./wizard-progress";
import { WizardStepWrapper } from "./wizard-step-wrapper";
import { DraftRestorationBanner } from "./draft-restoration-banner";

// Lazy-load each step
const StepComponents = {
  "personal-details": dynamic(() =>
    import("./steps/step-1-personal-details").then((m) => ({ default: m.Step1PersonalDetails })),
    { ssr: false, loading: () => <p>Loading...</p> }
  ),
  "life-dates": dynamic(() =>
    import("./steps/step-2-life-dates").then((m) => ({ default: m.Step2LifeDates })),
    { ssr: false, loading: () => <p>Loading...</p> }
  ),
  "subscription": dynamic(() =>
    import("./steps/step-3-subscription").then((m) => ({ default: m.Step3Subscription })),
    { ssr: false }
  ),
  "privacy": dynamic(() =>
    import("./steps/step-4-privacy").then((m) => ({ default: m.Step4Privacy })),
    { ssr: false }
  ),
} as const;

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

  useEffect(() => {
    if (hasDraft && currentStepIndex > 0) {
      setShowDraftBanner(true);
    }
  }, []);

  useEffect(() => {
    if (currentStepIndex > prevIndexRef.current) {
      setDirection("forward");
    } else {
      setDirection("backward");
    }
    prevIndexRef.current = currentStepIndex;
  }, [currentStepIndex]);

  useEffect(() => {
    if (!isDirty) return;
    const timer = setTimeout(() => {
      markSaved();
    }, 5000);
    return () => clearTimeout(timer);
  }, [isDirty, markSaved]);

  const StepComponent = StepComponents[currentStep as keyof typeof StepComponents];

  useEffect(() => {
    if (!StepComponent) {
      resetWizard();
    }
  }, [StepComponent, resetWizard]);

  if (!StepComponent) return null;
  return (
    <div className="min-h-screen flex flex-col bg-background">
      {showDraftBanner && (
        <DraftRestorationBanner
          onDismiss={() => { resetWizard(); setShowDraftBanner(false); }}
          onRestore={() => setShowDraftBanner(false)}
        />
      )}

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

      <main className="flex flex-col items-center justify-start flex-1 p-4">
        <div className="w-full max-w-4xl sm:max-w-5xl lg:max-w-6xl">
          <WizardStepWrapper stepKey={currentStep} direction={direction}>
            <StepComponent />
          </WizardStepWrapper>
        </div>
      </main>
    </div>
  );
}
