import { createBrowserRouter } from "react-router-dom";
import Layout from "../Layout";
import { AuthRoutes, PageRoutes } from "./PageRoutes";
import PrivateRoutes from "./PrivateRoutes";
import PublicRoutes from "./PublicRoutes";
import { NotFound } from "../Pages";

export const Router = createBrowserRouter([
  {
    element: <PrivateRoutes />,
    children: [
      {
        element: <Layout />,
        children: PageRoutes,
      },
    ],
  },
  {
    element: <PublicRoutes />,
    children: AuthRoutes,
  },
  {
    path: "*",
    element: <NotFound />,
  },
]);

export * from "./PageRoutes";
export { default as PrivateRoutes } from "./PrivateRoutes";
export { default as PublicRoutes } from "./PublicRoutes";
