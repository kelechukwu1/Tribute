"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { useVerifyEmail } from "@/hooks/auth/useVerifyEmail";
import { useVerifyResetOtp } from "@/hooks/auth/useVerifyResetOtp";
import { OtpVerificationFormProps } from "@/interfaces/auth/components.interface";
import { otpSchema, OtpFormData } from "@/validations/auth/verify-otp.schema";

export const OtpVerificationForm = ({ type }: OtpVerificationFormProps) => {
  const { mutate: verifyEmail, isPending: isEmailPending } = useVerifyEmail();
  const { mutate: verifyReset, isPending: isResetPending } = useVerifyResetOtp();

  const isPending = type === "email" ? isEmailPending : isResetPending;

  const {
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isValid },
  } = useForm<OtpFormData>({
    resolver: zodResolver(otpSchema),
    mode: "onChange",
    defaultValues: { otp: "" },
  });

  const otpValue = watch("otp");

  const onSubmit = (data: OtpFormData) => {
    if (type === "email") {
      verifyEmail({ otp: data.otp });
    } else {
      verifyReset({ otp: data.otp });
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 flex flex-col items-center w-full">
      <div className="space-y-2">
        <InputOTP
          maxLength={5}
          value={otpValue}
          onChange={(value) => setValue("otp", value, { shouldValidate: true })}
          disabled={isPending}
        >
          <InputOTPGroup>
            <InputOTPSlot index={0} />
            <InputOTPSlot index={1} />
            <InputOTPSlot index={2} />
            <InputOTPSlot index={3} />
            <InputOTPSlot index={4} />
          </InputOTPGroup>
        </InputOTP>
        {errors.otp && (
          <p className="text-xs text-destructive text-center">{errors.otp.message}</p>
        )}
      </div>

      <Button
        type="submit"
        className="w-full"
        size="lg"
        isLoading={isPending}
        disabled={!isValid || isPending}
      >
        Verify
      </Button>
    </form>
  );
};
