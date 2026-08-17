"use client";

import { Search, X } from "lucide-react";
import { useThemeSelectionStore } from "@/stores/create-memorial/theme.store";
import { useEffect, useState } from "react";

export function ThemeSearchBar() {
  const { searchTerm, setSearchTerm } = useThemeSelectionStore();
  const [localSearch, setLocalSearch] = useState(searchTerm);

  useEffect(() => {
    const timer = setTimeout(() => setSearchTerm(localSearch), 280);
    return () => clearTimeout(timer);
  }, [localSearch, setSearchTerm]);

  return (
    <div className="relative w-full max-w-[200px]">
      <div className="absolute inset-y-0 left-0 pl-2.5 flex items-center pointer-events-none">
        <Search className="h-3.5 w-3.5 text-slate-400" />
      </div>
      <input
        type="text"
        placeholder="Search themes…"
        value={localSearch}
        onChange={(e) => setLocalSearch(e.target.value)}
        className="w-full pl-8 pr-7 py-1.5 bg-slate-50 border border-slate-200 text-slate-800 placeholder:text-slate-400 rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-all"
      />
      {localSearch && (
        <button
          onClick={() => setLocalSearch("")}
          className="absolute inset-y-0 right-0 pr-2.5 flex items-center text-slate-400 hover:text-slate-600 transition-colors"
          aria-label="Clear search"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      )}
    </div>
  );
}
