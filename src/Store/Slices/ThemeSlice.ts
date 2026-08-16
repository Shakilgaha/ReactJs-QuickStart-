import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { STORAGE_KEYS } from "../../Constants";
import type { LayoutState, ThemeMode } from "../../Types";
import { Storage } from "../../Utils";

const initialTheme: ThemeMode = (Storage.getItem(STORAGE_KEYS.THEME) as ThemeMode) || "light";

// Apply attribute to document element
if (typeof document !== "undefined") {
  document.documentElement.setAttribute("data-theme", initialTheme);
}

const initialState: LayoutState = {
  sidebarOpen: true,
  theme: initialTheme,
  headerTitle: "Dashboard",
};

const themeSlice = createSlice({
  name: "theme",
  initialState,
  reducers: {
    toggleTheme: (state) => {
      const nextTheme: ThemeMode = state.theme === "light" ? "dark" : "light";
      state.theme = nextTheme;
      Storage.setItem(STORAGE_KEYS.THEME, nextTheme);
      if (typeof document !== "undefined") {
        document.documentElement.setAttribute("data-theme", nextTheme);
      }
    },
    setTheme: (state, action: PayloadAction<ThemeMode>) => {
      state.theme = action.payload;
      Storage.setItem(STORAGE_KEYS.THEME, action.payload);
      if (typeof document !== "undefined") {
        document.documentElement.setAttribute("data-theme", action.payload);
      }
    },
    toggleSidebar: (state) => {
      state.sidebarOpen = !state.sidebarOpen;
    },
    setSidebarOpen: (state, action: PayloadAction<boolean>) => {
      state.sidebarOpen = action.payload;
    },
    setHeaderTitle: (state, action: PayloadAction<string>) => {
      state.headerTitle = action.payload;
    },
  },
});

export const { toggleTheme, setTheme, toggleSidebar, setSidebarOpen, setHeaderTitle } = themeSlice.actions;
export default themeSlice.reducer;
