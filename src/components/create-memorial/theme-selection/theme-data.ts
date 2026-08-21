export const THEME_CATEGORIES = [
  "All Themes",
  "Family",
  "Flowers",
  "Military",
  "Child",
  "Nature",
  "Abstract",
  "Fantasy",
  "Hobbies",
  "Holidays",
  "Modern",
  "Minimal",
] as const;

export type ThemeCategory = typeof THEME_CATEGORIES[number];

export interface ThemeFontPairing {
  heading: string;
  body: string;
  fontClass?: string;
}

export interface ThemeColorPalette {
  primary: string;
  secondary: string;
  background: string;
  text: string;
  accent: string;
}

export interface Theme {
  id: string;
  name: string;
  category: ThemeCategory;
  descriptor: string;
  isPremium: boolean;
  isAnimated: boolean;
  coverImage: string;
  accentColor: string;
  gradient: string;
  fontPairing: ThemeFontPairing;
  colorPalette: ThemeColorPalette;
  avatarFrame: "circle" | "arch" | "soft-square" | "oval";
}

export const THEMES: Theme[] = [
  // Family
  {
    id: "warm-memories",
    name: "Warm Memories",
    category: "Family",
    descriptor: "Golden sunset hues & classic serif typography",
    isPremium: false,
    isAnimated: true,
    coverImage: "https://images.unsplash.com/photo-1511895426328-dc8714191300?q=80&w=800&auto=format&fit=crop",
    accentColor: "#d97706",
    gradient: "from-amber-900/40 to-stone-950",
    fontPairing: { heading: "Playfair Display", body: "Inter" },
    colorPalette: {
      primary: "#d97706",
      secondary: "#f59e0b",
      background: "#1c1917",
      text: "#f5f5f4",
      accent: "#fbbf24",
    },
    avatarFrame: "circle",
  },
  {
    id: "family-legacy",
    name: "Family Legacy",
    category: "Family",
    descriptor: "Timeless heritage tones & stately editorial serif",
    isPremium: false,
    isAnimated: false,
    coverImage: "https://images.unsplash.com/photo-1476703993599-0035a21b173d?q=80&w=800&auto=format&fit=crop",
    accentColor: "#b45309",
    gradient: "from-amber-800/40 to-slate-950",
    fontPairing: { heading: "Georgia", body: "System Sans" },
    colorPalette: {
      primary: "#b45309",
      secondary: "#78350f",
      background: "#0f172a",
      text: "#f8fafc",
      accent: "#f59e0b",
    },
    avatarFrame: "arch",
  },
  {
    id: "together-forever",
    name: "Together Forever",
    category: "Family",
    descriptor: "Soft rose tint & intimate memory highlights",
    isPremium: false,
    isAnimated: true,
    coverImage: "https://images.unsplash.com/photo-1506869640319-fea1a2ab8e9c?q=80&w=800&auto=format&fit=crop",
    accentColor: "#be123c",
    gradient: "from-rose-900/40 to-stone-950",
    fontPairing: { heading: "Cormorant Garamond", body: "Plus Jakarta Sans" },
    colorPalette: {
      primary: "#be123c",
      secondary: "#9f1239",
      background: "#18181b",
      text: "#fafafa",
      accent: "#fb7185",
    },
    avatarFrame: "oval",
  },

  // Flowers
  {
    id: "cherry-blossom",
    name: "Cherry Blossom",
    category: "Flowers",
    descriptor: "Delicate petals & soft ambient atmospheric light",
    isPremium: false,
    isAnimated: true,
    coverImage: "https://images.unsplash.com/photo-1522228115018-d838bcce5c3a?q=80&w=800&auto=format&fit=crop",
    accentColor: "#db2777",
    gradient: "from-pink-900/40 to-slate-950",
    fontPairing: { heading: "Cormorant Garamond", body: "Inter" },
    colorPalette: {
      primary: "#db2777",
      secondary: "#be185d",
      background: "#0f172a",
      text: "#f8fafc",
      accent: "#f472b6",
    },
    avatarFrame: "soft-square",
  },
  {
    id: "white-roses",
    name: "White Roses",
    category: "Flowers",
    descriptor: "Pure white florals with graceful subtle contrast",
    isPremium: false,
    isAnimated: false,
    coverImage: "https://images.unsplash.com/photo-1508611591147-97d82eb111de?q=80&w=800&auto=format&fit=crop",
    accentColor: "#64748b",
    gradient: "from-slate-700/30 to-stone-950",
    fontPairing: { heading: "Baskerville", body: "Inter" },
    colorPalette: {
      primary: "#64748b",
      secondary: "#475569",
      background: "#1c1917",
      text: "#f5f5f4",
      accent: "#cbd5e1",
    },
    avatarFrame: "circle",
  },

  // Military
  {
    id: "honor-service",
    name: "Honor & Service",
    category: "Military",
    descriptor: "Dignified navy blues & strong structured serif",
    isPremium: false,
    isAnimated: true,
    coverImage: "https://images.unsplash.com/photo-1508344928928-7165b67de128?q=80&w=800&auto=format&fit=crop",
    accentColor: "#1d4ed8",
    gradient: "from-blue-900/40 to-slate-950",
    fontPairing: { heading: "Merriweather", body: "Inter" },
    colorPalette: {
      primary: "#1d4ed8",
      secondary: "#1e40af",
      background: "#020617",
      text: "#f8fafc",
      accent: "#60a5fa",
    },
    avatarFrame: "arch",
  },
  {
    id: "veteran-tribute",
    name: "Veteran Tribute",
    category: "Military",
    descriptor: "Deep emerald greens & reverent minimalist layout",
    isPremium: false,
    isAnimated: false,
    coverImage: "https://images.unsplash.com/photo-1559599573-06692994cba5?q=80&w=800&auto=format&fit=crop",
    accentColor: "#15803d",
    gradient: "from-green-900/40 to-stone-950",
    fontPairing: { heading: "Georgia", body: "Inter" },
    colorPalette: {
      primary: "#15803d",
      secondary: "#166534",
      background: "#0c0a09",
      text: "#f5f5f4",
      accent: "#4ade80",
    },
    avatarFrame: "soft-square",
  },

  // Nature
  {
    id: "peaceful-forest",
    name: "Peaceful Forest",
    category: "Nature",
    descriptor: "Serene pine foliage & quiet woodland breeze",
    isPremium: false,
    isAnimated: true,
    coverImage: "https://images.unsplash.com/photo-1448375240586-882707db888b?q=80&w=800&auto=format&fit=crop",
    accentColor: "#047857",
    gradient: "from-emerald-900/40 to-stone-950",
    fontPairing: { heading: "Playfair Display", body: "Inter" },
    colorPalette: {
      primary: "#047857",
      secondary: "#065f46",
      background: "#0c0a09",
      text: "#f5f5f4",
      accent: "#34d399",
    },
    avatarFrame: "circle",
  },
  {
    id: "sunrise-remembrance",
    name: "Sunrise Remembrance",
    category: "Nature",
    descriptor: "Hopeful horizon light with warm amber gradients",
    isPremium: false,
    isAnimated: true,
    coverImage: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?q=80&w=800&auto=format&fit=crop",
    accentColor: "#ea580c",
    gradient: "from-orange-900/40 to-slate-950",
    fontPairing: { heading: "Cormorant Garamond", body: "Plus Jakarta Sans" },
    colorPalette: {
      primary: "#ea580c",
      secondary: "#c2410c",
      background: "#0f172a",
      text: "#f8fafc",
      accent: "#fb923c",
    },
    avatarFrame: "arch",
  },
  {
    id: "ocean-waves",
    name: "Ocean Waves",
    category: "Nature",
    descriptor: "Gentle coastal waters & calm blue horizons",
    isPremium: false,
    isAnimated: true,
    coverImage: "https://images.unsplash.com/photo-1505118380757-91f5f5632de0?q=80&w=800&auto=format&fit=crop",
    accentColor: "#0369a1",
    gradient: "from-sky-900/40 to-slate-950",
    fontPairing: { heading: "Lora", body: "Inter" },
    colorPalette: {
      primary: "#0369a1",
      secondary: "#075985",
      background: "#0f172a",
      text: "#f8fafc",
      accent: "#38bdf8",
    },
    avatarFrame: "oval",
  },

  // Minimal
  {
    id: "pure-white",
    name: "Pure White",
    category: "Minimal",
    descriptor: "Clean monochrome typography & generous whitespace",
    isPremium: false,
    isAnimated: false,
    coverImage: "https://images.unsplash.com/photo-1490818387583-1baba5e638ce?q=80&w=800&auto=format&fit=crop",
    accentColor: "#475569",
    gradient: "from-slate-800/20 to-slate-950",
    fontPairing: { heading: "Inter", body: "Inter" },
    colorPalette: {
      primary: "#475569",
      secondary: "#334155",
      background: "#090d16",
      text: "#f8fafc",
      accent: "#94a3b8",
    },
    avatarFrame: "soft-square",
  },
  {
    id: "elegant-dark",
    name: "Elegant Dark",
    category: "Minimal",
    descriptor: "Deep midnight aesthetic with refined platinum text",
    isPremium: false,
    isAnimated: true,
    coverImage: "https://images.unsplash.com/photo-1502481851512-e9e2529bfbf9?q=80&w=800&auto=format&fit=crop",
    accentColor: "#94a3b8",
    gradient: "from-slate-900/60 to-black",
    fontPairing: { heading: "Playfair Display", body: "Inter" },
    colorPalette: {
      primary: "#94a3b8",
      secondary: "#64748b",
      background: "#000000",
      text: "#f8fafc",
      accent: "#e2e8f0",
    },
    avatarFrame: "circle",
  },

  // Modern
  {
    id: "starry-night",
    name: "Starry Night",
    category: "Modern",
    descriptor: "Celestial indigo skies with glowing starlight",
    isPremium: false,
    isAnimated: true,
    coverImage: "https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=800&auto=format&fit=crop",
    accentColor: "#4338ca",
    gradient: "from-indigo-950/60 to-black",
    fontPairing: { heading: "Cormorant Garamond", body: "Inter" },
    colorPalette: {
      primary: "#4338ca",
      secondary: "#3730a3",
      background: "#030712",
      text: "#f9fafb",
      accent: "#818cf8",
    },
    avatarFrame: "circle",
  },

  // Abstract
  {
    id: "soft-gradients",
    name: "Soft Gradients",
    category: "Abstract",
    descriptor: "Gentle violet spectrums & luminous modern warmth",
    isPremium: false,
    isAnimated: true,
    coverImage: "https://images.unsplash.com/photo-1557683316-973673baf926?q=80&w=800&auto=format&fit=crop",
    accentColor: "#7c3aed",
    gradient: "from-violet-900/40 to-slate-950",
    fontPairing: { heading: "Lora", body: "Plus Jakarta Sans" },
    colorPalette: {
      primary: "#7c3aed",
      secondary: "#6d28d9",
      background: "#0f172a",
      text: "#f8fafc",
      accent: "#a78bfa",
    },
    avatarFrame: "arch",
  },

  // Child
  {
    id: "little-angel",
    name: "Little Angel",
    category: "Child",
    descriptor: "Soft sky blue clouds & gentle tender typography",
    isPremium: false,
    isAnimated: true,
    coverImage: "https://images.unsplash.com/photo-1503431128871-16ef9822cece?q=80&w=800&auto=format&fit=crop",
    accentColor: "#0284c7",
    gradient: "from-sky-900/30 to-stone-950",
    fontPairing: { heading: "Georgia", body: "Inter" },
    colorPalette: {
      primary: "#0284c7",
      secondary: "#0369a1",
      background: "#0c0a09",
      text: "#f5f5f4",
      accent: "#38bdf8",
    },
    avatarFrame: "circle",
  },
  {
    id: "pastel-dreams",
    name: "Pastel Dreams",
    category: "Child",
    descriptor: "Warm blush hues & comforting remembrance accents",
    isPremium: false,
    isAnimated: true,
    coverImage: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=800&auto=format&fit=crop",
    accentColor: "#e11d48",
    gradient: "from-rose-900/30 to-stone-950",
    fontPairing: { heading: "Cormorant Garamond", body: "Inter" },
    colorPalette: {
      primary: "#e11d48",
      secondary: "#be123c",
      background: "#0c0a09",
      text: "#f5f5f4",
      accent: "#fb7185",
    },
    avatarFrame: "oval",
  },
];

