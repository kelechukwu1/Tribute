"use client";

import { useState, useEffect } from "react";
import { Theme } from "./theme-data";
import { cn } from "@/lib/utils";
import { AnimatePresence } from "framer-motion";
import { Monitor, Smartphone } from "lucide-react";
import { useThemeSelectionStore } from "@/stores/create-memorial/theme.store";
import { ThemeAnimationToggle } from "./theme-animation-toggle";
import { PreviewNavbar } from "./preview/preview-navbar";
import { PreviewHero } from "./preview/preview-hero";
import { PreviewTabBar } from "./preview/preview-tab-bar";
import { PreviewBody } from "./preview/preview-body";

interface ThemePreviewPanelProps {
  theme: Theme | null;
  isAnimatedSettingEnabled: boolean;
  onToggleAnimation: (enabled: boolean) => void;
  memorialName: string;
  birthYear?: string;
  deathYear?: string;
}

export function ThemePreviewPanel({
  theme,
  isAnimatedSettingEnabled,
  onToggleAnimation,
  memorialName,
}: ThemePreviewPanelProps) {
  const { previewDevice, setPreviewDevice } = useThemeSelectionStore();
  const [activeTab, setActiveTab] = useState("ABOUT");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isNarrowViewport, setIsNarrowViewport] = useState(false);

  // Auto-detect viewport: default to mobile preview on narrow screens,
  // and hide the Desktop/Mobile toggle entirely on mobile viewports
  useEffect(() => {
    if (typeof window === "undefined") return;

    const checkViewport = () => {
      const narrow = window.innerWidth < 1024; // matches lg: breakpoint
      setIsNarrowViewport(narrow);
      if (narrow) {
        setPreviewDevice("mobile");
      }
    };

    checkViewport();
    window.addEventListener("resize", checkViewport);

    // Respect reduced-motion preference
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches && isAnimatedSettingEnabled) {
      onToggleAnimation(false);
    }

    return () => window.removeEventListener("resize", checkViewport);
  }, []);

  const showAnimations = !!theme?.isAnimated && isAnimatedSettingEnabled;
  const isMobile = previewDevice === "mobile";

  return (
    <div className="relative w-full flex flex-col">
      {/* Integrated Controls Toolbar */}
      <div className="flex items-center justify-between mb-3 px-1">
        <ThemeAnimationToggle
          enabled={isAnimatedSettingEnabled}
          onToggle={onToggleAnimation}
        />

        {/* Only show Desktop/Mobile toggle on desktop viewports */}
        {!isNarrowViewport && (
          <div className="flex items-center gap-0.5 bg-slate-200/80 rounded-full p-0.5 border border-slate-300/60">
            <button
              type="button"
              onClick={() => setPreviewDevice("desktop")}
              aria-label="Desktop view"
              className={cn(
                "flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium transition-colors duration-150",
                previewDevice === "desktop"
                  ? "bg-white text-slate-900 shadow-sm font-semibold"
                  : "text-slate-500 hover:text-slate-800"
              )}
            >
              <Monitor className="w-3.5 h-3.5" />
              Desktop
            </button>
            <button
              type="button"
              onClick={() => setPreviewDevice("mobile")}
              aria-label="Mobile view"
              className={cn(
                "flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium transition-colors duration-150",
                previewDevice === "mobile"
                  ? "bg-white text-slate-900 shadow-sm font-semibold"
                  : "text-slate-500 hover:text-slate-800"
              )}
            >
              <Smartphone className="w-3.5 h-3.5" />
              Mobile
            </button>
          </div>
        )}
      </div>

      {/* Preview Frame */}
      <div
        className={cn(
          "relative mx-auto w-full transition-all duration-200 ease-out",
          isMobile ? "max-w-[300px] sm:max-w-[320px]" : "max-w-full"
        )}
      >
        <div
          className={cn(
            "relative overflow-hidden shadow-xl transition-all duration-200 bg-stone-900",
            isMobile
              ? "rounded-[36px] aspect-[9/18.5] border-[6px] border-stone-800 pt-7"
              : "rounded-xl aspect-[16/9.5] border border-slate-300/80 pt-7"
          )}
          style={{
            boxShadow: theme
              ? `0 16px 48px -12px ${theme.accentColor}20, 0 8px 20px rgba(0,0,0,0.1)`
              : "0 16px 48px -12px rgba(0,0,0,0.1)",
          }}
        >
          {/* MacBook Window Chrome (Desktop Mode) */}
          {!isMobile && (
            <div className="absolute top-0 inset-x-0 h-7 bg-slate-100 border-b border-slate-200/80 z-50 flex items-center justify-between px-3 text-xs">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500/90 border border-rose-600/30" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500/90 border border-amber-600/30" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/90 border border-emerald-600/30" />
              </div>
              <span className="text-[10px] text-slate-400 font-mono tracking-tight">tribute.com</span>
              <div className="w-10" />
            </div>
          )}

          {/* Mobile Status Bar */}
          {isMobile && (
            <div className="absolute top-0 inset-x-0 h-7 bg-black/60 backdrop-blur-md z-50 flex items-center justify-between px-5 text-[9px] font-semibold text-white/90">
              <span>2:28 PM</span>
              <div className="w-14 h-3 bg-stone-900 rounded-full border border-stone-800" />
              <span>5G</span>
            </div>
          )}

          {/* Preview Content */}
          <div
            key={(theme?.id ?? "empty") + previewDevice}
            className={cn(
              "absolute inset-0 flex flex-col overflow-hidden text-stone-100",
              !isMobile && "top-7"
            )}
            style={{ backgroundColor: theme?.colorPalette.background ?? "#0c0a09" }}
          >
            <PreviewNavbar
              isMobile={isMobile}
              mobileMenuOpen={mobileMenuOpen}
              onToggleMobileMenu={() => setMobileMenuOpen(!mobileMenuOpen)}
            />
            <PreviewHero
              theme={theme}
              isMobile={isMobile}
              showAnimations={showAnimations}
              isAnimatedSettingEnabled={isAnimatedSettingEnabled}
              onToggleAnimation={onToggleAnimation}
              memorialName={memorialName}
            />
            <PreviewTabBar
              theme={theme}
              isMobile={isMobile}
              activeTab={activeTab}
              onSelectTab={setActiveTab}
            />
            <PreviewBody isMobile={isMobile} memorialName={memorialName} />
          </div>
        </div>

        {/* Theme Name Indicator */}
        {theme && (
          <div className="mt-2.5 flex items-center justify-center gap-2">
            <div
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: theme.accentColor }}
            />
            <span className="text-xs text-slate-500 font-medium">{theme.name}</span>
          </div>
        )}
      </div>
    </div>
  );
}
