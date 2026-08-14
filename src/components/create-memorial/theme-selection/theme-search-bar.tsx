import { Search, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useThemeSelectionStore } from "@/stores/create-memorial/theme.store";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

export function ThemeSearchBar() {
  const { searchTerm, setSearchTerm } = useThemeSelectionStore();
  const [localSearch, setLocalSearch] = useState(searchTerm);

  useEffect(() => {
    const timer = setTimeout(() => {
      setSearchTerm(localSearch);
    }, 300);
    return () => clearTimeout(timer);
  }, [localSearch, setSearchTerm]);

  return (
    <div className="relative w-full sm:max-w-xs">
      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
        <Search className="h-4 w-4 text-muted-foreground/70" />
      </div>
      <Input
        type="text"
        placeholder="Search themes..."
        value={localSearch}
        onChange={(e) => setLocalSearch(e.target.value)}
        className="pl-10 pr-10 w-full bg-muted/30 backdrop-blur-sm border-border/40 shadow-none focus-visible:ring-1 focus-visible:ring-foreground/20 rounded-full h-10"
      />
      {localSearch && (
        <button
          onClick={() => setLocalSearch("")}
          className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-muted-foreground hover:text-foreground transition-colors"
          aria-label="Clear search"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}
