import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import { useAppSelector } from "../Store/hooks";
import { ROUTES } from "../Constants";

const PrivateRoutes: React.FC = () => {
  const { isAuthenticated } = useAppSelector((state) => state.auth);

  if (!isAuthenticated) {
    return <Navigate to={ROUTES.AUTH.SIGNIN} replace />;
  }

  return <Outlet />;
};

export default PrivateRoutes;
