import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { authService } from "@/services/auth/auth.service";
import { useAuthStore } from "@/stores/auth/auth.store";
import { RegisterRequest } from "@/interfaces/auth/auth.interface";
import { toast } from "sonner";

export const useRegister = () => {
  const router = useRouter();
  const { setAuth } = useAuthStore();

  return useMutation({
    mutationFn: (data: RegisterRequest) => authService.register(data),
    onSuccess: (response) => {
      setAuth(response.user, response.tokens);
      toast.success("Account created!", {
        description: "Please check your email to verify your account.",
      });
      router.push("/verify-otp?type=email");
    },
  });
};
