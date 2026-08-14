"use client";

import { cn } from "@/lib/utils";
import { Check } from "lucide-react";
import { WIZARD_STEPS, WIZARD_STEP_LABELS, WizardStep } from "@/interfaces/create-memorial/wizard.interface";

interface WizardProgressProps {
  currentStepIndex: number;
}

export function WizardProgress({ currentStepIndex }: WizardProgressProps) {
  return (
    <div className="w-full">
      {/* Desktop: numbered step list */}
      <div className="hidden sm:flex items-center justify-center gap-0 w-full overflow-x-auto">
        {WIZARD_STEPS.map((step, i) => {
          const isCompleted = i < currentStepIndex;
          const isCurrent = i === currentStepIndex;
          const isLast = i === WIZARD_STEPS.length - 1;

          return (
            <div key={step} className="flex items-center shrink-0">
              <div className="flex flex-col items-center gap-1.5">
                <div
                  className={cn(
                    "flex items-center justify-center size-5 rounded-full text-[10px] font-semibold border transition-all duration-300",
                    isCompleted && "bg-primary border-primary text-primary-foreground",
                    isCurrent && "bg-background border-primary text-primary shadow-md ring-2 ring-primary/20",
                    !isCompleted && !isCurrent && "bg-white border-muted-foreground/20 text-muted-foreground/50"
                  )}
                >
                  {isCompleted ? <Check className="size-3" /> : i + 1}
                </div>
                <span
                  className={cn(
                    "text-[11px] font-medium whitespace-nowrap transition-colors duration-300",
                    isCurrent && "text-primary",
                    isCompleted && "text-primary/80",
                    !isCompleted && !isCurrent && "text-muted-foreground/40"
                  )}
                >
                  {WIZARD_STEP_LABELS[step as WizardStep]}
                </span>
              </div>
              {!isLast && (
                <div
                  className={cn(
                    "h-[2px] w-6 mx-1 rounded-full transition-all duration-500 mb-4",
                    isCompleted ? "bg-primary" : "bg-muted-foreground/15"
                  )}
                />
              )}
            </div>
          );
        })}
      </div>

      {/* Mobile: compact progress bar */}
      <div className="sm:hidden px-4">
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-xs font-medium text-primary">
            Step {currentStepIndex + 1} of {WIZARD_STEPS.length}
          </span>
          <span className="text-xs text-muted-foreground">
            {WIZARD_STEP_LABELS[WIZARD_STEPS[currentStepIndex] as WizardStep]}
          </span>
        </div>
        <div className="h-1.5 bg-muted rounded-full overflow-hidden">
          <div
            className="h-full bg-primary rounded-full transition-all duration-500 ease-out"
            style={{ width: `${((currentStepIndex + 1) / WIZARD_STEPS.length) * 100}%` }}
          />
        </div>
      </div>
    </div>
  );
}
