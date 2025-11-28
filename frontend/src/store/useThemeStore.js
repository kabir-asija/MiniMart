import { create } from "zustand";

export const useThemeStore = create((set) => ({
  theme: localStorage.getItem("selected-theme") || "forest",
  setTheme: (theme) => {
    localStorage.setItem("selected-theme", theme);
    set({ theme });
  },
}));
