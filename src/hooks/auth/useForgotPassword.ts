import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { authService } from "@/services/auth/auth.service";
import { ForgotPasswordRequest } from "@/interfaces/auth/auth.interface";
import { toast } from "sonner";

export const useForgotPassword = () => {
  const router = useRouter();

  return useMutation({
    mutationFn: (data: ForgotPasswordRequest) =>
      authService.forgotPassword(data),
    onSuccess: () => {
      toast.success("Reset code sent!", {
        description: "Check your email for the 6-digit code.",
      });
      router.push("/verify-otp?type=reset");
    },
  });
};
