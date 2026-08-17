"use client";

import { THEME_CATEGORIES } from "./theme-data";
import { useThemeSelectionStore } from "@/stores/create-memorial/theme.store";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

export function ThemeCategoryTabs() {
  const { selectedCategory, setCategory } = useThemeSelectionStore();

  return (
    <div className="flex items-center gap-1 overflow-x-auto pb-1.5 scrollbar-none border-b border-slate-100">
      {THEME_CATEGORIES.map((cat) => {
        const isActive = selectedCategory === cat;
        return (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={cn(
              "relative shrink-0 px-3 py-1.5 rounded-lg text-xs transition-all duration-200 whitespace-nowrap",
              isActive
                ? "text-primary font-semibold"
                : "text-slate-500 hover:text-slate-800 font-medium"
            )}
          >
            {isActive && (
              <motion.div
                layoutId="activeCategoryPill"
                className="absolute inset-0 bg-primary/10 rounded-lg"
                initial={false}
                transition={{ type: "spring", stiffness: 500, damping: 35 }}
              />
            )}
            <span className="relative z-10">{cat}</span>
          </button>
        );
      })}
    </div>
  );
}
