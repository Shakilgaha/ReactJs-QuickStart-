import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { ExampleItem } from "../../Types";

interface ExampleState {
  counter: number;
  items: ExampleItem[];
  selectedCategory: string;
}

const initialState: ExampleState = {
  counter: 0,
  items: [
    {
      id: "ex-1",
      name: "Standard Double Room",
      category: "Accommodation",
      price: 1500,
      status: "active",
      createdAt: "2026-08-16",
    },
    {
      id: "ex-2",
      name: "Executive Deluxe Suite",
      category: "Accommodation",
      price: 3500,
      status: "active",
      createdAt: "2026-08-16",
    },
  ],
  selectedCategory: "All",
};

const exampleSlice = createSlice({
  name: "example",
  initialState,
  reducers: {
    increment: (state) => {
      state.counter += 1;
    },
    decrement: (state) => {
      state.counter -= 1;
    },
    addExampleItem: (state, action: PayloadAction<ExampleItem>) => {
      state.items.unshift(action.payload);
    },
    removeExampleItem: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter((item) => item.id !== action.payload);
    },
    setSelectedCategory: (state, action: PayloadAction<string>) => {
      state.selectedCategory = action.payload;
    },
  },
});

export const { increment, decrement, addExampleItem, removeExampleItem, setSelectedCategory } = exampleSlice.actions;
export default exampleSlice.reducer;
