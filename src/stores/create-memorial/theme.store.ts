import { create } from "zustand";

export type PreviewDevice = "desktop" | "mobile";

interface ThemeSelectionState {
  selectedCategory: string;
  searchTerm: string;
  previewThemeId: string | null;
  previewDevice: PreviewDevice;
  favorites: string[];
  setCategory: (category: string) => void;
  setSearchTerm: (term: string) => void;
  setPreviewTheme: (themeId: string | null) => void;
  setPreviewDevice: (device: PreviewDevice) => void;
  toggleFavorite: (themeId: string) => void;
}

export const useThemeSelectionStore = create<ThemeSelectionState>((set) => ({
  selectedCategory: "All Themes",
  searchTerm: "",
  previewThemeId: null,
  previewDevice: "desktop",
  favorites: [],
  setCategory: (category) => set({ selectedCategory: category }),
  setSearchTerm: (term) => set({ searchTerm: term }),
  setPreviewTheme: (themeId) => set({ previewThemeId: themeId }),
  setPreviewDevice: (device) => set({ previewDevice: device }),
  toggleFavorite: (themeId) =>
    set((state) => ({
      favorites: state.favorites.includes(themeId)
        ? state.favorites.filter((id) => id !== themeId)
        : [...state.favorites, themeId],
    })),
}));

