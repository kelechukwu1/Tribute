import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { authService } from "@/services/auth/auth.service";
import { useAuthStore } from "@/stores/auth/auth.store";
import { VerifyEmailRequest } from "@/interfaces/auth/auth.interface";
import { toast } from "sonner";

export const useVerifyEmail = () => {
  const router = useRouter();
  const { setAuth } = useAuthStore();

  return useMutation({
    mutationFn: (data: VerifyEmailRequest) => authService.verifyEmail(data),
    onSuccess: (response) => {
      setAuth(response.user, response.tokens);
      toast.success("Email verified!", {
        description: "Your account is now fully active.",
      });
      router.push("/");
    },
  });
};
