import React from "react";
import { useAppDispatch, useAppSelector } from "../../Store/hooks";
import { toggleTheme, toggleSidebar } from "../../Store/Slices/ThemeSlice";
import { setSignOut } from "../../Store/Slices/AuthSlice";
import { LightModeRounded, DarkModeRounded, MenuRounded, LogoutRounded, PersonRounded } from "@mui/icons-material";
import { Link } from "react-router-dom";
import { ROUTES } from "../../Constants";

const Header: React.FC = () => {
  const { sidebarOpen, theme, headerTitle } = useAppSelector((state) => state.theme);
  const { user, isAuthenticated } = useAppSelector((state) => state.auth);
  const dispatch = useAppDispatch();

  return (
    <header
      className={`fixed top-0 right-0 z-30 h-16 bg-[var(--bg-header)] border-b border-[var(--border-color)] transition-all duration-300 flex items-center justify-between px-6 ${
        sidebarOpen ? "left-64" : "left-20"
      }`}
    >
      {/* Left section: Toggle & Title */}
      <div className="flex items-center gap-4">
        <button
          onClick={() => dispatch(toggleSidebar())}
          className="p-2 rounded-xl hover:bg-[var(--color-neutral-100)] text-[var(--text-main)] transition-colors"
          aria-label="Toggle Sidebar"
        >
          <MenuRounded />
        </button>
        <h1 className="text-xl font-bold text-[var(--text-main)] tracking-tight">
          {headerTitle || "Dashboard"}
        </h1>
      </div>

      {/* Right section: Actions & User Menu */}
      <div className="flex items-center gap-3">
        {/* Theme Toggle Button */}
        <button
          onClick={() => dispatch(toggleTheme())}
          className="p-2.5 rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] hover:bg-[var(--color-neutral-100)] text-[var(--text-main)] transition-colors shadow-xs"
          title={`Switch to ${theme === "light" ? "Dark" : "Light"} Mode`}
        >
          {theme === "light" ? <DarkModeRounded className="text-amber-500" /> : <LightModeRounded className="text-amber-400" />}
        </button>

        {/* User Info & Actions */}
        {isAuthenticated ? (
          <div className="flex items-center gap-3 pl-3 border-l border-[var(--border-color)]">
            <Link
              to={ROUTES.PROFILE}
              className="flex items-center gap-3 p-1.5 rounded-xl hover:bg-[var(--color-neutral-100)] transition-colors group"
            >
              <div className="w-9 h-9 rounded-full bg-[var(--color-primary-100)] text-[var(--color-primary-600)] flex items-center justify-center font-bold text-sm">
                {user?.name?.[0]?.toUpperCase() || <PersonRounded />}
              </div>
              <div className="hidden sm:block text-left">
                <p className="text-xs font-semibold text-[var(--text-main)] leading-tight group-hover:text-[var(--color-primary-600)] transition-colors">
                  {user?.name || "Admin User"}
                </p>
                <p className="text-[10px] text-[var(--text-muted)] capitalize">{user?.role || "Owner"}</p>
              </div>
            </Link>
            <button
              onClick={() => dispatch(setSignOut())}
              className="p-2.5 rounded-xl text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-colors"
              title="Sign Out"
            >
              <LogoutRounded />
            </button>
          </div>
        ) : (
          <Link
            to={ROUTES.AUTH.SIGNIN}
            className="btn btn-primary"
          >
            Sign In
          </Link>
        )}
      </div>
    </header>
  );
};

export default Header;
