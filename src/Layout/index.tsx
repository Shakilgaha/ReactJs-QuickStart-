import React from "react";
import { Outlet } from "react-router-dom";
import { useAppSelector } from "../Store/hooks";
import Header from "./Header";
import Sidebar from "./Sidebar";
import { GlobalSnackbar } from "../Attribute/Notification/GlobalSnackbar";

const Layout: React.FC = () => {
  const { sidebarOpen } = useAppSelector((state) => state.theme);

  return (
    <div className="min-h-screen bg-[var(--bg-app)] text-[var(--text-main)] transition-colors duration-300">
      <GlobalSnackbar />
      <Sidebar />
      <Header />

      <main
        className={`pt-20 px-6 pb-12 transition-all duration-300 min-h-screen ${
          sidebarOpen ? "ml-64" : "ml-20"
        }`}
      >
        <div className="max-w-7xl mx-auto">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default Layout;
