"use client";

import { cn } from "@/lib/utils";
import { Sparkles } from "lucide-react";

interface ThemeAnimationToggleProps {
  enabled: boolean;
  onToggle: (enabled: boolean) => void;
  disabled?: boolean;
}

export function ThemeAnimationToggle({ enabled, onToggle, disabled = false }: ThemeAnimationToggleProps) {
  return (
    <div className="flex items-center gap-2" title="Controls animated effects like image parallax and fade transitions on the memorial page.">
      <Sparkles className={cn("w-3.5 h-3.5 transition-colors", enabled ? "text-primary" : "text-slate-400")} />
      <span className="text-xs text-slate-700 font-medium select-none">
        {enabled ? "Motion: On" : "Motion: Off"}
      </span>
      <button
        type="button"
        role="switch"
        aria-checked={enabled}
        aria-label="Toggle theme motion"
        disabled={disabled}
        onClick={() => onToggle(!enabled)}
        className={cn(
          "relative w-8 h-4 rounded-full transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40",
          enabled ? "bg-primary" : "bg-slate-300",
          disabled && "opacity-40 cursor-not-allowed"
        )}
      >
        <span
          className={cn(
            "absolute top-[2px] left-[2px] w-3 h-3 rounded-full shadow-sm transition-all duration-300 bg-white",
            enabled ? "translate-x-4" : "translate-x-0"
          )}
        />
      </button>
    </div>
  );
}
