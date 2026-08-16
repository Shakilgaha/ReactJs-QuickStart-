export const URL_KEYS = {
  AUTH: {
    SIGNIN: "/auth/login",
    CHANGE_PASSWORD: "/auth/change-password",
    FORGOT_PASSWORD: "/auth/forgot-password",
    VERIFY_OTP: "/auth/verify-otp",
    RESEND_OTP: "/auth/resend-otp",
    UPDATE_PASSWORD: "/auth/update-password",
  },
  USER: {
    PROFILE: "/user/profile",
    DROPDOWN: "/user/dropdown",
    LIST: "/user/list",
  },
  EXAMPLE: {
    BASE: "/examples",
    DETAILS: "/examples",
  },
  UPLOAD: {
    ALL_IMAGE: "/upload/images",
    ALL_PDF: "/upload/pdfs",
    ADD: "/upload",
  },
} as const;
