import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./Slices/AuthSlice";
import themeReducer from "./Slices/ThemeSlice";
import exampleReducer from "./Slices/ExampleSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    theme: themeReducer,
    example: exampleReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export default store;
