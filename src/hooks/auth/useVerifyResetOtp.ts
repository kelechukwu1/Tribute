import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { authService } from "@/services/auth/auth.service";
import { VerifyResetOtpRequest } from "@/interfaces/auth/auth.interface";
import { toast } from "sonner";

export const useVerifyResetOtp = () => {
  const router = useRouter();

  return useMutation({
    mutationFn: (data: VerifyResetOtpRequest) => authService.verifyResetOtp(data),
    onSuccess: (response) => {
      toast.success("Code verified!", {
        description: "You can now securely reset your password.",
      });
      // Redirect to reset password with the token
      router.push(`/reset-password?token=${response.resetToken}`);
    },
  });
};
