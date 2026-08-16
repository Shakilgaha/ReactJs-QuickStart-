import React from "react";
import { Link } from "react-router-dom";
import { ROUTES } from "../../Constants";
import { HomeRounded } from "@mui/icons-material";

const NotFound: React.FC = () => {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center space-y-4">
      <h1 className="text-6xl font-black text-[var(--color-primary-600)]">404</h1>
      <h2 className="text-2xl font-bold text-[var(--text-main)]">Page Not Found</h2>
      <p className="text-sm text-[var(--text-muted)] max-w-md">
        The page you are looking for does not exist or has been moved.
      </p>
      <Link to={ROUTES.DASHBOARD} className="btn btn-primary gap-2 mt-4 shadow-md">
        <HomeRounded /> Back to Dashboard
      </Link>
    </div>
  );
};

export default NotFound;
