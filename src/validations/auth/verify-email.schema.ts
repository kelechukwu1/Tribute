import { z } from "zod";

export const verifyEmailSchema = z.object({
  otp: z.string().length(5, "Please enter the full 6-digit code"),
});

export type VerifyEmailFormData = z.infer<typeof verifyEmailSchema>;
