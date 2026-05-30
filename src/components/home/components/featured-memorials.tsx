import { MOCK_MEMORIALS } from "@/data/home/mock-data";
import { MemorialCard } from "./memorial-card";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export const FeaturedMemorials = () => {
  // In a real app, this would fetch from a service based on a "featured" flag
  const featured = MOCK_MEMORIALS.slice(0, 3);

  return (
    <section id="featured" className="py-24 bg-background">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Featured Tributes
            </h2>
            <p className="text-base text-muted-foreground">
              Explore beautiful memorials created by families around the world.
              Each life is a unique story worth preserving.
            </p>
          </div>
          <Link href="/memorials">
            <Button variant="ghost" className="group">
              View All Memorials
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featured.map((memorial) => (
            <MemorialCard key={memorial.id} memorial={memorial} />
          ))}
        </div>
      </div>
    </section>
  );
};
