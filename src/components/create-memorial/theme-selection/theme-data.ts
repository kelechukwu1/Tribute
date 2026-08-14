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

export interface Theme {
  id: string;
  name: string;
  category: ThemeCategory;
  isPremium: boolean;
  isAnimated: boolean;
  coverImage: string;
  accentColor: string;
  gradient: string;
}

export const THEMES: Theme[] = [
  // Family
  {
    id: "warm-memories",
    name: "Warm Memories",
    category: "Family",
    isPremium: false,
    isAnimated: true,
    coverImage: "https://images.unsplash.com/photo-1511895426328-dc8714191300?q=80&w=800&auto=format&fit=crop",
    accentColor: "#d97706", // amber-600
    gradient: "from-amber-900/40 to-stone-900",
  },
  {
    id: "family-legacy",
    name: "Family Legacy",
    category: "Family",
    isPremium: true,
    isAnimated: false,
    coverImage: "https://images.unsplash.com/photo-1476703993599-0035a21b173d?q=80&w=800&auto=format&fit=crop",
    accentColor: "#b45309", // amber-700
    gradient: "from-amber-800/40 to-slate-900",
  },
  {
    id: "together-forever",
    name: "Together Forever",
    category: "Family",
    isPremium: true,
    isAnimated: true,
    coverImage: "https://images.unsplash.com/photo-1506869640319-fea1a2ab8e9c?q=80&w=800&auto=format&fit=crop",
    accentColor: "#be123c", // rose-700
    gradient: "from-rose-900/40 to-stone-900",
  },
  
  // Flowers
  {
    id: "cherry-blossom",
    name: "Cherry Blossom",
    category: "Flowers",
    isPremium: false,
    isAnimated: true,
    coverImage: "https://images.unsplash.com/photo-1522228115018-d838bcce5c3a?q=80&w=800&auto=format&fit=crop",
    accentColor: "#db2777", // pink-600
    gradient: "from-pink-900/40 to-slate-900",
  },
  {
    id: "white-roses",
    name: "White Roses",
    category: "Flowers",
    isPremium: false,
    isAnimated: false,
    coverImage: "https://images.unsplash.com/photo-1508611591147-97d82eb111de?q=80&w=800&auto=format&fit=crop",
    accentColor: "#475569", // slate-600
    gradient: "from-slate-500/30 to-stone-900",
  },
  
  // Military
  {
    id: "honor-service",
    name: "Honor & Service",
    category: "Military",
    isPremium: true,
    isAnimated: true,
    coverImage: "https://images.unsplash.com/photo-1508344928928-7165b67de128?q=80&w=800&auto=format&fit=crop",
    accentColor: "#1d4ed8", // blue-700
    gradient: "from-blue-900/40 to-slate-900",
  },
  {
    id: "veteran-tribute",
    name: "Veteran Tribute",
    category: "Military",
    isPremium: false,
    isAnimated: false,
    coverImage: "https://images.unsplash.com/photo-1559599573-06692994cba5?q=80&w=800&auto=format&fit=crop",
    accentColor: "#15803d", // green-700
    gradient: "from-green-900/40 to-stone-900",
  },
  
  // Nature
  {
    id: "peaceful-forest",
    name: "Peaceful Forest",
    category: "Nature",
    isPremium: false,
    isAnimated: true,
    coverImage: "https://images.unsplash.com/photo-1448375240586-882707db888b?q=80&w=800&auto=format&fit=crop",
    accentColor: "#047857", // emerald-700
    gradient: "from-emerald-900/40 to-stone-900",
  },
  {
    id: "sunrise-remembrance",
    name: "Sunrise Remembrance",
    category: "Nature",
    isPremium: true,
    isAnimated: true,
    coverImage: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?q=80&w=800&auto=format&fit=crop",
    accentColor: "#ea580c", // orange-600
    gradient: "from-orange-900/40 to-slate-900",
  },
  {
    id: "ocean-waves",
    name: "Ocean Waves",
    category: "Nature",
    isPremium: false,
    isAnimated: true,
    coverImage: "https://images.unsplash.com/photo-1505118380757-91f5f5632de0?q=80&w=800&auto=format&fit=crop",
    accentColor: "#0369a1", // sky-700
    gradient: "from-sky-900/40 to-slate-900",
  },

  // Minimal
  {
    id: "pure-white",
    name: "Pure White",
    category: "Minimal",
    isPremium: false,
    isAnimated: false,
    coverImage: "https://images.unsplash.com/photo-1490818387583-1baba5e638ce?q=80&w=800&auto=format&fit=crop",
    accentColor: "#64748b", // slate-500
    gradient: "from-slate-200/20 to-slate-50",
  },
  {
    id: "elegant-dark",
    name: "Elegant Dark",
    category: "Minimal",
    isPremium: true,
    isAnimated: true,
    coverImage: "https://images.unsplash.com/photo-1502481851512-e9e2529bfbf9?q=80&w=800&auto=format&fit=crop",
    accentColor: "#94a3b8", // slate-400
    gradient: "from-slate-800/40 to-black",
  },

  // Modern
  {
    id: "starry-night",
    name: "Starry Night",
    category: "Modern",
    isPremium: true,
    isAnimated: true,
    coverImage: "https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=800&auto=format&fit=crop",
    accentColor: "#4338ca", // indigo-700
    gradient: "from-indigo-900/40 to-black",
  },
  
  // Abstract
  {
    id: "soft-gradients",
    name: "Soft Gradients",
    category: "Abstract",
    isPremium: false,
    isAnimated: true,
    coverImage: "https://images.unsplash.com/photo-1557683316-973673baf926?q=80&w=800&auto=format&fit=crop",
    accentColor: "#7c3aed", // violet-600
    gradient: "from-violet-900/40 to-slate-900",
  },
  
  // Child
  {
    id: "little-angel",
    name: "Little Angel",
    category: "Child",
    isPremium: false,
    isAnimated: true,
    coverImage: "https://images.unsplash.com/photo-1503431128871-16ef9822cece?q=80&w=800&auto=format&fit=crop",
    accentColor: "#0284c7", // sky-600
    gradient: "from-sky-900/30 to-stone-900",
  },
  {
    id: "pastel-dreams",
    name: "Pastel Dreams",
    category: "Child",
    isPremium: true,
    isAnimated: true,
    coverImage: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=800&auto=format&fit=crop",
    accentColor: "#e11d48", // rose-600
    gradient: "from-rose-900/30 to-stone-900",
  },
];
