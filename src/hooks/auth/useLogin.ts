import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { authService } from "@/services/auth/auth.service";
import { useAuthStore } from "@/stores/auth/auth.store";
import { LoginRequest } from "@/interfaces/auth/auth.interface";
import { toast } from "sonner";

export const useLogin = () => {
  const router = useRouter();
  const { setAuth } = useAuthStore();

  return useMutation({
    mutationFn: (data: LoginRequest) => authService.login(data),
    onSuccess: (response) => {
      setAuth(response.user, response.tokens);
      toast.success("Welcome back!", {
        description: "You have successfully logged in.",
      });
      router.push("/create");
    },
  });
};
