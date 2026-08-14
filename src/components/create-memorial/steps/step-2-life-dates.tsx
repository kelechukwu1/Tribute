"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { useWizardStore } from "@/stores/create-memorial/wizard.store";
import { LifeDatesFormData, lifeDatesSchema } from "@/validations/create-memorial/wizard.schema";
import { StepCard, StepHeader, StepNav } from "../wizard-step-wrapper";

export function Step2LifeDates() {
  const { formData, updateFormData, nextStep, prevStep } = useWizardStore();
  const saved = formData.lifeDates;

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { isValid },
  } = useForm<LifeDatesFormData>({
    resolver: zodResolver(lifeDatesSchema),
    mode: "onChange",
    defaultValues: saved,
  });

  const isBirthUnknown = watch("isDateOfBirthUnknown");
  const isDeathUnknown = watch("isDateOfDeathUnknown");

  const onSubmit = (data: LifeDatesFormData) => {
    updateFormData("lifeDates", data);
    nextStep();
  };

  return (
    <StepCard>
      <StepHeader
        title="Birth & death details"
        description="These details will appear on your loved one's memorial page. All fields are optional."
      />

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6" noValidate>
        {/* Birth Details */}
        <div className="space-y-4">
          <h3 className="text-sm font-semibold text-foreground/80 uppercase tracking-wide">Birth</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="birthDate">Date of birth</Label>
              <Input
                id="birthDate"
                type="date"
                {...register("birthDate")}
                disabled={isBirthUnknown}
                className="disabled:opacity-50"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="birthPlace">Place of birth</Label>
              <Input
                id="birthPlace"
                placeholder="City, Country"
                {...register("birthPlace")}
                disabled={isBirthUnknown}
                className="disabled:opacity-50"
              />
            </div>
          </div>
          <label className="flex items-center gap-2 cursor-pointer group w-fit">
            <Checkbox
              checked={isBirthUnknown}
              onCheckedChange={(checked) => setValue("isDateOfBirthUnknown", !!checked)}
            />
            <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
              Date of birth is unknown
            </span>
          </label>
        </div>

        <div className="h-px bg-border/60" />

        {/* Death Details */}
        <div className="space-y-4">
          <h3 className="text-sm font-semibold text-foreground/80 uppercase tracking-wide">Passing</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="deathDate">Date of passing</Label>
              <Input
                id="deathDate"
                type="date"
                {...register("deathDate")}
                disabled={isDeathUnknown}
                className="disabled:opacity-50"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="deathPlace">Place of passing</Label>
              <Input
                id="deathPlace"
                placeholder="City, Country"
                {...register("deathPlace")}
                disabled={isDeathUnknown}
                className="disabled:opacity-50"
              />
            </div>
          </div>
          <label className="flex items-center gap-2 cursor-pointer group w-fit">
            <Checkbox
              checked={isDeathUnknown}
              onCheckedChange={(checked) => setValue("isDateOfDeathUnknown", !!checked)}
            />
            <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
              Date of passing is unknown
            </span>
          </label>
        </div>

        <StepNav onBack={prevStep} onNext={handleSubmit(onSubmit)} />
      </form>
    </StepCard>
  );
}
