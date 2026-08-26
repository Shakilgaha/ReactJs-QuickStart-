import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { NavItems } from "../../Data";
import { useAppSelector } from "../../Store/hooks";
import { ChevronRightRounded, ExpandMoreRounded, BarChartRounded } from "@mui/icons-material";

const Sidebar: React.FC = () => {
  const { sidebarOpen } = useAppSelector((state) => state.theme);
  const location = useLocation();
  const [openSubmenus, setOpenSubmenus] = useState<Record<string, boolean>>({
    Dashboard: true,
  });

  const isActive = (path?: string) => {
    if (!path || path === "#") return false;
    return location.pathname === path;
  };

  const toggleSubmenu = (name: string) => {
    setOpenSubmenus((prev) => ({
      ...prev,
      [name]: !prev[name],
    }));
  };

  return (
    <aside
      className={`fixed top-0 left-0 h-screen z-40 bg-[var(--bg-sidebar)] border-r border-[var(--border-color)] transition-all duration-300 flex flex-col ${
        sidebarOpen ? "w-64" : "w-20"
      }`}
    >
      {/* Brand Header */}
      <div className="h-16 flex items-center px-5 border-b border-[var(--border-color)]">
        <Link to="/" className="flex items-center gap-3 overflow-hidden">
          <div className="w-9 h-9 rounded-xl bg-[var(--color-primary)] text-white flex items-center justify-center font-bold text-lg shadow-sm shrink-0">
            <BarChartRounded className="text-white text-xl" />
          </div>
          {sidebarOpen && (
            <span className="font-bold text-xl text-[var(--text-main)] tracking-tight whitespace-nowrap">
              TailAdmin
            </span>
          )}
        </Link>
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 overflow-y-auto px-4 py-4 space-y-1 scrollbar-thin">
        {NavItems.map((item) => {
          if (item.isCategory) {
            return sidebarOpen ? (
              <div
                key={item.name}
                className="pt-4 pb-1.5 px-3 text-[11px] font-bold text-[var(--text-muted)] tracking-wider uppercase"
              >
                {item.name}
              </div>
            ) : (
              <div key={item.name} className="pt-3 pb-1 border-t border-[var(--border-color)] my-2" />
            );
          }

          const hasChildren = item.children && item.children.length > 0;
          const isSubOpen = openSubmenus[item.name];
          const active = isActive(item.path);

          return (
            <div key={item.name} className="space-y-1">
              {hasChildren ? (
                <button
                  onClick={() => toggleSubmenu(item.name)}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl font-medium text-sm transition-all ${
                    active || isSubOpen
                      ? "bg-[var(--color-primary-50)] text-[var(--color-primary-600)] dark:bg-[var(--color-primary-950)]/40 font-semibold"
                      : "text-[var(--text-muted)] hover:bg-[var(--color-neutral-100)] hover:text-[var(--text-main)]"
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className={`text-xl ${active || isSubOpen ? "text-[var(--color-primary-600)]" : "text-[var(--text-muted)]"}`}>
                      {item.icon}
                    </span>
                    {sidebarOpen && <span className="whitespace-nowrap truncate">{item.name}</span>}
                  </div>
                  {sidebarOpen && (
                    <span>
                      {isSubOpen ? <ExpandMoreRounded className="text-sm" /> : <ChevronRightRounded className="text-sm" />}
                    </span>
                  )}
                </button>
              ) : (
                <Link
                  to={item.path || "#"}
                  className={`flex items-center justify-between px-3 py-2.5 rounded-xl font-medium text-sm transition-all ${
                    active
                      ? "bg-[var(--color-primary-50)] text-[var(--color-primary-600)] dark:bg-[var(--color-primary-950)]/40 font-semibold"
                      : "text-[var(--text-muted)] hover:bg-[var(--color-neutral-100)] hover:text-[var(--text-main)]"
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className={`text-xl ${active ? "text-[var(--color-primary-600)]" : "text-[var(--text-muted)]"}`}>
                      {item.icon}
                    </span>
                    {sidebarOpen && <span className="whitespace-nowrap truncate">{item.name}</span>}
                  </div>
                </Link>
              )}

              {/* Submenu Children */}
              {hasChildren && isSubOpen && sidebarOpen && (
                <div className="pl-9 pr-2 space-y-1 py-1">
                  {item.children?.map((sub) => {
                    const subActive = isActive(sub.path);
                    return (
                      <Link
                        key={sub.name}
                        to={sub.path || "#"}
                        className={`flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium transition-colors ${
                          subActive
                            ? "bg-[var(--color-primary-50)] text-[var(--color-primary-600)] font-semibold"
                            : "text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--color-neutral-100)]"
                        }`}
                      >
                        <span className="truncate">{sub.name}</span>
                        <div className="flex items-center gap-1.5 shrink-0">
                          {sub.badge && (
                            <span className="px-1.5 py-0.5 text-[9px] font-bold tracking-wider rounded bg-[var(--color-primary-50)] text-[var(--color-primary-600)]">
                              {sub.badge}
                            </span>
                          )}
                          {sub.pro && (
                            <span className="px-1.5 py-0.5 text-[9px] font-bold tracking-wider rounded bg-indigo-100 text-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-400">
                              PRO
                            </span>
                          )}
                        </div>
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </nav>

      {/* Sidebar Footer Info */}
      {sidebarOpen && (
        <div className="p-4 border-t border-[var(--border-color)]">
          <div className="p-3 rounded-xl bg-[var(--color-neutral-50)] text-xs text-[var(--text-muted)] border border-[var(--border-color)]">
            <p className="font-semibold text-[var(--text-main)]">Owner Panel v1.0</p>
            <p className="mt-0.5 text-[11px]">Powered by AI PG Manager</p>
          </div>
        </div>
      )}
    </aside>
  );
};

export default Sidebar;
