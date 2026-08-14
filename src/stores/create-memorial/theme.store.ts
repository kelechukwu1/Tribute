import { create } from "zustand";

interface ThemeSelectionState {
  selectedCategory: string;
  searchTerm: string;
  previewThemeId: string | null;
  setCategory: (category: string) => void;
  setSearchTerm: (term: string) => void;
  setPreviewTheme: (themeId: string | null) => void;
}

export const useThemeSelectionStore = create<ThemeSelectionState>((set) => ({
  selectedCategory: "All Themes",
  searchTerm: "",
  previewThemeId: null,
  setCategory: (category) => set({ selectedCategory: category }),
  setSearchTerm: (term) => set({ searchTerm: term }),
  setPreviewTheme: (themeId) => set({ previewThemeId: themeId }),
}));
