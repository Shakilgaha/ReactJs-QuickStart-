import React from "react";
import { GridViewRounded, PersonRounded, CodeRounded } from "@mui/icons-material";
import { PAGE_TITLE, ROUTES } from "../Constants";
import type { NavItem } from "../Types";

export const NavItems: NavItem[] = [
  {
    name: PAGE_TITLE.DASHBOARD,
    path: ROUTES.DASHBOARD,
    icon: React.createElement(GridViewRounded),
  },
  {
    name: PAGE_TITLE.PROFILE,
    path: ROUTES.PROFILE,
    icon: React.createElement(PersonRounded),
  },
  {
    name: PAGE_TITLE.EXAMPLES,
    path: ROUTES.EXAMPLES,
    icon: React.createElement(CodeRounded),
  },
];
