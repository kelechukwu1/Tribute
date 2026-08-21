"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { Globe, Lock } from "lucide-react";
import { useWizardStore } from "@/stores/create-memorial/wizard.store";
import { PrivacyOption } from "@/interfaces/create-memorial/wizard.interface";
import { StepCard, StepHeader, StepNav } from "../wizard-step-wrapper";
import { useRouter } from "next/navigation";

const OPTIONS: {
  id: PrivacyOption;
  label: string;
  description: string;
  icon: React.ElementType;
  badge?: string;
}[] = [
  {
    id: "public",
    label: "All visitors can view and contribute.",
    description: "This option allows easy access to the website and facilitates collaboration. Recommended for most memorials.",
    icon: Globe,
    badge: "Recommended",
  },
  {
    id: "private",
    label: "Visible only to me.",
    description: "Choose this option if you do not want the memorial to be visible to others at this time. You can change this later.",
    icon: Lock,
  },
];

export function Step4Privacy() {
  const { formData, updateFormData, prevStep, clearDraft } = useWizardStore();
  const router = useRouter();
  const [selected, setSelected] = useState<PrivacyOption>(
    formData.privacy?.privacy ?? "public"
  );

  const onNext = () => {
    updateFormData("privacy", { privacy: selected });
    // Clear wizard draft — the user is now on the real dashboard, not in the wizard
    clearDraft();
    // Redirect to the memorial dashboard where the user will pick a theme
    const subdomain = formData.personalDetails?.subdomain || "justine-obiefuna";
    router.push(`/${subdomain}/about`);
  };

  return (
    <StepCard>
      <StepHeader
        title="Privacy options"
        description="Would you like to share your memorial with others or keep it private? (This can be changed later.)"
      />

      <div className="space-y-3 mb-2">
        {OPTIONS.map((opt) => {
          const Icon = opt.icon;
          const isSelected = selected === opt.id;

          return (
            <label
              key={opt.id}
              htmlFor={`privacy-${opt.id}`}
              className={cn(
                "flex items-start gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all duration-200",
                "hover:shadow-sm",
                isSelected
                  ? "border-primary bg-primary/5"
                  : "border-border/50 bg-white/60"
              )}
            >
              <input
                id={`privacy-${opt.id}`}
                type="radio"
                name="privacy"
                value={opt.id}
                checked={isSelected}
                onChange={() => setSelected(opt.id)}
                className="mt-1 accent-primary w-4 h-4 shrink-0"
              />
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <Icon className={cn("w-4 h-4", isSelected ? "text-primary" : "text-muted-foreground")} />
                  <span className={cn("text-sm font-medium", isSelected ? "text-primary text-opacity-90" : "text-foreground")}>
                    {opt.label}
                  </span>
                  {opt.badge && (
                    <span className="text-[10px] font-semibold text-primary-foreground bg-primary px-1.5 py-0.5 rounded-full">
                      {opt.badge}
                    </span>
                  )}
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">{opt.description}</p>
              </div>
            </label>
          );
        })}
      </div>

      <StepNav onBack={prevStep} onNext={onNext} />
    </StepCard>
  );
}
