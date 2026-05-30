import { Button } from "@/components/ui/button";
import { Check, LayoutTemplate, Users, Clock, Plus, Settings2 } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

export const ProductShowcase = () => {
  return (
    <section id="features" className="py-24 bg-background overflow-hidden">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Text Column */}
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                A Sacred Space, <br /> Built for Families.
              </h2>
              <p className="text-base text-muted-foreground">
                Tribute provides an intuitive dashboard to manage themes, moderate stories, and collaborate with family members to build the perfect digital monument.
              </p>
            </div>

            <ul className="space-y-5">
              {[
                "Beautiful, customizable premium themes.",
                "Collaborative admin roles for family members.",
                "Infinite scroll timelines for life events.",
                "Private and public visibility controls."
              ].map((feature, i) => (
                <li key={i} className="flex items-center gap-3">
                  <div className="size-5 rounded-full bg-primary text-primary-foreground flex items-center justify-center shrink-0">
                    <Check className="size-3" />
                  </div>
                  <span className="text-foreground font-medium text-sm">{feature}</span>
                </li>
              ))}
            </ul>

            <Button size="lg" className="mt-4 px-8">
              See How It Works
            </Button>
          </div>

          {/* Right Showcase Column with Shadcn Carousel */}
          <div className="w-full relative">
            <Carousel className="w-full shadow-2xl rounded-2xl overflow-hidden border border-border bg-card">

              {/* App Window Top Bar */}
              <div className="h-12 border-b border-border bg-muted/30 flex items-center px-4 gap-2 relative z-10">
                <div className="w-3 h-3 rounded-full bg-red-400/80" />
                <div className="w-3 h-3 rounded-full bg-amber-400/80" />
                <div className="w-3 h-3 rounded-full bg-emerald-400/80" />
                <div className="mx-auto bg-background border border-border rounded-md px-16 py-1.5 text-[10px] text-muted-foreground shadow-sm hidden sm:block">
                  tribute.com/dashboard
                </div>
              </div>

              <div className="relative bg-muted/10 h-[450px]">
                <CarouselContent className="h-full ml-0">

                  {/* Slide 1: Theme Editor Mockup */}
                  <CarouselItem className="pl-0 h-full">
                    <div className="w-full h-full bg-background flex flex-col justify-center p-8 md:p-12 space-y-8">
                      <div className="flex items-center gap-3 border-b border-border pb-4">
                        <div className="p-2 bg-primary/10 rounded-lg text-primary">
                          <LayoutTemplate className="w-6 h-6" />
                        </div>
                        <h3 className="font-semibold text-xl">Theme Editor</h3>
                      </div>
                      <div className="space-y-6">
                        <div className="space-y-3">
                          <div className="text-sm font-medium">Typography</div>
                          <div className="flex gap-3">
                            <div className="flex-1 border border-primary ring-1 ring-primary rounded-lg p-4 text-center font-serif text-xl bg-primary/5">Playfair</div>
                            <div className="flex-1 border border-border rounded-lg p-4 text-center font-sans text-xl text-muted-foreground">Inter</div>
                          </div>
                        </div>
                        <div className="space-y-3">
                          <div className="text-sm font-medium">Color Palette</div>
                          <div className="flex gap-4">
                            <div className="w-10 h-10 rounded-full bg-slate-900 ring-2 ring-offset-2 ring-primary" />
                            <div className="w-10 h-10 rounded-full bg-stone-100 border border-border" />
                            <div className="w-10 h-10 rounded-full bg-rose-50 border border-border" />
                            <div className="w-10 h-10 rounded-full bg-sky-50 border border-border" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </CarouselItem>

                  {/* Slide 2: Co-Admins Mockup */}
                  <CarouselItem className="pl-0 h-full">
                    <div className="w-full h-full bg-background flex flex-col justify-center p-8 md:p-12 space-y-8">
                      <div className="flex items-center justify-between border-b border-border pb-4">
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-emerald-500/10 rounded-lg text-emerald-600">
                            <Users className="w-6 h-6" />
                          </div>
                          <h3 className="font-semibold text-xl">Co-Admins</h3>
                        </div>
                        <Button variant="outline" size="sm" className="gap-2">
                          <Plus className="w-4 h-4" /> Invite Member
                        </Button>
                      </div>
                      <div className="space-y-5">
                        {[
                          { name: "Michael T.", role: "Owner", color: "bg-blue-100 text-blue-700" },
                          { name: "Sarah J.", role: "Admin", color: "bg-emerald-100 text-emerald-700" },
                          { name: "David L.", role: "Editor", color: "bg-amber-100 text-amber-700" }
                        ].map((user, i) => (
                          <div key={i} className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                              <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold ${user.color}`}>
                                {user.name.charAt(0)}
                              </div>
                              <span className="font-medium text-lg">{user.name}</span>
                            </div>
                            <span className="text-sm text-muted-foreground px-3 py-1.5 bg-muted rounded-md">{user.role}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </CarouselItem>

                  {/* Slide 3: Timeline Mockup */}
                  <CarouselItem className="pl-0 h-full">
                    <div className="w-full h-full bg-background flex flex-col justify-center p-8 md:p-12 space-y-8">
                      <div className="flex items-center justify-between border-b border-border pb-4">
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-indigo-500/10 rounded-lg text-indigo-600">
                            <Clock className="w-6 h-6" />
                          </div>
                          <h3 className="font-semibold text-xl">Timeline Editor</h3>
                        </div>
                        <Settings2 className="w-5 h-5 text-muted-foreground" />
                      </div>
                      <div className="relative pl-8 space-y-8 border-l-2 border-muted ml-3">
                        <div className="relative">
                          <div className="absolute -left-[41px] w-5 h-5 rounded-full bg-primary ring-4 ring-background" />
                          <div className="text-sm text-muted-foreground mb-1">1985</div>
                          <div className="font-medium text-lg">Graduated University</div>
                          <div className="w-full h-16 bg-muted rounded-lg mt-3 border border-border/50" />
                        </div>
                        <div className="relative">
                          <div className="absolute -left-[41px] w-5 h-5 rounded-full bg-border ring-4 ring-background" />
                          <div className="text-sm text-muted-foreground mb-1">1988</div>
                          <div className="font-medium text-lg">Married to Sarah</div>
                        </div>
                      </div>
                    </div>
                  </CarouselItem>
                </CarouselContent>

                {/* Carousel Controls - Overlaying the content */}
                <div className="absolute bottom-6 right-8 flex items-center gap-4">
                  <CarouselPrevious className="relative translate-x-0 translate-y-0 h-10 w-10 left-auto right-auto top-auto border-border bg-background shadow-sm" />
                  <CarouselNext className="relative translate-x-0 translate-y-0 h-10 w-10 left-auto right-auto top-auto border-border bg-background shadow-sm" />
                </div>
              </div>
            </Carousel>
          </div>
        </div>
      </div>
    </section>
  );
};
