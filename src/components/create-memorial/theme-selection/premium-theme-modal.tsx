"use client";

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
  onFallbackFree?: () => void;
}

export function PremiumThemeModal({
  isOpen,
  onClose,
  theme,
  onUpgrade,
  onFallbackFree,
}: PremiumThemeModalProps) {
  if (!theme) return null;

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-[440px] overflow-hidden p-0 border border-white/10 shadow-2xl rounded-3xl bg-[#0d0c0b] text-stone-100">
        <div className="relative h-44 w-full">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${theme.coverImage})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0d0c0b] via-[#0d0c0b]/50 to-transparent" />
          <div className="absolute bottom-3 left-6 flex items-center gap-2">
            <div className="bg-amber-500/20 backdrop-blur-md p-2 rounded-xl border border-amber-500/30">
              <Crown className="w-5 h-5 text-amber-300" />
            </div>
            <div>
              <p className="text-white/60 text-[10px] font-semibold uppercase tracking-wider">
                Premium Theme Selected
              </p>
              <h3 className="text-white font-serif text-xl font-bold">{theme.name}</h3>
            </div>
          </div>
        </div>

        <div className="p-6 pt-4 space-y-4">
          <DialogHeader>
            <DialogTitle className="text-xl font-serif text-white">
              Unlock {theme.name}
            </DialogTitle>
            <DialogDescription className="text-sm text-stone-400 mt-1">
              Your selected theme <span className="font-semibold text-stone-200">{theme.name}</span> is saved to your draft. Upgrade to Premium to publish with this theme.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-2.5 pt-2">
            {[
              "Full access to all premium & motion themes",
              "High-resolution unlimited photo uploads",
              "Custom subdomain & advanced privacy controls",
              "Priority family support",
            ].map((benefit, i) => (
              <div key={i} className="flex items-center gap-2.5 text-xs text-stone-300">
                <div className="p-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400">
                  <Check className="w-3 h-3" />
                </div>
                <span>{benefit}</span>
              </div>
            ))}
          </div>

          <div className="pt-4 flex flex-col gap-2.5">
            <Button
              onClick={onUpgrade}
              className="w-full bg-white hover:bg-stone-100 text-stone-950 font-semibold rounded-xl py-5 text-sm shadow-md"
            >
              <Sparkles className="w-4 h-4 mr-2 text-amber-600" />
              Upgrade to Premium Plan
            </Button>
            
            {onFallbackFree ? (
              <Button
                variant="ghost"
                onClick={onFallbackFree}
                className="w-full text-stone-400 hover:text-white text-xs"
              >
                Use free theme instead
              </Button>
            ) : (
              <Button
                variant="ghost"
                onClick={onClose}
                className="w-full text-stone-400 hover:text-white text-xs"
              >
                Keep editing draft
              </Button>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
