import { create } from "zustand";

interface ThemeSelectionState {
  selectedCategory: string;
  favorites: string[];
  previewThemeId: string | null;
  setCategory: (category: string) => void;
  toggleFavorite: (themeId: string) => void;
  setPreviewThemeId: (themeId: string | null) => void;
}

export const useThemeSelectionStore = create<ThemeSelectionState>((set) => ({
  selectedCategory: "All Themes",
  favorites: [],
  previewThemeId: null,
  setCategory: (category) => set({ selectedCategory: category }),
  toggleFavorite: (themeId) =>
    set((state) => ({
      favorites: state.favorites.includes(themeId)
        ? state.favorites.filter((id) => id !== themeId)
        : [...state.favorites, themeId],
    })),
  setPreviewThemeId: (themeId) => set({ previewThemeId: themeId }),
}));
