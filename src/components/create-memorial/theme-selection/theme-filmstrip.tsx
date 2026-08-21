"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import { Theme, THEME_CATEGORIES } from "./theme-data";
import { cn } from "@/lib/utils";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface ThemeFilmstripProps {
  themes: Theme[];
  selectedThemeId: string | null;
  savedThemeId: string | null;
  isAnimated: boolean;
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
  onThemeSelect: (theme: Theme) => void;
  onSave: () => void;
  onClose: () => void;
  onToggleAnimation: (enabled: boolean) => void;
  memorialName: string;
}

const DESKTOP_VISIBLE = 4.5;
const MOBILE_VISIBLE = 2.5;
const GAP_PX = 16;
const MOBILE_GAP_PX = 10;

export function ThemeFilmstrip({
  themes,
  selectedThemeId,
  savedThemeId,
  isAnimated,
  selectedCategory,
  onCategoryChange,
  onThemeSelect,
  onSave,
  onClose,
  onToggleAnimation,
  memorialName,
}: ThemeFilmstripProps) {
  const [offset, setOffset] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const visibleCount = isMobile ? MOBILE_VISIBLE : DESKTOP_VISIBLE;
  const snapBy = Math.floor(visibleCount);
  const gap = isMobile ? MOBILE_GAP_PX : GAP_PX;

  // We show ceil(visibleCount) = snapBy + 1 cards, last one clipped
  const cardsToShow = snapBy + 1;

  const canGoLeft = offset > 0;
  const canGoRight = offset + snapBy < themes.length;

  const goToPage = useCallback(
    (direction: "left" | "right") => {
      if (direction === "left") {
        setOffset((o) => Math.max(0, o - snapBy));
      } else {
        setOffset((o) => Math.min(themes.length - snapBy, o + snapBy));
      }
    },
    [snapBy, themes.length]
  );

  const visibleThemes = themes.slice(offset, offset + cardsToShow);

  // Card width: calc so that `visibleCount` cards + (visibleCount-1) gaps fill 100%
  const cardWidthStyle = useMemo(() => {
    const w = `calc((100% - ${(visibleCount - 1) * gap}px) / ${visibleCount})`;
    return { width: w, minWidth: w, maxWidth: w, flexShrink: 0 };
  }, [visibleCount, gap]);

  return (
    <AnimatePresence>
      <motion.div
        data-theme-filmstrip
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 100, opacity: 0 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="fixed bottom-0 left-0 right-0 z-50"
        onClick={(e) => e.stopPropagation()}
      >
        {/* ── Desktop Layout ── */}
        <div className="hidden md:block">
          <div className="bg-[#1a1a1a] border-t border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
              {/* Top row: Category, Animation, Close */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <span className="text-[11px] font-bold uppercase tracking-widest text-white/60">
                    Select Category:
                  </span>
                  <Select value={selectedCategory} onValueChange={(val) => val && onCategoryChange(val)}>
                    <SelectTrigger className="h-8 px-5 text-xs font-medium bg-white/10 border-white/20 text-white hover:bg-white/15 rounded-lg">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-[#2a2a2a] border-white/15 text-white">
                      {THEME_CATEGORIES.map((cat) => (
                        <SelectItem key={cat} value={cat} className="text-xs focus:bg-white/15 focus:text-white">
                          {cat === "All Themes" ? "All" : cat}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2.5">
                    <span className="text-xs text-white/70 font-medium select-none">Animation</span>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={isAnimated}
                      aria-label="Toggle theme animation"
                      onClick={() => onToggleAnimation(!isAnimated)}
                      className={cn(
                        "relative w-10 h-5 rounded-full transition-colors duration-300",
                        isAnimated ? "bg-white/30" : "bg-white/10"
                      )}
                    >
                      <span
                        className={cn(
                          "absolute top-[3px] left-[3px] w-3.5 h-3.5 rounded-full shadow-sm transition-all duration-300",
                          isAnimated ? "translate-x-5 bg-white" : "translate-x-0 bg-white/50"
                        )}
                      />
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={onClose}
                    className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 flex items-center justify-center text-white/70 hover:text-white transition-colors"
                    aria-label="Close theme picker"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Card strip */}
              <div className="relative flex items-center gap-4">
                {/* Left chevron */}
                <button
                  type="button"
                  onClick={() => goToPage("left")}
                  disabled={!canGoLeft}
                  className={cn(
                    "shrink-0 w-10 h-10 rounded-full flex items-center justify-center border transition-all",
                    canGoLeft
                      ? "bg-white/10 hover:bg-white/20 border-white/20 text-white cursor-pointer"
                      : "bg-transparent border-transparent text-white/15 cursor-default"
                  )}
                  aria-label="Previous themes"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                {/* Cards — overflow hidden clips the 5th card */}
                <div className="flex-1 overflow-hidden">
                  <div className="flex" style={{ gap: `${gap}px` }}>
                    {visibleThemes.map((theme) => {
                      const isCurrent = theme.id === savedThemeId;
                      const isSelected = theme.id === selectedThemeId;
                      const showSave = isSelected && !isCurrent;

                      return (
                        <button
                          key={theme.id}
                          type="button"
                          onClick={() => onThemeSelect(theme)}
                          style={cardWidthStyle}
                          className={cn(
                            "relative rounded-xl overflow-hidden border-2 transition-all cursor-pointer",
                            isSelected
                              ? "border-white shadow-lg shadow-white/10"
                              : "border-white/10 hover:border-white/30"
                          )}
                        >
                          {/* Mobile phone frame container */}
                          <div className="relative aspect-[3/4] w-full overflow-hidden bg-stone-900">
                            {/* Outer frame simulating a phone */}
                            <div className="absolute inset-2 sm:inset-3 rounded-xl overflow-hidden border border-white/10 bg-black">
                              {/* Phone notch */}
                              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-12 h-1.5 bg-white/10 rounded-b-full z-20" />

                              {/* Theme preview content */}
                              <div className="w-full h-full overflow-hidden" style={{ backgroundColor: theme.colorPalette.background }}>
                                {/* Mini hero section */}
                                <div className="relative h-[35%] overflow-hidden">
                                  <div
                                    className="absolute inset-0 bg-cover bg-center"
                                    style={{ backgroundImage: `url(${theme.coverImage})` }}
                                  />
                                  <div className={cn("absolute inset-0 bg-gradient-to-b opacity-60", theme.gradient)} />
                                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                                  {/* Mini memorial name in hero */}
                                  <div className="absolute bottom-2 left-0 right-0 text-center px-2">
                                    <span
                                      className="text-[8px] sm:text-[9px] font-bold drop-shadow-lg block truncate"
                                      style={{
                                        fontFamily: theme.fontPairing?.heading,
                                        color: theme.colorPalette.text,
                                      }}
                                    >
                                      {memorialName}
                                    </span>
                                    <span className="text-[6px] sm:text-[7px] opacity-70 block" style={{ color: theme.colorPalette.text }}>
                                      1948 — 2024
                                    </span>
                                  </div>
                                </div>

                                {/* Mini tab bar */}
                                <div className="flex border-b" style={{ borderColor: `${theme.colorPalette.primary}44` }}>
                                  <div className="flex-1 py-1 text-center" style={{ backgroundColor: `${theme.colorPalette.primary}22` }}>
                                    <span className="text-[5px] sm:text-[6px] font-bold" style={{ color: theme.colorPalette.primary }}>ABOUT</span>
                                  </div>
                                  <div className="flex-1 py-1 text-center">
                                    <span className="text-[5px] sm:text-[6px]" style={{ color: `${theme.colorPalette.text}66` }}>LIFE</span>
                                  </div>
                                  <div className="flex-1 py-1 text-center">
                                    <span className="text-[5px] sm:text-[6px]" style={{ color: `${theme.colorPalette.text}66` }}>GALLERY</span>
                                  </div>
                                </div>

                                {/* Mini content area */}
                                <div className="p-2 space-y-1.5">
                                  <div className="h-1 rounded-full w-3/4" style={{ backgroundColor: `${theme.colorPalette.primary}33` }} />
                                  <div className="h-1 rounded-full w-full" style={{ backgroundColor: `${theme.colorPalette.text}11` }} />
                                  <div className="h-1 rounded-full w-2/3" style={{ backgroundColor: `${theme.colorPalette.text}11` }} />
                                  <div className="mt-2 h-6 rounded border border-dashed flex items-center justify-center" style={{ borderColor: `${theme.colorPalette.primary}33` }}>
                                    <span className="text-[4px] sm:text-[5px]" style={{ color: `${theme.colorPalette.text}44` }}>Content</span>
                                  </div>
                                </div>
                              </div>
                            </div>

                            {/* CURRENT badge */}
                            {isCurrent && (
                              <div className="absolute top-2 left-2 z-20 bg-blue-500/95 text-white text-[8px] sm:text-[9px] font-bold px-2 py-0.5 rounded border border-blue-400/50">
                                CURRENT
                              </div>
                            )}

                            {/* SAVE badge */}
                            {showSave && (
                              <div className="absolute top-2 left-2 z-20 bg-amber-500/95 text-white text-[8px] sm:text-[9px] font-bold px-2 py-0.5 rounded border border-amber-400/50">
                                SAVE
                              </div>
                            )}
                          </div>

                          {/* Theme name footer */}
                          <div
                            className="px-2 py-1.5 sm:px-3 sm:py-2 text-center"
                            style={{ backgroundColor: `${theme.accentColor}DD` }}
                          >
                            <span className="text-[9px] sm:text-[11px] font-semibold text-white truncate block">
                              {theme.name}
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Right chevron */}
                <button
                  type="button"
                  onClick={() => goToPage("right")}
                  disabled={!canGoRight}
                  className={cn(
                    "shrink-0 w-10 h-10 rounded-full flex items-center justify-center border transition-all",
                    canGoRight
                      ? "bg-white/10 hover:bg-white/20 border-white/20 text-white cursor-pointer"
                      : "bg-transparent border-transparent text-white/15 cursor-default"
                  )}
                  aria-label="Next themes"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* ── Mobile Layout ── */}
        <div className="md:hidden">
          <div className="bg-[#1a1a1a] border-t border-white/10">
            <div className="px-4 sm:px-6 py-3">
              {/* Top row: Category, Animation, Close */}
              <div className="flex items-center justify-between mb-3">
                <Select value={selectedCategory} onValueChange={(val) => val && onCategoryChange(val)}>
                  <SelectTrigger className="h-7 px-3 text-[11px] font-medium bg-white/10 border-white/20 text-white rounded-lg">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-[#2a2a2a] border-white/15 text-white">
                    {THEME_CATEGORIES.map((cat) => (
                      <SelectItem key={cat} value={cat} className="text-[11px] focus:bg-white/15 focus:text-white">
                        {cat === "All Themes" ? "All" : cat}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] text-white/70 font-medium select-none">Animation</span>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={isAnimated}
                      aria-label="Toggle theme animation"
                      onClick={() => onToggleAnimation(!isAnimated)}
                      className={cn(
                        "relative w-8 h-[18px] rounded-full transition-colors duration-300",
                        isAnimated ? "bg-white/30" : "bg-white/10"
                      )}
                    >
                      <span
                        className={cn(
                          "absolute top-[2px] left-[2px] w-3 h-3 rounded-full shadow-sm transition-all duration-300",
                          isAnimated ? "translate-x-[14px] bg-white" : "translate-x-0 bg-white/50"
                        )}
                      />
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={onClose}
                    className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 flex items-center justify-center text-white/70 hover:text-white transition-colors"
                    aria-label="Close theme picker"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Card strip */}
              <div className="relative flex items-center" style={{ gap: `${MOBILE_GAP_PX}px` }}>
                {/* Left chevron */}
                <button
                  type="button"
                  onClick={() => goToPage("left")}
                  disabled={!canGoLeft}
                  className={cn(
                    "shrink-0 w-8 h-8 rounded-full flex items-center justify-center border transition-all",
                    canGoLeft
                      ? "bg-white/10 hover:bg-white/20 border-white/20 text-white cursor-pointer"
                      : "bg-transparent border-transparent text-white/15 cursor-default"
                  )}
                  aria-label="Previous themes"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                {/* Cards — overflow hidden clips the 3rd card */}
                <div className="flex-1 overflow-hidden">
                  <div className="flex" style={{ gap: `${MOBILE_GAP_PX}px` }}>
                    {visibleThemes.map((theme) => {
                      const isCurrent = theme.id === savedThemeId;
                      const isSelected = theme.id === selectedThemeId;
                      const showSave = isSelected && !isCurrent;

                      return (
                        <button
                          key={theme.id}
                          type="button"
                          onClick={() => onThemeSelect(theme)}
                          style={cardWidthStyle}
                          className={cn(
                            "relative rounded-lg overflow-hidden border-2 transition-all cursor-pointer",
                            isSelected
                              ? "border-white shadow-lg shadow-white/10"
                              : "border-white/10 hover:border-white/30"
                          )}
                        >
                          {/* Mobile phone frame container */}
                          <div className="relative aspect-[3/4] w-full overflow-hidden bg-stone-900">
                            {/* Outer frame simulating a phone */}
                            <div className="absolute inset-1.5 sm:inset-2 rounded-lg overflow-hidden border border-white/10 bg-black">
                              {/* Phone notch */}
                              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-1 bg-white/10 rounded-b-full z-20" />

                              {/* Theme preview content */}
                              <div className="w-full h-full overflow-hidden" style={{ backgroundColor: theme.colorPalette.background }}>
                                {/* Mini hero section */}
                                <div className="relative h-[35%] overflow-hidden">
                                  <div
                                    className="absolute inset-0 bg-cover bg-center"
                                    style={{ backgroundImage: `url(${theme.coverImage})` }}
                                  />
                                  <div className={cn("absolute inset-0 bg-gradient-to-b opacity-60", theme.gradient)} />
                                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                                  {/* Mini memorial name in hero */}
                                  <div className="absolute bottom-1.5 left-0 right-0 text-center px-1">
                                    <span
                                      className="text-[6px] font-bold drop-shadow-lg block truncate"
                                      style={{
                                        fontFamily: theme.fontPairing?.heading,
                                        color: theme.colorPalette.text,
                                      }}
                                    >
                                      {memorialName}
                                    </span>
                                    <span className="text-[5px] opacity-70 block" style={{ color: theme.colorPalette.text }}>
                                      1948 — 2024
                                    </span>
                                  </div>
                                </div>

                                {/* Mini tab bar */}
                                <div className="flex border-b" style={{ borderColor: `${theme.colorPalette.primary}44` }}>
                                  <div className="flex-1 py-0.5 text-center" style={{ backgroundColor: `${theme.colorPalette.primary}22` }}>
                                    <span className="text-[4px] font-bold" style={{ color: theme.colorPalette.primary }}>ABOUT</span>
                                  </div>
                                  <div className="flex-1 py-0.5 text-center">
                                    <span className="text-[4px]" style={{ color: `${theme.colorPalette.text}66` }}>LIFE</span>
                                  </div>
                                  <div className="flex-1 py-0.5 text-center">
                                    <span className="text-[4px]" style={{ color: `${theme.colorPalette.text}66` }}>GALLERY</span>
                                  </div>
                                </div>

                                {/* Mini content area */}
                                <div className="p-1.5 space-y-1">
                                  <div className="h-0.5 rounded-full w-3/4" style={{ backgroundColor: `${theme.colorPalette.primary}33` }} />
                                  <div className="h-0.5 rounded-full w-full" style={{ backgroundColor: `${theme.colorPalette.text}11` }} />
                                  <div className="h-0.5 rounded-full w-2/3" style={{ backgroundColor: `${theme.colorPalette.text}11` }} />
                                  <div className="mt-1 h-4 rounded border border-dashed flex items-center justify-center" style={{ borderColor: `${theme.colorPalette.primary}33` }}>
                                    <span className="text-[3px]" style={{ color: `${theme.colorPalette.text}44` }}>Content</span>
                                  </div>
                                </div>
                              </div>
                            </div>

                            {/* CURRENT badge */}
                            {isCurrent && (
                              <div className="absolute top-1.5 left-1.5 z-20 bg-blue-500/95 text-white text-[7px] font-bold px-1.5 py-0.5 rounded border border-blue-400/50">
                                CURRENT
                              </div>
                            )}

                            {/* SAVE badge */}
                            {showSave && (
                              <div className="absolute top-1.5 left-1.5 z-20 bg-amber-500/95 text-white text-[7px] font-bold px-1.5 py-0.5 rounded border border-amber-400/50">
                                SAVE
                              </div>
                            )}
                          </div>

                          {/* Theme name footer */}
                          <div
                            className="px-1.5 py-1 text-center"
                            style={{ backgroundColor: `${theme.accentColor}DD` }}
                          >
                            <span className="text-[8px] font-semibold text-white truncate block">
                              {theme.name}
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Right chevron */}
                <button
                  type="button"
                  onClick={() => goToPage("right")}
                  disabled={!canGoRight}
                  className={cn(
                    "shrink-0 w-8 h-8 rounded-full flex items-center justify-center border transition-all",
                    canGoRight
                      ? "bg-white/10 hover:bg-white/20 border-white/20 text-white cursor-pointer"
                      : "bg-transparent border-transparent text-white/15 cursor-default"
                  )}
                  aria-label="Next themes"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
