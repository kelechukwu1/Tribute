export interface OtpVerificationFormProps {
  type: "email" | "reset";
}

export interface PasswordStrengthIndicatorProps {
  password?: string;
}

export interface PasswordRule {
  label: string;
  test: (pass: string) => boolean;
}

export interface AuthBrandPanelProps {
  quote: string;
  attribution: string;
}
