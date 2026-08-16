export const KEYS = {
  AUTH: {
    SIGNIN: "auth-signin",
    CHANGE_PASSWORD: "change-password",
    FORGOT_PASSWORD: "forgot-password",
    VERIFY_OTP: "verify-otp",
    RESEND_OTP: "resend-otp",
    UPDATE_PASSWORD: "update-password",
  },
  USER: {
    PROFILE: "user-profile",
    DROPDOWN: "user-dropdown",
    LIST: "user-list",
  },
  EXAMPLE: {
    ALL: "example-all",
    DETAILS: "example-details",
  },
  UPLOAD: {
    ALL_IMAGE: "upload-all-image",
    ALL_PDF: "upload-all-pdf",
    ADD: "upload-add",
  },
} as const;
