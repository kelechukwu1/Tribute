"use client";

import { FileEdit } from "lucide-react";

interface DraftRestorationBannerProps {
  onDismiss: () => void;
  onRestore: () => void;
}

export function DraftRestorationBanner({ onDismiss, onRestore }: DraftRestorationBannerProps) {
  return (
    <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 bg-primary text-primary-foreground px-5 py-3 rounded-xl shadow-xl text-sm font-medium animate-in slide-in-from-top-3 duration-300">
      <span className="flex items-center gap-1.5">
        <FileEdit className="w-4 h-4" />
        Draft found. Continue where you left off?
      </span>
      <button onClick={onRestore} className="underline underline-offset-2 hover:no-underline">Resume</button>
      <button onClick={onDismiss} className="text-primary-foreground/70 hover:text-primary-foreground">✕</button>
    </div>
  );
}
