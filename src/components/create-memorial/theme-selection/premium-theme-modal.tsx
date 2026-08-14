import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Crown, Sparkles, Check } from "lucide-react";
import { Theme } from "./theme-data";

interface PremiumThemeModalProps {
  isOpen: boolean;
  onClose: () => void;
  theme: Theme | null;
  onUpgrade: () => void;
}

export function PremiumThemeModal({
  isOpen,
  onClose,
  theme,
  onUpgrade,
}: PremiumThemeModalProps) {
  if (!theme) return null;

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-[425px] overflow-hidden p-0 border-0 shadow-2xl rounded-3xl">
        <div className="relative h-48 w-full">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${theme.coverImage})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
          <div className="absolute bottom-4 left-6 flex items-center gap-2">
            <div className="bg-amber-500/20 backdrop-blur-md p-2 rounded-xl">
              <Crown className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <p className="text-white/80 text-xs font-medium uppercase tracking-wider">Premium Theme</p>
              <h3 className="text-white font-serif text-xl font-bold">{theme.name}</h3>
            </div>
          </div>
        </div>

        <div className="p-6 pt-5">
          <DialogHeader>
            <DialogTitle className="text-xl font-serif">Upgrade to Premium</DialogTitle>
            <DialogDescription className="text-base mt-2">
              The <span className="font-semibold text-foreground">{theme.name}</span> theme is exclusively available on our Premium or Lifetime plans.
            </DialogDescription>
          </DialogHeader>

          <div className="mt-6 space-y-3">
            {[
              "Access all premium and animated themes",
              "Unlimited high-resolution photo uploads",
              "Advanced privacy controls",
              "Priority customer support",
            ].map((benefit, i) => (
              <div key={i} className="flex items-start gap-3">
                <div className="mt-0.5 bg-primary/10 p-1 rounded-full">
                  <Check className="w-3.5 h-3.5 text-primary" />
                </div>
                <span className="text-sm text-slate-700 dark:text-slate-300">{benefit}</span>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-col gap-3">
            <Button
              onClick={onUpgrade}
              className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white shadow-lg shadow-amber-500/20 rounded-xl py-6 text-base font-semibold"
            >
              <Sparkles className="w-4 h-4 mr-2" />
              View Upgrade Options
            </Button>
            <Button
              variant="ghost"
              onClick={onClose}
              className="w-full text-muted-foreground hover:text-foreground"
            >
              Continue exploring
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
