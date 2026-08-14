import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { authService } from "@/services/auth/auth.service";
import { useAuthStore } from "@/stores/auth/auth.store";
import { ResetPasswordRequest } from "@/interfaces/auth/auth.interface";
import { toast } from "sonner";

export const useResetPassword = () => {
  const router = useRouter();
  const { setAuth } = useAuthStore();

  return useMutation({
    mutationFn: (data: ResetPasswordRequest) => authService.resetPassword(data),
    onSuccess: (response) => {
      // Typically resetting password automatically logs user in
      setAuth(response.user, response.tokens);
      toast.success("Password updated!", {
        description: "Your password has been reset successfully.",
      });
      router.push("/");
    },
  });
};
