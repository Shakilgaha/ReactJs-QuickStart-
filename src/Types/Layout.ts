import type { ReactNode } from 'react';

export interface NavItem {
  name: string;
  path?: string;
  icon?: ReactNode;
  badge?: string | number;
  pro?: boolean;
  isCategory?: boolean;
  children?: NavItem[];
}

export type ThemeMode = 'light' | 'dark';

export interface LayoutState {
  sidebarOpen: boolean;
  theme: ThemeMode;
  headerTitle: string;
}
