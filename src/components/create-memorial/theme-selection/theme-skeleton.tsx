export function ThemeSkeleton() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
      {[1, 2, 3, 4, 5, 6].map((i) => (
        <div key={i} className="flex flex-col rounded-2xl overflow-hidden border border-border/40 bg-white/50 animate-pulse">
          <div className="h-[200px] bg-muted/60" />
          <div className="p-4 flex justify-between items-center bg-white">
            <div className="space-y-2">
              <div className="h-4 w-24 bg-muted/80 rounded" />
              <div className="h-3 w-16 bg-muted/60 rounded" />
            </div>
            <div className="w-6 h-6 rounded-full bg-muted/60" />
          </div>
        </div>
      ))}
    </div>
  );
}
