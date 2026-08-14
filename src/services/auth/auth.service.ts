import { AuthError, AuthResponse, LoginRequest, RegisterRequest, VerifyEmailRequest, ForgotPasswordRequest, ResetPasswordRequest, VerifyResetOtpRequest } from "@/interfaces/auth/auth.interface";

// Simulated known duplicate emails for testing
const DUPLICATE_EMAILS = new Set(["test@example.com", "demo@tribute.com"]);

// Track login attempts for brute-force simulation
const loginAttempts = new Map<string, { count: number; lockedUntil?: number }>();

const MAX_LOGIN_ATTEMPTS = 5;
const LOCKOUT_DURATION_MS = 15 * 60 * 1000; // 15 minutes

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const generateMockTokens = () => ({
  accessToken: `mock_access_${Math.random().toString(36).slice(2)}`,
  refreshToken: `mock_refresh_${Math.random().toString(36).slice(2)}`,
  expiresAt: Date.now() + 15 * 60 * 1000, // 15 minutes
});

export const authService = {
  async register(data: RegisterRequest): Promise<AuthResponse> {
    await delay(1200); // Simulate network latency

    if (DUPLICATE_EMAILS.has(data.email.toLowerCase())) {
      const error: AuthError = {
        code: "DUPLICATE_EMAIL",
        message: "An account with this email already exists. Please log in instead.",
        statusCode: 409,
      };
      throw error;
    }

    // Add to known duplicates so repeated submission also fails within the session
    DUPLICATE_EMAILS.add(data.email.toLowerCase());

    const mockUser = {
      id: `user_${Math.random().toString(36).slice(2)}`,
      name: data.name,
      email: data.email.toLowerCase(),
      emailVerified: false,
      createdAt: new Date().toISOString(),
    };

    return {
      user: mockUser,
      tokens: generateMockTokens(),
    };
  },

  async login(data: LoginRequest): Promise<AuthResponse> {
    const key = data.email.toLowerCase();
    const record = loginAttempts.get(key);

    // Check if the user is rate-limited
    if (record?.lockedUntil && Date.now() < record.lockedUntil) {
      const minutesLeft = Math.ceil((record.lockedUntil - Date.now()) / 60000);
      const error: AuthError = {
        code: "RATE_LIMITED",
        message: `Too many failed attempts. Please try again in ${minutesLeft} minute${minutesLeft === 1 ? "" : "s"}.`,
        statusCode: 429,
      };
      throw error;
    }

    await delay(1000); // Simulate network latency

    // Mock: Simulate bad credentials (any password other than "Password1!" fails for demo purposes)
    const isValidPassword = data.password.length >= 8;

    if (!isValidPassword) {
      const attempts = (record?.count ?? 0) + 1;
      const isLocked = attempts >= MAX_LOGIN_ATTEMPTS;

      loginAttempts.set(key, {
        count: attempts,
        lockedUntil: isLocked ? Date.now() + LOCKOUT_DURATION_MS : undefined,
      });

      const error: AuthError = {
        code: "INVALID_CREDENTIALS",
        message: isLocked
          ? `Account temporarily locked due to too many failed attempts. Try again in 15 minutes.`
          : `Invalid email or password. ${MAX_LOGIN_ATTEMPTS - attempts} attempt${MAX_LOGIN_ATTEMPTS - attempts === 1 ? "" : "s"} remaining.`,
        statusCode: 401,
      };
      throw error;
    }

    // Clear attempts on success
    loginAttempts.delete(key);

    const mockUser = {
      id: `user_${Math.random().toString(36).slice(2)}`,
      name: "Demo User",
      email: key,
      emailVerified: true,
      createdAt: new Date().toISOString(),
    };

    return {
      user: mockUser,
      tokens: generateMockTokens(),
    };
  },

  async refreshTokens(refreshToken: string): Promise<{ accessToken: string; expiresAt: number }> {
    await delay(500);

    if (!refreshToken || !refreshToken.startsWith("mock_refresh_")) {
      const error: AuthError = {
        code: "INVALID_CREDENTIALS",
        message: "Session expired. Please log in again.",
        statusCode: 401,
      };
      throw error;
    }

    return {
      accessToken: `mock_access_${Math.random().toString(36).slice(2)}`,
      expiresAt: Date.now() + 15 * 60 * 1000,
    };
  },

  async verifyEmail(data: VerifyEmailRequest): Promise<AuthResponse> {
    await delay(1000);
    
    // Accept any OTP except '00000' as a demo
    if (data.otp === "00000") {
      const error: AuthError = {
        code: "INVALID_OTP",
        message: "Invalid or expired verification code.",
        statusCode: 400,
      };
      throw error;
    }

    const mockUser = {
      id: `user_${Math.random().toString(36).slice(2)}`,
      name: "Demo User",
      email: "verified@example.com",
      emailVerified: true,
      createdAt: new Date().toISOString(),
    };

    return {
      user: mockUser,
      tokens: generateMockTokens(),
    };
  },

  async forgotPassword(data: ForgotPasswordRequest): Promise<void> {
    await delay(1000);
    // Pretend to send an email. No error thrown here.
  },

  async verifyResetOtp(data: VerifyResetOtpRequest): Promise<{ resetToken: string }> {
    await delay(1000);
    
    if (data.otp === "00000") {
      const error: AuthError = {
        code: "INVALID_OTP",
        message: "Invalid or expired reset code.",
        statusCode: 400,
      };
      throw error;
    }

    return {
      resetToken: `reset_token_${Math.random().toString(36).slice(2)}`,
    };
  },

  async resetPassword(data: ResetPasswordRequest): Promise<AuthResponse> {
    await delay(1000);
    
    if (!data.resetToken || data.resetToken === "invalid") {
      const error: AuthError = {
        code: "INVALID_CREDENTIALS",
        message: "Invalid or expired reset token.",
        statusCode: 400,
      };
      throw error;
    }

    const mockUser = {
      id: `user_${Math.random().toString(36).slice(2)}`,
      name: "Demo User",
      email: "reset@example.com",
      emailVerified: true,
      createdAt: new Date().toISOString(),
    };

    return {
      user: mockUser,
      tokens: generateMockTokens(),
    };
  },
};
