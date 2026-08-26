import React from "react";
import {
  GridViewRounded,
  PersonRounded,
  CodeRounded,
  CalendarTodayRounded,
  AssignmentRounded,
  DescriptionRounded,
  TableChartRounded,
  FolderRounded,
} from "@mui/icons-material";
import { PAGE_TITLE, ROUTES } from "../Constants";
import type { NavItem } from "../Types";

export const NavItems: NavItem[] = [
  {
    name: "MENU",
    isCategory: true,
  },
  {
    name: PAGE_TITLE.DASHBOARD,
    path: ROUTES.DASHBOARD,
    icon: React.createElement(GridViewRounded),
    children: [
      { name: "eCommerce", path: ROUTES.DASHBOARD },
      { name: "Analytics", pro: true },
      { name: "Marketing", pro: true },
      { name: "CRM", pro: true },
      { name: "Stocks", badge: "NEW", pro: true },
      { name: "SaaS", badge: "NEW", pro: true },
    ],
  },
  {
    name: "Calendar",
    path: "/calendar",
    icon: React.createElement(CalendarTodayRounded),
  },
  {
    name: PAGE_TITLE.PROFILE,
    path: ROUTES.PROFILE,
    icon: React.createElement(PersonRounded),
  },
  {
    name: "Task",
    path: "/task",
    icon: React.createElement(AssignmentRounded),
  },
  {
    name: "Forms",
    path: "/forms",
    icon: React.createElement(DescriptionRounded),
  },
  {
    name: "Tables",
    path: "/tables",
    icon: React.createElement(TableChartRounded),
  },
  {
    name: "Pages",
    path: "/pages",
    icon: React.createElement(FolderRounded),
  },
  {
    name: "SUPPORT",
    isCategory: true,
  },
  {
    name: PAGE_TITLE.EXAMPLES,
    path: ROUTES.EXAMPLES,
    icon: React.createElement(CodeRounded),
  },
];
