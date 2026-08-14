import { z } from "zod";

// ─── Step 1: Personal Details ───────────────────────────────────────────────
const RESERVED_KEYWORDS = [
  "admin", "api", "support", "www", "mail", "ftp", "blog", "app",
  "help", "dashboard", "tribute", "memorial", "login", "register",
];

export const personalDetailsSchema = z.object({
  firstName: z.string().min(1, "First name is required").max(50),
  middleName: z.string().max(50).optional(),
  lastName: z.string().min(1, "Last name is required").max(50),
  gender: z.enum(["male", "female", "other"], { message: "Please select a gender" }),
  relationship: z.string().min(1, "Please select your relationship"),
  designation: z.string().optional(),
  designationOther: z.string().max(100).optional(),
  nickname: z.string().max(50).optional(),
  subdomain: z
    .string()
    .min(3, "Subdomain must be at least 3 characters")
    .max(63, "Subdomain must be 63 characters or less")
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Only lowercase letters, numbers, and hyphens allowed. Cannot start or end with a hyphen.")
    .refine((val) => !RESERVED_KEYWORDS.includes(val), {
      message: "This subdomain is reserved. Please choose another.",
    }),
});

export type PersonalDetailsFormData = z.infer<typeof personalDetailsSchema>;

// ─── Step 2: Life Dates ──────────────────────────────────────────────────────
export const lifeDatesSchema = z.object({
  birthDate: z.string().optional(),
  birthPlace: z.string().max(100).optional(),
  deathDate: z.string().optional(),
  deathPlace: z.string().max(100).optional(),
  isDateOfBirthUnknown: z.boolean().default(false),
  isDateOfDeathUnknown: z.boolean().default(false),
});

export type LifeDatesFormData = z.infer<typeof lifeDatesSchema>;



// ─── Step 4: Subscription (formerly 5) ───────────────────────────────────────
export const subscriptionSchema = z.object({
  plan: z.enum(["basic", "premium", "lifetime"], { message: "Please select a plan" }),
});

export type SubscriptionFormData = z.infer<typeof subscriptionSchema>;

// ─── Step 6: Privacy ─────────────────────────────────────────────────────────
export const privacySchema = z.object({
  privacy: z.enum(["public", "private"], { message: "Please select a privacy option" }),
});

export type PrivacyFormData = z.infer<typeof privacySchema>;

// ─── Step 7: Theme ───────────────────────────────────────────────────────────
export const themeSchema = z.object({
  themeId: z.string().min(1, "Please select a theme"),
  animated: z.boolean().default(true),
});

export type ThemeFormData = z.infer<typeof themeSchema>;

// ─── Step 8: Animation Settings ──────────────────────────────────────────────
export const animationSettingsSchema = z.object({
  animated: z.boolean().default(true),
  animationType: z.string().optional(),
});

export type AnimationSettingsFormData = z.infer<typeof animationSettingsSchema>;

// ─── Step 9: Cover Image ─────────────────────────────────────────────────────
export const coverImageSchema = z.object({
  coverImageUrl: z.string().url().optional().or(z.literal("")),
  coverImagePublicId: z.string().optional(),
});

export type CoverImageFormData = z.infer<typeof coverImageSchema>;
