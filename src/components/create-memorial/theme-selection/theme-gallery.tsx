import { Theme } from "./theme-data";
import { ThemeCard } from "./theme-card";
import { ThemeEmptyState } from "./theme-empty-state";
import { useThemeSelectionStore } from "@/stores/create-memorial/theme.store";
import { motion, AnimatePresence } from "framer-motion";

interface ThemeGalleryProps {
  themes: Theme[];
  selectedThemeId: string | null;
  onSelectTheme: (theme: Theme) => void;
  onHoverTheme: (theme: Theme | null) => void;
}

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 300, damping: 24 } },
};

export function ThemeGallery({ themes, selectedThemeId, onSelectTheme, onHoverTheme }: ThemeGalleryProps) {
  const { searchTerm } = useThemeSelectionStore();

  if (themes.length === 0) {
    return <ThemeEmptyState searchTerm={searchTerm} />;
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6"
    >
      <AnimatePresence mode="popLayout">
        {themes.map((theme) => (
          <motion.div
            key={theme.id}
            variants={itemVariants}
            layout
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.2 }}
          >
            <ThemeCard
              theme={theme}
              isSelected={selectedThemeId === theme.id}
              onSelect={onSelectTheme}
              onHover={onHoverTheme}
            />
          </motion.div>
        ))}
      </AnimatePresence>
    </motion.div>
  );
}
