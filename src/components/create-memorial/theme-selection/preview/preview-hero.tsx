"use client";

import { Theme } from "../theme-data";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { Camera, Edit, Sparkles, UserPlus } from "lucide-react";

interface PreviewHeroProps {
  theme: Theme | null;
  isMobile: boolean;
  showAnimations: boolean;
  isAnimatedSettingEnabled: boolean;
  onToggleAnimation: (enabled: boolean) => void;
  memorialName: string;
}

export function PreviewHero({
  theme,
  isMobile,
  showAnimations,
  isAnimatedSettingEnabled,
  onToggleAnimation,
  memorialName,
}: PreviewHeroProps) {
  return (
    <div
      className={cn(
        "relative z-20 flex flex-col justify-end overflow-hidden shrink-0",
        isMobile ? "p-4 min-h-[190px]" : "p-6 sm:p-7 min-h-[220px]"
      )}
    >
      {/* Background Cover Image */}
      {theme && (
        <motion.div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${theme.coverImage})` }}
          animate={showAnimations ? { scale: [1, 1.05, 1] } : { scale: 1 }}
          transition={
            showAnimations
              ? { duration: 20, repeat: Infinity, ease: "easeInOut" }
              : { duration: 0 }
          }
        />
      )}

      {/* Theme Gradient Overlay */}
      {theme && (
        <div className={cn("absolute inset-0 bg-gradient-to-b opacity-75", theme.gradient)} />
      )}

      {/* Dark Vignette */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/20" />

      {/* Hero Header Layout */}
      {isMobile ? (
        /* Mobile Centered Avatar & Headline Layout */
        <div className="relative z-20 flex flex-col items-center text-center pt-2">
          <div
            className={cn(
              "w-16 h-16 bg-cover bg-center border-2 border-white/40 shadow-xl mb-2",
              theme?.avatarFrame === "circle" && "rounded-full",
              theme?.avatarFrame === "arch" && "rounded-t-full rounded-b-lg",
              theme?.avatarFrame === "oval" && "rounded-[45%]",
              theme?.avatarFrame === "soft-square" && "rounded-xl",
              !theme && "rounded-full"
            )}
            style={{
              backgroundImage: theme ? `url(${theme.coverImage})` : undefined,
              backgroundColor: theme ? undefined : "#292524",
            }}
          />
          <h1
            className="text-lg font-medium tracking-tight text-white drop-shadow-md leading-tight mb-1"
            style={{ fontFamily: theme?.fontPairing?.heading }}
          >
            {memorialName}
          </h1>
          <button
            type="button"
            className="mt-1 flex items-center gap-1.5 bg-white/20 hover:bg-white/30 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-semibold text-white border border-white/30 shadow-sm"
          >
            <UserPlus className="w-3 h-3" />
            <span>Share this memorial</span>
          </button>
        </div>
      ) : (
        /* Desktop Hero Layout */
        <div className="relative z-20 flex items-end justify-between gap-4">
          <div>
            {/* In-Context Admin Pills */}
            <div className="flex items-center gap-2 mb-3">
              <button
                type="button"
                onClick={() => onToggleAnimation(!isAnimatedSettingEnabled)}
                className="flex items-center gap-1.5 bg-black/60 hover:bg-black/80 backdrop-blur-md px-3 py-1 rounded-full border border-white/20 text-[10px] font-medium text-white transition-colors"
              >
                <Sparkles className="w-3 h-3 text-amber-400" />
                <span>
                  {isAnimatedSettingEnabled ? "Turn off animation" : "Turn on animation"}
                </span>
              </button>
              <button
                type="button"
                className="flex items-center gap-1.5 bg-black/60 hover:bg-black/80 backdrop-blur-md px-3 py-1 rounded-full border border-white/20 text-[10px] font-medium text-white transition-colors"
              >
                <Edit className="w-3 h-3" />
                <span>Change theme</span>
              </button>
            </div>

            <h1
              className="text-2xl sm:text-3xl font-medium tracking-tight text-white mb-1 drop-shadow-md leading-tight"
              style={{ fontFamily: theme?.fontPairing?.heading }}
            >
              {memorialName}
            </h1>
            <p className="text-white/60 text-xs italic font-serif">
              &ldquo;Let the memory of {memorialName.split(" ")[0]} be with us forever.&rdquo;
            </p>
          </div>

          {/* Add Cover Picture Box */}
          <div className="flex flex-col items-center justify-center w-24 h-24 rounded-xl bg-white/10 backdrop-blur-md border border-dashed border-white/30 text-white/80 p-2 text-center shrink-0">
            <Camera className="w-4 h-4 mb-1 text-white/70" />
            <span className="text-[9px] font-medium leading-tight">Add cover picture</span>
          </div>
        </div>
      )}
    </div>
  );
}
