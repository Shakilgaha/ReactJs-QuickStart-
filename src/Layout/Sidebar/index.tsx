import React from "react";
import { Link, useLocation } from "react-router-dom";
import { NavItems } from "../../Data";
import { useAppDispatch, useAppSelector } from "../../Store/hooks";
import { toggleSidebar } from "../../Store/Slices/ThemeSlice";
import { MenuRounded, ChevronLeftRounded } from "@mui/icons-material";

const Sidebar: React.FC = () => {
  const { sidebarOpen } = useAppSelector((state) => state.theme);
  const dispatch = useAppDispatch();
  const location = useLocation();

  const isActive = (path?: string) => {
    if (!path) return false;
    return location.pathname === path || location.pathname.startsWith(path + "/");
  };

  return (
    <aside
      className={`fixed top-0 left-0 h-screen z-40 bg-[var(--bg-sidebar)] border-r border-[var(--border-color)] transition-all duration-300 flex flex-col ${
        sidebarOpen ? "w-64" : "w-20"
      }`}
    >
      {/* Brand Header */}
      <div className="h-16 flex items-center justify-between px-4 border-b border-[var(--border-color)]">
        <Link to="/" className="flex items-center gap-3 overflow-hidden">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[var(--color-primary-600)] to-[var(--color-secondary-500)] flex items-center justify-center text-white font-bold text-xl shadow-md">
            AI
          </div>
          {sidebarOpen && (
            <span className="font-extrabold text-lg text-[var(--text-main)] tracking-tight whitespace-nowrap">
              PG Manager
            </span>
          )}
        </Link>
        <button
          onClick={() => dispatch(toggleSidebar())}
          className="p-1.5 rounded-lg hover:bg-[var(--color-neutral-100)] text-[var(--text-muted)] transition-colors"
          title="Toggle Sidebar"
        >
          {sidebarOpen ? <ChevronLeftRounded /> : <MenuRounded />}
        </button>
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 overflow-y-auto p-3 space-y-1">
        {NavItems.map((item) => {
          const active = isActive(item.path);
          return (
            <Link
              key={item.name}
              to={item.path || "#"}
              className={`flex items-center gap-3.5 px-3.5 py-3 rounded-xl font-medium text-sm transition-all ${
                active
                  ? "bg-[var(--color-primary-50)] text-[var(--color-primary-600)] dark:bg-[var(--color-primary-950)] dark:text-[var(--color-primary-400)] font-semibold shadow-xs"
                  : "text-[var(--text-muted)] hover:bg-[var(--color-neutral-100)] hover:text-[var(--text-main)]"
              }`}
            >
              <span className={`text-xl ${active ? "text-[var(--color-primary-600)]" : "text-[var(--text-muted)]"}`}>
                {item.icon}
              </span>
              {sidebarOpen && <span className="whitespace-nowrap">{item.name}</span>}
            </Link>
          );
        })}
      </nav>

      {/* Sidebar Footer Info */}
      {sidebarOpen && (
        <div className="p-4 border-t border-[var(--border-color)]">
          <div className="p-3 rounded-xl bg-[var(--color-neutral-50)] text-xs text-[var(--text-muted)]">
            <p className="font-semibold text-[var(--text-main)]">Owner Panel v1.0</p>
            <p className="mt-0.5">Powered by AI PG Manager</p>
          </div>
        </div>
      )}
    </aside>
  );
};

export default Sidebar;
