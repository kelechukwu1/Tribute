import { Flower2, SearchX } from "lucide-react";

export function ThemeEmptyState({ searchTerm }: { searchTerm: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-center px-4">
      <div className="w-16 h-16 bg-muted/50 rounded-full flex items-center justify-center mb-4 border border-border/50">
        {searchTerm ? (
          <SearchX className="w-8 h-8 text-muted-foreground" />
        ) : (
          <Flower2 className="w-8 h-8 text-muted-foreground" />
        )}
      </div>
      <h3 className="text-lg font-semibold text-foreground mb-1">
        {searchTerm ? "No themes found" : "No themes in this category"}
      </h3>
      <p className="text-sm text-muted-foreground max-w-sm">
        {searchTerm
          ? `We couldn't find any themes matching "${searchTerm}". Try a different search term or category.`
          : "We don't have any themes in this category yet. Please check back later or explore other categories."}
      </p>
    </div>
  );
}
