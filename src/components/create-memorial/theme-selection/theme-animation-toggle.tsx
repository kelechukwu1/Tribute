import { Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

interface ThemeAnimationToggleProps {
  enabled: boolean;
  onToggle: (enabled: boolean) => void;
  disabled?: boolean;
}

export function ThemeAnimationToggle({ enabled, onToggle, disabled = false }: ThemeAnimationToggleProps) {
  return (
    <div className="bg-muted/30 rounded-2xl p-4 sm:p-5 border border-border/40 flex items-center justify-between">
      <div className="flex items-start gap-4">
        <div className="bg-background p-2.5 rounded-xl shadow-sm border border-border/50 hidden sm:block">
          <Sparkles className="w-5 h-5 text-amber-500" />
        </div>
        <div>
          <h3 className="text-foreground font-medium text-base">
            Theme Animations
          </h3>
          <p className="text-sm text-muted-foreground mt-0.5">
            Enable subtle motion and particles
          </p>
        </div>
      </div>

      <button
        type="button"
        disabled={disabled}
        onClick={() => onToggle(!enabled)}
        className={cn(
          "relative w-12 h-7 rounded-full transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 shrink-0",
          enabled ? "bg-green-500" : "bg-muted-foreground/30",
          disabled && "opacity-50 cursor-not-allowed"
        )}
      >
        <span
          className={cn(
            "absolute top-[2px] left-[2px] w-6 h-6 bg-white rounded-full shadow-sm transition-transform duration-300",
            enabled && "translate-x-5"
          )}
          style={{ transitionTimingFunction: "cubic-bezier(0.175, 0.885, 0.32, 1.275)" }}
        />
      </button>
    </div>
  );
}
