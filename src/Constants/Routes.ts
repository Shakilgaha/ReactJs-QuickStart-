export const ROUTES = {
  HOME: "/",
  DASHBOARD: "/dashboard",
  PROFILE: "/profile",
  EXAMPLES: "/examples",
  ACCESS_DENIED: "/access-denied",
  AUTH: {
    SIGNIN: "/auth/signin",
    VERIFY_OTP: "/auth/verify-otp",
    FORGOT_PASSWORD: "/auth/forgot-password",
    RESET_PASSWORD: "/auth/reset-password",
  },
} as const;

export const PAGE_TITLE = {
  HOME: "Home",
  DASHBOARD: "Dashboard",
  PROFILE: "User Profile",
  EXAMPLES: "CRUD & Component Examples",
  AUTH: {
    SIGNIN: "Sign In",
    VERIFY_OTP: "Verify OTP",
    FORGOT_PASSWORD: "Forgot Password",
    RESET_PASSWORD: "Reset Password",
  },
} as const;
