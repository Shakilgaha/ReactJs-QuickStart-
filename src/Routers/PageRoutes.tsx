import React from "react";
import { Navigate } from "react-router-dom";
import { PAGE_TITLE, ROUTES } from "../Constants";
import { Dashboard, SignIn, Profile, CrudDemo, NotFound } from "../Pages";

export interface RouteConfig {
  path: string;
  name?: string;
  element: React.ReactNode;
}

export const PageRoutes: RouteConfig[] = [
  { path: ROUTES.HOME, element: <Navigate to={ROUTES.DASHBOARD} replace /> },
  { path: ROUTES.DASHBOARD, name: PAGE_TITLE.DASHBOARD, element: <Dashboard /> },
  { path: ROUTES.PROFILE, name: PAGE_TITLE.PROFILE, element: <Profile /> },
  { path: ROUTES.EXAMPLES, name: PAGE_TITLE.EXAMPLES, element: <CrudDemo /> },
  { path: "*", element: <NotFound /> },
];

export const AuthRoutes: RouteConfig[] = [
  { path: ROUTES.AUTH.SIGNIN, name: PAGE_TITLE.AUTH.SIGNIN, element: <SignIn /> },
];
