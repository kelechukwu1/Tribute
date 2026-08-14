"use client";

import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "framer-motion";
import { ReactNode } from "react";

interface WizardStepWrapperProps {
  children: ReactNode;
  stepKey: string;
  direction?: "forward" | "backward";
}

const variants = {
  enter: (dir: "forward" | "backward") => ({
    x: dir === "forward" ? 60 : -60,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (dir: "forward" | "backward") => ({
    x: dir === "forward" ? -60 : 60,
    opacity: 0,
  }),
};

export function WizardStepWrapper({ children, stepKey, direction = "forward" }: WizardStepWrapperProps) {
  return (
    <AnimatePresence mode="wait" custom={direction}>
      <motion.div
        key={stepKey}
        custom={direction}
        variants={variants}
        initial="enter"
        animate="center"
        exit="exit"
        transition={{ duration: 0.28, ease: [0.4, 0, 0.2, 1] }}
        className="w-full"
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}

// ─── Step Container Card ──────────────────────────────────────────────────────

interface StepCardProps {
  children: ReactNode;
  className?: string;
}

export function StepCard({ children, className }: StepCardProps) {
  return (
    <div
      className={cn(
        "bg-white/95 backdrop-blur-sm rounded-2xl shadow-xl border border-white/60 p-6 sm:p-7 w-full",
        className
      )}
    >
      {children}
    </div>
  );
}

// ─── Step Header ──────────────────────────────────────────────────────────────

interface StepHeaderProps {
  title: string;
  description?: string;
}

export function StepHeader({ title, description }: StepHeaderProps) {
  return (
    <div className="flex flex-col items-center justify-center mb-6">
      <h2 className="text-2xl font-bold text-foreground font-serif">{title}</h2>
      {description && (
        <p className="mt-1.5 text-sm text-muted-foreground">{description}</p>
      )}
    </div>
  );
}

// ─── Step Navigation Buttons ──────────────────────────────────────────────────

import { Button } from "@/components/ui/button";
import { ChevronLeft } from "lucide-react";

interface StepNavProps {
  onBack?: () => void;
  onNext?: () => void;
  nextLabel?: string;
  isNextDisabled?: boolean;
  isNextLoading?: boolean;
  showBack?: boolean;
}

export function StepNav({
  onBack,
  onNext,
  nextLabel = "Continue",
  isNextDisabled = false,
  isNextLoading = false,
  showBack = true,
}: StepNavProps) {
  return (
    <div className="flex items-center justify-between mt-8 pt-6 border-t border-border/50">
      {showBack ? (
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={onBack}
          className="gap-1.5 text-muted-foreground hover:text-foreground"
        >
          <ChevronLeft className="w-4 h-4" />
          Back
        </Button>
      ) : (
        <div />
      )}
      <Button
        type="button"
        onClick={onNext}
        disabled={isNextDisabled}
        isLoading={isNextLoading}
        className="min-w-[130px] bg-primary hover:bg-primary/90 text-primary-foreground"
        size="lg"
      >
        {nextLabel}
      </Button>
    </div>
  );
}
