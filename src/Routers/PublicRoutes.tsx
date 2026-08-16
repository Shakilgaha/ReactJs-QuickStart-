import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import { useAppSelector } from "../Store/hooks";
import { ROUTES } from "../Constants";

const PublicRoutes: React.FC = () => {
  const { isAuthenticated } = useAppSelector((state) => state.auth);

  if (isAuthenticated) {
    return <Navigate to={ROUTES.DASHBOARD} replace />;
  }

  return <Outlet />;
};

export default PublicRoutes;
