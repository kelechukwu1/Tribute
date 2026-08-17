"use client";

import { Theme } from "./theme-data";
import { cn } from "@/lib/utils";
import { Crown, Check, Heart } from "lucide-react";
import { motion } from "framer-motion";
import { useThemeSelectionStore } from "@/stores/create-memorial/theme.store";

interface ThemeCardProps {
  theme: Theme;
  isSelected: boolean;
  onSelect: (theme: Theme) => void;
  realName?: string;
}

export function ThemeCard({ theme, isSelected, onSelect, realName }: ThemeCardProps) {
  const { favorites, toggleFavorite } = useThemeSelectionStore();
  const isFavorite = favorites.includes(theme.id);

  const displayName = realName && realName.trim().length > 0 ? realName : "Loved One";

  return (
    <motion.div
      layout
      onClick={() => onSelect(theme)}
      whileHover={{ y: -2 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className={cn(
        "group relative flex flex-col rounded-xl overflow-hidden text-left w-full cursor-pointer select-none border bg-white shadow-sm",
        "transition-all duration-300 ease-out focus-visible:outline-none",
        "focus-visible:ring-2 focus-visible:ring-primary",
        isSelected
          ? "ring-2 ring-primary border-primary shadow-md"
          : "border-slate-200/80 hover:border-slate-300 hover:shadow-md"
      )}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect(theme);
        }
      }}
      aria-label={`Select ${theme.name} theme${theme.isPremium ? " (Premium)" : ""}`}
      aria-pressed={isSelected}
    >
      {/* Thumbnail image container — visual identity preview */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-stone-950">
        {/* Background cover image */}
        <div
          className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-105"
          style={{ backgroundImage: `url(${theme.coverImage})` }}
        />

        {/* Theme color gradient overlay */}
        <div className={cn("absolute inset-0 bg-gradient-to-b opacity-65", theme.gradient)} />

        {/* Dark subtle vignette */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />

        {/* Miniature memorial typography inside thumbnail with REAL NAME */}
        <div className="absolute inset-0 flex flex-col items-center justify-center px-3 text-center z-10">
          <span className="text-white/50 text-[8px] tracking-[0.25em] uppercase font-medium mb-0.5 block">
            In Loving Memory
          </span>
          <span
            className="text-white text-xs font-medium drop-shadow-md leading-tight line-clamp-1"
            style={{ fontFamily: theme.fontPairing.heading }}
          >
            {displayName}
          </span>
          <div
            className="w-6 h-0.5 mt-1.5 rounded-full opacity-85"
            style={{ backgroundColor: theme.accentColor }}
          />
        </div>

        {/* Premium badge */}
        {theme.isPremium && (
          <div
            className="absolute top-2 left-2 z-20 flex items-center justify-center w-5 h-5 bg-black/60 backdrop-blur-sm text-amber-300 rounded-md border border-white/10 shadow-sm"
            title="Premium Theme"
          >
            <Crown className="w-3 h-3" />
          </div>
        )}

        {/* Favorite (Heart Icon) Interactive Button */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            toggleFavorite(theme.id);
          }}
          className={cn(
            "absolute bottom-2 left-2 z-20 flex items-center justify-center w-6 h-6 rounded-full backdrop-blur-md transition-all duration-200",
            isFavorite
              ? "bg-rose-500 text-white shadow-sm"
              : "bg-black/40 text-white/60 hover:text-white hover:bg-black/60"
          )}
          title={isFavorite ? "Remove from favorites" : "Add to favorites"}
        >
          <Heart className={cn("w-3.5 h-3.5", isFavorite && "fill-current")} />
        </button>

        {/* Selected check indicator */}
        {isSelected && (
          <div className="absolute top-2 right-2 z-20 w-5 h-5 bg-primary text-primary-foreground rounded-full flex items-center justify-center shadow-md">
            <Check className="w-3 h-3 stroke-[2.5]" />
          </div>
        )}
      </div>

      {/* Theme name strip with clean light background */}
      <div
        className={cn(
          "relative px-3 py-2 transition-colors duration-300 flex items-center justify-between",
          isSelected ? "bg-primary/5" : "bg-white group-hover:bg-slate-50"
        )}
      >
        <span
          className={cn(
            "text-xs font-medium leading-tight line-clamp-1 transition-colors duration-200 block",
            isSelected ? "text-primary font-semibold" : "text-slate-700 group-hover:text-slate-900"
          )}
          style={{ fontFamily: theme.fontPairing.heading }}
        >
          {theme.name}
        </span>
        <span className="text-[10px] text-slate-400 font-mono tracking-tight shrink-0 ml-2">
          {theme.category}
        </span>
      </div>
    </motion.div>
  );
}
