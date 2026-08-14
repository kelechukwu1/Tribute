import { THEME_CATEGORIES, ThemeCategory } from "./theme-data";
import { useThemeSelectionStore } from "@/stores/create-memorial/theme.store";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

export function ThemeCategoryTabs() {
  const { selectedCategory, setCategory } = useThemeSelectionStore();

  return (
    <div className="flex items-center gap-1 overflow-x-auto pb-4 pt-2 scrollbar-none w-full mask-edges">
      <div className="flex bg-muted/40 p-1 rounded-full border border-border/40">
        {THEME_CATEGORIES.map((cat) => {
          const isActive = selectedCategory === cat;

          return (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={cn(
                "relative px-5 py-2 rounded-full text-sm font-medium transition-colors whitespace-nowrap",
                isActive ? "text-foreground" : "text-muted-foreground hover:text-foreground"
              )}
            >
              {isActive && (
                <motion.div
                  layoutId="activeCategory"
                  className="absolute inset-0 bg-background rounded-full shadow-sm border border-border/50"
                  initial={false}
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                />
              )}
              <span className="relative z-10">{cat}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
