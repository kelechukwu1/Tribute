"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PasswordStrengthIndicator } from "./password-strength-indicator";
import { useSearchParams } from "next/navigation";
import { resetPasswordSchema, ResetPasswordFormData } from "@/validations/auth/reset-password.schema";
import { useResetPassword } from "@/hooks/auth/useResetPassword";

export const ResetPasswordForm = () => {
  const searchParams = useSearchParams();
  const resetToken = searchParams.get("token") || "";

  const { mutate: resetPassword, isPending } = useResetPassword();

  const {
    register: formRegister,
    handleSubmit,
    watch,
    formState: { errors, isValid },
  } = useForm<ResetPasswordFormData>({
    resolver: zodResolver(resetPasswordSchema),
    mode: "onChange",
  });

  const passwordValue = watch("password", "");

  const onSubmit = (data: ResetPasswordFormData) => {
    resetPassword({
      resetToken,
      password: data.password,
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6" noValidate>
      {/* New Password */}
      <div className="space-y-2">
        <Label htmlFor="reset-password">New Password</Label>
        <Input
          id="reset-password"
          isPassword
          placeholder="Create a strong password"
          autoComplete="new-password"
          aria-invalid={!!errors.password}
          {...formRegister("password")}
        />
        {errors.password && (
          <p className="text-xs text-destructive">{errors.password.message}</p>
        )}
        <PasswordStrengthIndicator password={passwordValue} />
      </div>

      {/* Confirm Password */}
      <div className="space-y-2">
        <Label htmlFor="reset-confirm-password">Confirm Password</Label>
        <Input
          id="reset-confirm-password"
          isPassword
          placeholder="Repeat your password"
          autoComplete="new-password"
          aria-invalid={!!errors.confirmPassword}
          {...formRegister("confirmPassword")}
        />
        {errors.confirmPassword && (
          <p className="text-xs text-destructive">{errors.confirmPassword.message}</p>
        )}
      </div>

      {/* Submit */}
      <Button
        type="submit"
        className="w-full"
        size="lg"
        isLoading={isPending}
        disabled={!isValid}
      >
        Reset Password
      </Button>
    </form>
  );
};
