"use client";

import { Theme } from "../theme-data";
import { cn } from "@/lib/utils";

interface PreviewTabBarProps {
  theme: Theme | null;
  isMobile: boolean;
  activeTab: string;
  onSelectTab: (tab: string) => void;
}

export function PreviewTabBar({
  theme,
  isMobile,
  activeTab,
  onSelectTab,
}: PreviewTabBarProps) {
  const tabs = isMobile
    ? ["TRIBUTES", "LIFE", "GALLERY", "STORIES"]
    : ["ABOUT", "LIFE", "GALLERY", "STORIES", "ADMIN", "PREMIUM"];

  return (
    <div
      className="relative z-30 px-3 sm:px-6 flex items-center justify-between border-b border-white/10 text-[10px] sm:text-xs font-semibold uppercase tracking-wider shrink-0"
      style={{ backgroundColor: theme?.colorPalette?.primary ?? "#1c1917" }}
    >
      {tabs.map((tab) => {
        const isActive =
          activeTab === tab || (isMobile && tab === "TRIBUTES" && activeTab === "ABOUT");
        return (
          <button
            key={tab}
            onClick={() => onSelectTab(tab)}
            className={cn(
              "px-2 sm:px-4 py-2.5 sm:py-3 text-xs border-b-2 transition-colors whitespace-nowrap",
              isActive
                ? "border-amber-400 text-white bg-white/10"
                : "border-transparent text-white/60 hover:text-white"
            )}
          >
            {tab}
          </button>
        );
      })}
    </div>
  );
}
