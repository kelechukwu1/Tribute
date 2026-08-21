"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { useWizardStore } from "@/stores/create-memorial/wizard.store";
import { PersonalDetailsFormData, personalDetailsSchema } from "@/validations/create-memorial/wizard.schema";
import { StepCard, StepHeader, StepNav } from "../wizard-step-wrapper";
import { sanitizeSubdomain, checkSubdomainAvailability, SubdomainCheckResult } from "@/utils/subdomain";
import { Globe, Loader2, CheckCircle2, XCircle } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { RELATIONSHIPS, DESIGNATIONS } from "@/data/create";

export function Step1PersonalDetails() {
  const { formData, updateFormData, nextStep } = useWizardStore();

  const saved = formData.personalDetails;

  const [availability, setAvailability] = useState<SubdomainCheckResult | null>(null);
  const [isChecking, setIsChecking] = useState(false);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isValid },
  } = useForm<PersonalDetailsFormData>({
    resolver: zodResolver(personalDetailsSchema),
    mode: "onChange",
    defaultValues: saved ?? {
      gender: "male",
      subdomain: "",
    },
  });

  const designation = watch("designation");
  const subdomain = watch("subdomain");
  const relationship = watch("relationship");

  const checkAvailability = useCallback(async (value: string) => {
    if (!value || value.length < 3) {
      setAvailability(null);
      return;
    }
    setIsChecking(true);
    setAvailability(null);
    try {
      const result = await checkSubdomainAvailability(value);
      setAvailability(result);
    } finally {
      setIsChecking(false);
    }
  }, []);

  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    if (!errors.subdomain && subdomain) {
      debounceRef.current = setTimeout(() => {
        checkAvailability(subdomain);
      }, 700);
    } else {
      setAvailability(null);
    }
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [subdomain, errors.subdomain, checkAvailability]);

  const handleSubdomainChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value;
    const sanitized = sanitizeSubdomain(raw);
    setValue("subdomain", sanitized, { shouldValidate: true });
  };

  const onSubmit = (data: PersonalDetailsFormData) => {
    if (availability?.status !== "available") return;
    updateFormData("personalDetails", data);
    nextStep();
  };

  const fullUrl = subdomain ? `https://${subdomain}.tribute.com` : "https://your-loved-one-name.tribute.com";

  return (
    <StepCard>
      <StepHeader
        title="This memorial is dedicated to:"
        description="Tell us about your loved one and set up their memorial web address."
      />

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
        {/* Name Row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="space-y-1.5">
            <Label htmlFor="firstName">First name <span className="text-destructive">*</span></Label>
            <Input id="firstName" placeholder="Jane" {...register("firstName")} aria-invalid={!!errors.firstName} />
            {errors.firstName && <p className="text-xs text-destructive">{errors.firstName.message}</p>}
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="middleName">Middle name</Label>
            <Input id="middleName" placeholder="Grace" {...register("middleName")} />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="lastName">Last name <span className="text-destructive">*</span></Label>
            <Input id="lastName" placeholder="Adeyemi" {...register("lastName")} aria-invalid={!!errors.lastName} />
            {errors.lastName && <p className="text-xs text-destructive">{errors.lastName.message}</p>}
          </div>
        </div>

        {/* Gender */}
        <div className="space-y-1.5">
          <Label>Gender <span className="text-destructive">*</span></Label>
          <div className="flex gap-6">
            {(["male", "female", "other"] as const).map((g) => (
              <label key={g} className="flex items-center gap-2 cursor-pointer group">
                <input
                  type="radio"
                  value={g}
                  {...register("gender")}
                  className="accent-primary size-4"
                />
                <span className="text-sm capitalize text-muted-foreground group-hover:text-foreground transition-colors">{g}</span>
              </label>
            ))}
          </div>
          {errors.gender && <p className="text-xs text-destructive">{errors.gender.message}</p>}
        </div>

        {/* Relationship and Designation Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Relationship */}
          <div className="space-y-1.5">
            <Label>Your relationship to them <span className="text-destructive">*</span></Label>
            <Select onValueChange={(val: string | null) => val && setValue("relationship", val, { shouldValidate: true })} defaultValue={relationship}>
              <SelectTrigger className={cn(errors.relationship && "border-destructive")}>
                <SelectValue placeholder="Select relationship" />
              </SelectTrigger>
              <SelectContent>
                {RELATIONSHIPS.map((r) => (
                  <SelectItem key={r} value={r}>{r}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.relationship && <p className="text-xs text-destructive">{errors.relationship.message}</p>}
          </div>

          {/* Designation */}
          <div className="space-y-1.5">
            <Label>Special designation <span className="text-muted-foreground text-xs">(optional)</span></Label>
            <Select onValueChange={(val: string | null) => val && setValue("designation", val)} defaultValue={designation}>
              <SelectTrigger>
                <SelectValue placeholder="Select designation (if any)" />
              </SelectTrigger>
              <SelectContent>
                {DESIGNATIONS.map((d) => (
                  <SelectItem key={d} value={d}>{d}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <input type="hidden" {...register("designation")} />
          </div>
        </div>

        {/* Designation "Other" free text */}
        {designation === "Other" && (
          <div className="space-y-1.5 w-[49%]">
            <Input
              placeholder="Please specify designation..."
              {...register("designationOther")}
            />
          </div>
        )}

        {/* Nickname */}
        <div className="space-y-1.5 w-[49%]">
          <Label htmlFor="nickname">Nickname <span className="text-muted-foreground text-xs">(optional)</span></Label>
          <Input id="nickname" placeholder="e.g. Mama, Pop, Grandpa Joe" {...register("nickname")} />
        </div>

        {/* Subdomain Input */}
        <div className="flex flex-col md:flex-row gap-6 pt-4 border-t border-border items-start">
          <div className="space-y-1.5 flex-1 w-full">
            <Label htmlFor="subdomain">Web Address <span className="text-destructive">*</span></Label>
            <div className="relative flex items-center">
              <span className="absolute left-3 text-muted-foreground text-sm select-none">https://</span>
              <Input
                id="subdomain"
                className={cn(
                  "pl-[62px] pr-[100px]",
                  availability?.status === "available" && "border-green-500 focus-visible:ring-green-400",
                  availability?.status === "taken" && "border-destructive focus-visible:ring-destructive",
                )}
                placeholder="jane-doe"
                value={subdomain ?? ""}
                onChange={handleSubdomainChange}
                autoComplete="off"
                spellCheck={false}
              />
              <span className="absolute right-3 text-muted-foreground text-sm select-none whitespace-nowrap">.tribute.com</span>
            </div>

            {/* Validation / Availability Feedback */}
            <div className="flex items-center gap-1.5 min-h-[18px]">
              {errors.subdomain && (
                <>
                  <XCircle className="size-3.5 text-destructive shrink-0" />
                  <p className="text-xs text-destructive">{errors.subdomain.message}</p>
                </>
              )}
              {!errors.subdomain && isChecking && (
                <>
                  <Loader2 className="size-3.5 text-muted-foreground animate-spin shrink-0" />
                  <p className="text-xs text-muted-foreground">Checking availability…</p>
                </>
              )}
              {!errors.subdomain && !isChecking && availability?.status === "available" && (
                <>
                  <CheckCircle2 className="size-3.5 text-green-600 shrink-0" />
                  <p className="text-xs text-green-700">{availability.message}</p>
                </>
              )}
              {!errors.subdomain && !isChecking && availability?.status === "taken" && (
                <>
                  <XCircle className="size-3.5 text-destructive shrink-0" />
                  <p className="text-xs text-destructive">{availability.message}</p>
                </>
              )}
            </div>

            <p className="text-xs text-muted-foreground">
              Only lowercase letters, numbers, and hyphens.
            </p>
          </div>

          <div className="w-full md:w-1/2 space-y-1.5">
            <Label className="text-muted-foreground">Preview</Label>
            <div className="flex items-center h-10 gap-2 px-3 py-2 bg-muted/40 rounded-md border border-dashed border-border text-sm text-muted-foreground overflow-hidden">
              <Globe className="size-4 shrink-0 opacity-50" />
              <span className={cn("truncate transition-colors", subdomain && "text-primary font-medium")}>
                {fullUrl}
              </span>
            </div>
          </div>
        </div>

        <StepNav
          showBack={false}
          onNext={handleSubmit(onSubmit)}
          isNextDisabled={!isValid || availability?.status !== "available" || isChecking}
        />
      </form>
    </StepCard>
  );
}
