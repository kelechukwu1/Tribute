"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { Check, CheckCircle2, ShieldCheck, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { useWizardStore } from "@/stores/create-memorial/wizard.store";
import { SubscriptionPlan } from "@/interfaces/create-memorial/wizard.interface";
import { StepCard, StepHeader, StepNav } from "../wizard-step-wrapper";
import { PLANS } from "@/data";

export function Step3Subscription() {
  const { formData, updateFormData, nextStep, prevStep } = useWizardStore();
  const [selected, setSelected] = useState<SubscriptionPlan>(
    formData.subscription?.plan ?? "basic"
  )

  const onNext = () => {
    updateFormData("subscription", { plan: selected });
    nextStep();
  };

  return (
    <StepCard className="max-w-3xl mx-auto">
      <StepHeader
        title="Choose your plan"
        description="All plans include a 30-day money-back guarantee. You can upgrade at any time."
      />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        {PLANS.map((plan) => {
          const isSelected = selected === plan.id;
          return (
            <div
              key={plan.id}
              className={cn(
                "relative flex flex-col rounded-xl border-2 overflow-hidden transition-all duration-200 cursor-pointer h-full",
                "hover:shadow-md",
                isSelected ? "border-primary shadow-md" : "border-border/50"
              )}
              onClick={() => setSelected(plan.id)}
            >
              {isSelected && (
                <div className="absolute top-3 left-3 z-10 rounded-full p-0.5">
                  <CheckCircle2 className="size-4 text-primary" />
                </div>
              )}
              <div className="p-5 text-center flex flex-col h-[140px] justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-2">{plan.name}</p>
                  <div className="flex items-start justify-center gap-0.5">
                    {plan.price === "Free" ? (
                      <span className="text-4xl font-light text-foreground/70">Free</span>
                    ) : (
                      <>
                        <span className="text-base font-semibold mt-1">$</span>
                        <span className="text-4xl font-light">{plan.price.replace("$", "")}</span>
                        <span className="text-xs mt-2 text-muted-foreground">{plan.priceSub}</span>
                      </>
                    )}
                  </div>
                </div>
                <p className="text-xs text-muted-foreground mt-2 min-h-[16px] flex items-center justify-center">{plan.billing}</p>
              </div>

              <div className="border-t border-border/40 px-5 py-4 bg-muted/20 flex-1">
                <div className="mb-4 text-left">
                  <p className="text-sm font-medium text-foreground mb-1">{plan.subtitle}</p>
                  <p className="text-xs text-muted-foreground leading-relaxed">{plan.description}</p>
                </div>
                <ul className="space-y-2">
                  {plan.features.map((f) => (
                    <li key={f.label} className="flex items-center gap-2 text-xs">
                      {f.included ? (
                        <Check className="size-3.5 text-teal-600 shrink-0" />
                      ) : (
                        <div className="size-3.5 shrink-0" />
                      )}
                      <span className={cn(f.included ? "text-foreground" : "text-muted-foreground/50 line-through")}>
                        {f.label}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          );
        })}
      </div>

      {/* Trust signals */}
      <div className="mt-10 flex justify-center mb-4">
        <TooltipProvider>
          <Tooltip delayDuration={300}>
            <TooltipTrigger asChild>
              <div className="relative inline-flex group cursor-pointer">
                <div className="absolute transition-all duration-500 opacity-60 -inset-px bg-primary/40 rounded-full blur-md group-hover:opacity-80 group-hover:duration-200"></div>
                <div className="relative inline-flex items-center gap-1 px-6 py-2 bg-background border border-primary/20 rounded-full shadow-sm">
                  <ShieldCheck className="size-3.5 text-primary" />
                  <span className="text-xs font-medium text-foreground">
                    30-day money-back guarantee
                  </span>
                </div>
              </div>
            </TooltipTrigger>
            <TooltipContent
              className="max-w-xs text-center p-4 !bg-white !text-primary border border-primary/20 shadow-lg rounded-xl [&>svg]:!fill-white [&>svg]:!bg-white"
              sideOffset={10}
            >
              <p className="text-xs font-medium text-primary leading-relaxed">
                We want you to be completely satisfied with your tribute.com memorial. If you wish to cancel your Premium plan for any reason within the first 30 days, we will issue a full refund.
              </p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </div>

      <StepNav onBack={prevStep} onNext={onNext} />
    </StepCard>
  );
}
