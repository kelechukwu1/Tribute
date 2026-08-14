import { Theme } from "./theme-data";
import { cn } from "@/lib/utils";
import { Crown, Sparkles, Check } from "lucide-react";

interface ThemeCardProps {
  theme: Theme;
  isSelected: boolean;
  onSelect: (theme: Theme) => void;
  onHover: (theme: Theme | null) => void;
}

export function ThemeCard({ theme, isSelected, onSelect, onHover }: ThemeCardProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect(theme)}
      onMouseEnter={() => onHover(theme)}
      onMouseLeave={() => onHover(null)}
      className={cn(
        "group relative flex flex-col rounded-3xl overflow-hidden transition-all duration-500 ease-out text-left w-full",
        "bg-white/50 backdrop-blur-sm border border-border/40",
        "hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)] hover:-translate-y-1",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
        isSelected && "ring-2 ring-primary ring-offset-2 ring-offset-background"
      )}
    >
      {/* Cover Image Area */}
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-t-3xl border-b border-border/20">
        <div
          className={cn(
            "absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-105",
          )}
          style={{ backgroundImage: `url(${theme.coverImage})` }}
        />
        
        {/* Gradient Overlay for Text Readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        {/* Selection Indicator */}
        <div className={cn(
          "absolute top-4 right-4 z-20 flex items-center justify-center w-7 h-7 rounded-full shadow-sm transition-all duration-300",
          isSelected ? "bg-primary text-white" : "bg-white/30 text-transparent backdrop-blur-md opacity-0 group-hover:opacity-100 border border-white/50"
        )}>
          <Check className={cn("w-4 h-4 transition-colors", isSelected ? "text-white" : "text-transparent")} />
        </div>

        {/* Bottom Badges */}
        <div className="absolute bottom-4 left-4 z-20 flex gap-2 items-center">
          {theme.isPremium && (
            <div className="flex items-center gap-1.5 bg-background/95 backdrop-blur-md text-foreground px-2.5 py-1.5 rounded-md shadow-sm border border-border/50">
              <Crown className="w-3 h-3 text-amber-500" />
              <span className="text-[10px] font-semibold tracking-wide uppercase">Premium</span>
            </div>
          )}
          {theme.isAnimated && (
            <div className="flex items-center gap-1.5 bg-background/95 backdrop-blur-md text-foreground px-2.5 py-1.5 rounded-md shadow-sm border border-border/50">
              <Sparkles className="w-3 h-3 text-sky-500" />
              <span className="text-[10px] font-semibold tracking-wide uppercase">Animated</span>
            </div>
          )}
        </div>
      </div>

      {/* Content Area */}
      <div className="p-5">
        <h4 className="font-serif font-medium text-lg text-foreground transition-colors">
          {theme.name}
        </h4>
        <p className="text-sm text-muted-foreground mt-0.5">
          {theme.category}
        </p>
      </div>
    </button>
  );
}
