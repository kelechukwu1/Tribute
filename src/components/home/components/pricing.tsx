import { MOCK_PRICING } from "@/data/home/mock-data";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export const Pricing = () => {
  return (
    <section id="pricing" className="py-24 bg-background">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Simple, Transparent Pricing
          </h2>
          <p className="text-base text-muted-foreground">
            Choose a plan that best honors their legacy. Start for free, upgrade when you need more space.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {MOCK_PRICING.map((plan) => (
            <Card
              key={plan.id}
              className={cn(
                "relative flex flex-col h-full",
                plan.recommended ? "border-primary shadow-xl scale-100 md:scale-105 z-10" : "border-border shadow-sm"
              )}
            >
              {plan.recommended && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
                  <Badge className="bg-primary text-primary-foreground px-4 py-1 text-sm font-semibold rounded-full border-none shadow-sm">
                    Most Popular
                  </Badge>
                </div>
              )}

              <CardHeader className="text-center pb-8 pt-8">
                <CardTitle className="text-2xl mb-2">{plan.name}</CardTitle>
                <CardDescription className="text-base min-h-[48px]">{plan.description}</CardDescription>
                <div className="mt-6 flex items-baseline justify-center gap-1">
                  <span className="text-5xl font-extrabold tracking-tight">${plan.price}</span>
                  <span className="text-muted-foreground font-medium">
                    {plan.price === 0 ? "forever" : `/${plan.interval}`}
                  </span>
                </div>
              </CardHeader>

              <CardContent className="flex-1">
                <ul className="space-y-4">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                      <span className="text-foreground font-medium">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>

              <CardFooter className="pt-8">
                <Button
                  className="w-full text-base py-6"
                  variant={plan.recommended ? "default" : "outline"}
                >
                  {plan.price === 0 ? "Get Started for Free" : "Choose Plan"}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
