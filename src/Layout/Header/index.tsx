import React from "react";
import { useAppDispatch, useAppSelector } from "../../Store/hooks";
import { toggleTheme, toggleSidebar } from "../../Store/Slices/ThemeSlice";
import { setSignOut } from "../../Store/Slices/AuthSlice";
import {
  MenuRounded,
  SearchRounded,
  NotificationsNoneRounded,
  DarkModeOutlined,
  LightModeOutlined,
  KeyboardArrowDownRounded,
  LogoutRounded,
} from "@mui/icons-material";
import { Link } from "react-router-dom";
import { ROUTES } from "../../Constants";

const Header: React.FC = () => {
  const { sidebarOpen, theme } = useAppSelector((state) => state.theme);
  const { user, isAuthenticated } = useAppSelector((state) => state.auth);
  const dispatch = useAppDispatch();

  return (
    <header
      className={`fixed top-0 right-0 z-30 h-16 bg-[var(--bg-header)] border-b border-[var(--border-color)] transition-all duration-300 flex items-center justify-between px-6 ${
        sidebarOpen ? "left-64" : "left-20"
      }`}
    >
      {/* Left section: Toggle & Search */}
      <div className="flex items-center gap-4 flex-1 max-w-lg">
        <button
          onClick={() => dispatch(toggleSidebar())}
          className="p-2 rounded-xl text-[var(--text-muted)] hover:bg-[var(--color-neutral-100)] hover:text-[var(--text-main)] transition-colors"
          aria-label="Toggle Sidebar"
        >
          <MenuRounded />
        </button>

        {/* Global Search Bar */}
        <div className="relative w-full max-w-sm hidden sm:block">
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[var(--text-muted)]">
            <SearchRounded className="text-lg" />
          </div>
          <input
            type="text"
            placeholder="Search or type command..."
            className="w-full pl-10 pr-12 py-2 text-xs rounded-xl bg-[var(--color-neutral-50)] border border-[var(--border-color)] text-[var(--text-main)] placeholder-[var(--text-muted)] focus:outline-none focus:border-[var(--color-primary)] transition-colors"
          />
          <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
            <span className="px-1.5 py-0.5 text-[10px] font-semibold text-[var(--text-muted)] bg-[var(--color-neutral-200)]/60 rounded border border-[var(--border-color)]">
              ⌘K
            </span>
          </div>
        </div>
      </div>

      {/* Right section: Actions & User Menu */}
      <div className="flex items-center gap-3">
        {/* Theme Toggle Button */}
        <button
          onClick={() => dispatch(toggleTheme())}
          className="w-9 h-9 rounded-full border border-[var(--border-color)] bg-[var(--bg-card)] hover:bg-[var(--color-neutral-100)] text-[var(--text-main)] transition-colors flex items-center justify-center"
          title={`Switch to ${theme === "light" ? "Dark" : "Light"} Mode`}
        >
          {theme === "light" ? (
            <DarkModeOutlined className="text-sm text-[var(--text-muted)]" />
          ) : (
            <LightModeOutlined className="text-sm text-amber-400" />
          )}
        </button>

        {/* Notifications Icon */}
        <button
          className="w-9 h-9 rounded-full border border-[var(--border-color)] bg-[var(--bg-card)] hover:bg-[var(--color-neutral-100)] text-[var(--text-muted)] transition-colors flex items-center justify-center relative"
          title="Notifications"
        >
          <NotificationsNoneRounded className="text-base" />
          <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-rose-500 ring-2 ring-white" />
        </button>

        {/* User Info & Actions */}
        {isAuthenticated ? (
          <div className="flex items-center gap-2 pl-2">
            <Link
              to={ROUTES.PROFILE}
              className="flex items-center gap-2.5 p-1 rounded-xl hover:bg-[var(--color-neutral-100)] transition-colors group"
            >
              <div className="w-8 h-8 rounded-full bg-[var(--color-primary)] text-white flex items-center justify-center font-bold text-xs shadow-sm">
                {user?.name?.[0]?.toUpperCase() || "M"}
              </div>
              <span className="hidden md:inline-block text-xs font-semibold text-[var(--text-main)]">
                {user?.name || "Musharof"}
              </span>
              <KeyboardArrowDownRounded className="text-sm text-[var(--text-muted)] group-hover:text-[var(--text-main)] transition-colors" />
            </Link>
            <button
              onClick={() => dispatch(setSignOut())}
              className="p-1.5 rounded-lg text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-colors ml-1"
              title="Sign Out"
            >
              <LogoutRounded className="text-base" />
            </button>
          </div>
        ) : (
          <Link to={ROUTES.AUTH.SIGNIN} className="btn btn-primary text-xs py-1.5 px-3">
            Sign In
          </Link>
        )}
      </div>
    </header>
  );
};

export default Header;
