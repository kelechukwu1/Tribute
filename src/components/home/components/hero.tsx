import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";

export const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-20">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-muted/50 to-background -z-10" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl -z-10" />

      <div className="container mx-auto px-4 md:px-8 text-center flex flex-col items-center">
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-foreground max-w-4xl mb-6">
          Preserve Their Legacy, <br className="hidden md:block" />
          <span className="text-primary">Forever.</span>
        </h1>

        <p className="text-base text-muted-foreground max-w-2xl mb-12">
          Create a beautiful, lasting digital memorial to celebrate the life,
          stories, and memories of your loved ones. Share their legacy with
          family and friends across the globe.
        </p>

        {/* Search Bar */}
        <div className="w-full max-w-2xl bg-background border border-border rounded-full p-2 flex items-center shadow-sm hover:shadow-md transition-shadow mb-10">
          <div className="pl-4 text-muted-foreground">
            <Search className="w-5 h-5" />
          </div>
          <input
            type="text"
            placeholder="Search for a memorial..."
            className="flex-1 bg-transparent border-none outline-none px-4 py-2 text-foreground placeholder:text-muted-foreground"
            aria-label="Search for a memorial"
          />
          <Button className="rounded-full px-8">Find</Button>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <Button size="lg" className="w-full sm:w-auto text-base">
            Create a Tribute
          </Button>
          <Button size="lg" variant="outline" className="w-full sm:w-auto text-base">
            Explore Memorials
          </Button>
        </div>
      </div>
    </section>
  );
};
