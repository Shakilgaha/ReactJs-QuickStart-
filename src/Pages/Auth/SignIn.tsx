import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppDispatch } from "../../Store/hooks";
import { setSignin } from "../../Store/Slices/AuthSlice";
import { ROUTES } from "../../Constants";
import { CommonTextField } from "../../Attribute/FormFields/CommonTextField";
import { CommonButton } from "../../Attribute/FormFields/CommonButton";
import { ShowNotification } from "../../Attribute/Notification/ToastNotification";
import { LockRounded, EmailRounded } from "@mui/icons-material";

const SignIn: React.FC = () => {
  const [email, setEmail] = useState("owner@aipgmanager.com");
  const [password, setPassword] = useState("password123");
  const [loading, setLoading] = useState(false);

  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      ShowNotification("Please enter both email and password.", "warning");
      return;
    }

    setLoading(true);

    setTimeout(() => {
      const mockToken = "mock_jwt_token_owner_panel_" + Date.now();
      const mockUser = {
        id: "usr_101",
        name: "Shakil Ahmed",
        email,
        role: "owner" as const,
        phone: "+91 9876543210",
      };

      dispatch(setSignin({ token: mockToken, user: mockUser }));
      ShowNotification("Signed in successfully!", "success");
      setLoading(false);
      navigate(ROUTES.DASHBOARD);
    }, 600);
  };

  return (
    <div className="min-h-screen bg-[var(--bg-app)] flex items-center justify-center p-4">
      <div className="card w-full max-w-md p-8 space-y-6 shadow-xl border border-[var(--border-color)]">
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[var(--color-primary-600)] to-[var(--color-secondary-500)] mx-auto flex items-center justify-center text-white font-extrabold text-2xl shadow-md">
            AI
          </div>
          <h2 className="text-2xl font-extrabold text-[var(--text-main)] tracking-tight">
            Sign in to Owner Panel
          </h2>
          <p className="text-sm text-[var(--text-muted)]">
            Manage your properties, tenants, and inventory
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <CommonTextField
            label="Email Address"
            type="email"
            value={email}
            onChange={(val) => setEmail(val)}
            placeholder="owner@domain.com"
            required
            startIcon={<EmailRounded className="text-gray-400" />}
          />

          <CommonTextField
            label="Password"
            type="password"
            value={password}
            onChange={(val) => setPassword(val)}
            placeholder="••••••••"
            showPasswordToggle
            required
            startIcon={<LockRounded className="text-gray-400" />}
          />

          <div className="pt-2">
            <CommonButton
              type="submit"
              disabled={loading}
              loading={loading}
              variant="contained"
              fullWidth
              sx={{
                backgroundColor: "var(--color-primary-600)",
                "&:hover": { backgroundColor: "var(--color-primary-700)" },
              }}
            >
              Sign In
            </CommonButton>
          </div>
        </form>

        <div className="text-center text-xs text-[var(--text-muted)] pt-2 border-t border-[var(--border-color)]">
          Demo Mode: Click <strong>Sign In</strong> with prefilled credentials to test authentication flow.
        </div>
      </div>
    </div>
  );
};

export default SignIn;
