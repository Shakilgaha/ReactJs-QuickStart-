import React, { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../../Store/hooks";
import { setHeaderTitle } from "../../Store/Slices/ThemeSlice";
import { PersonRounded, EmailRounded, PhoneRounded, SecurityRounded, BadgeRounded } from "@mui/icons-material";

const Profile: React.FC = () => {
  const dispatch = useAppDispatch();
  const { user } = useAppSelector((state) => state.auth);

  useEffect(() => {
    dispatch(setHeaderTitle("User Profile"));
  }, [dispatch]);

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="card p-8 flex flex-col sm:flex-row items-center gap-6 border-l-4 border-l-[var(--color-primary-600)]">
        <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-[var(--color-primary-600)] to-[var(--color-secondary-500)] text-white text-4xl font-extrabold flex items-center justify-center shadow-lg">
          {user?.name?.[0]?.toUpperCase() || "A"}
        </div>
        <div className="text-center sm:text-left space-y-1">
          <h2 className="text-2xl font-extrabold text-[var(--text-main)]">{user?.name || "Admin User"}</h2>
          <p className="text-sm font-semibold text-[var(--color-primary-600)] capitalize">{user?.role || "Property Owner"}</p>
          <p className="text-xs text-[var(--text-muted)]">ID: {user?.id || "usr_101"}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="card space-y-4">
          <h3 className="text-lg font-bold text-[var(--text-main)] flex items-center gap-2">
            <PersonRounded className="text-[var(--color-primary-600)]" /> Personal Information
          </h3>
          <div className="space-y-3 text-sm">
            <div className="flex items-center justify-between py-2 border-b border-[var(--border-color)]">
              <span className="text-[var(--text-muted)] flex items-center gap-2"><EmailRounded fontSize="small" /> Email</span>
              <span className="font-semibold text-[var(--text-main)]">{user?.email || "owner@aipgmanager.com"}</span>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-[var(--border-color)]">
              <span className="text-[var(--text-muted)] flex items-center gap-2"><PhoneRounded fontSize="small" /> Phone</span>
              <span className="font-semibold text-[var(--text-main)]">{user?.phone || "+91 9876543210"}</span>
            </div>
            <div className="flex items-center justify-between py-2">
              <span className="text-[var(--text-muted)] flex items-center gap-2"><BadgeRounded fontSize="small" /> Role</span>
              <span className="badge badge-primary uppercase">{user?.role || "owner"}</span>
            </div>
          </div>
        </div>

        <div className="card space-y-4">
          <h3 className="text-lg font-bold text-[var(--text-main)] flex items-center gap-2">
            <SecurityRounded className="text-[var(--color-primary-600)]" /> Security Settings
          </h3>
          <p className="text-sm text-[var(--text-muted)]">
            Account security and password configuration overview.
          </p>
          <div className="pt-2 space-y-2">
            <button className="btn btn-outline w-full justify-start">
              Change Password
            </button>
            <button className="btn btn-outline w-full justify-start text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/30">
              Revoke Active Sessions
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
