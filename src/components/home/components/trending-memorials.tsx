import { MOCK_MEMORIALS } from "@/data/home/mock-data";
import { MemorialCard } from "./memorial-card";

export const TrendingMemorials = () => {
  // Simulate trending by taking the first 2 or sorting differently
  const trending = [...MOCK_MEMORIALS].reverse().slice(0, 2);

  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4 md:px-8">
        <div className="mb-12 text-center max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Trending Today
          </h2>
          <p className="text-base text-muted-foreground">
            Memorials that are receiving an outpouring of love and tributes right now.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {trending.map((memorial) => (
            <MemorialCard key={memorial.id} memorial={memorial} />
          ))}
        </div>
      </div>
    </section>
  );
};
