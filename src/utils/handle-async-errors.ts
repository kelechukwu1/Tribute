import { ApiResponse } from "@/types/auth.types";
import { toastError } from "@/utils";

const handleAsyncErrors = async (error: unknown) => {
  const castedError = error as ApiResponse;
  console.log("Error", castedError);

  if (castedError.message === "Network Error") {
    toastError(castedError.message);
    return;
  }

  const errorMessage = castedError.response?.data?.message;

  // when error message is an array
  // display first error in the array
  if (Array.isArray(errorMessage)) {
    return toastError(errorMessage[0]);
  }

  // when error message is a string from response
  if (typeof errorMessage === "string") {
    return toastError(errorMessage);
  }

  // fallback to direct message (like our mock AuthError)
  if (castedError.message) {
    return toastError(castedError.message);
  }

  return toastError("An unexpected error occurred");
};

export default handleAsyncErrors;
