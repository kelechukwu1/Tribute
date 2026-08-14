// ─── Step Data Interfaces ──────────────────────────────────────────────────

export interface PersonalDetailsData {
  firstName: string;
  middleName?: string;
  lastName: string;
  gender: "male" | "female" | "other";
  relationship: string;
  designation?: string;
  designationOther?: string;
  nickname?: string;
  subdomain: string;
}

export interface LifeDatesData {
  birthDate?: string;
  birthPlace?: string;
  deathDate?: string;
  deathPlace?: string;
  isDateOfBirthUnknown: boolean;
  isDateOfDeathUnknown: boolean;
}





export type SubscriptionPlan = "basic" | "premium" | "lifetime";

export interface SubscriptionData {
  plan: SubscriptionPlan;
}

export type PrivacyOption = "public" | "private";

export interface PrivacyData {
  privacy: PrivacyOption;
}

export interface ThemeData {
  themeId: string;
  animated: boolean;
}

export interface AnimationSettingsData {
  animated: boolean;
  animationType?: string;
}

export interface CoverImageData {
  coverImageUrl?: string;
  coverImagePublicId?: string;
}

// ─── Full Wizard State ──────────────────────────────────────────────────────

export interface WizardFormData {
  personalDetails: PersonalDetailsData;
  lifeDates: LifeDatesData;


  subscription: SubscriptionData;
  privacy: PrivacyData;
  theme: ThemeData;
  animationSettings: AnimationSettingsData;
  coverImage: CoverImageData;
}

export type WizardStep =
  | "personal-details"
  | "life-dates"


  | "subscription"
  | "privacy"
  | "theme"
  | "completion";

export const WIZARD_STEPS: WizardStep[] = [
  "personal-details",
  "life-dates",


  "subscription",
  "privacy",
  "theme",
  "completion",
];

export const WIZARD_STEP_LABELS: Record<WizardStep, string> = {
  "personal-details": "Personal Details",
  "life-dates": "Birth & Death",


  "subscription": "Choose Plan",
  "privacy": "Privacy",
  "theme": "Theme",
  "completion": "Complete",
};
