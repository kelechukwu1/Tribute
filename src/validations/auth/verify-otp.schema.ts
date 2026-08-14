import { z } from "zod";

export const otpSchema = z.object({
  otp: z.string().length(5, "Please enter the full 5-digit code"),
});

export type OtpFormData = z.infer<typeof otpSchema>;
