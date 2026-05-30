import Image from "next/image";
import { MOCK_TESTIMONIALS } from "@/data/home/mock-data";
import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";

export const Testimonials = () => {
  return (
    <section id="testimonials" className="py-24 bg-primary/5">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Stories from Families
          </h2>
          <p className="text-base text-muted-foreground">
            See how Tribute is helping families across the globe preserve their
            most cherished memories.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {MOCK_TESTIMONIALS.map((testimonial) => (
            <Card key={testimonial.id} className="bg-card border-border shadow-sm h-full flex flex-col">
              <CardContent className="pt-8 flex-1 flex flex-col">
                <div className="flex items-center gap-1 mb-6">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-base font-medium text-foreground leading-relaxed italic flex-1">
                  &quot;{testimonial.content}&quot;
                </p>
                <div className="flex items-center gap-4 mt-8 pt-6 border-t border-border">
                  <div className="w-12 h-12 rounded-full overflow-hidden relative bg-muted">
                    <Image
                      src={testimonial.authorAvatar}
                      alt={testimonial.authorName}
                      fill
                      className="object-cover"
                      sizes="48px"
                    />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">{testimonial.authorName}</h4>
                    <p className="text-sm text-muted-foreground">{testimonial.authorRole}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
