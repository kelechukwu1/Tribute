"use client";

import { Flame, ArrowRight, UserPlus, Share2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";

interface CompletionModalProps {
  isOpen: boolean;
  firstName: string;
  subdomainSlug?: string;
  onGetStarted: () => void;
}

export function CompletionModal({
  isOpen,
  firstName,
  subdomainSlug,
  onGetStarted,
}: CompletionModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[60] flex items-center justify-center p-4"
          style={{ backdropFilter: "blur(8px)", background: "rgba(0,0,0,0.7)" }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 12 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="bg-white text-slate-900 border border-slate-200 rounded-3xl shadow-2xl p-8 sm:p-10 max-w-md w-full text-center"
          >
            <div className="flex items-center justify-center w-14 h-14 mx-auto mb-5 rounded-2xl bg-primary/10 border border-primary/20 text-primary">
              <Flame className="w-7 h-7" />
            </div>
            <h2 className="text-2xl font-serif font-bold text-foreground mb-2">
              {firstName}&apos;s memorial is ready
            </h2>
            <p className="text-sm text-muted-foreground mb-8 leading-relaxed">
              Begin adding photos and memories, and invite others to help create a meaningful tribute.
            </p>
            <Button
              onClick={onGetStarted}
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold mb-4 rounded-xl py-5 text-sm"
              size="lg"
            >
              Get started
              <ArrowRight className="w-4 h-4 ml-1.5" />
            </Button>
            <div className="grid grid-cols-2 gap-3">
              <Button
                variant="outline"
                className="flex items-center gap-2 text-xs border-border text-foreground hover:bg-accent rounded-xl"
                onClick={() => {}}
              >
                <UserPlus className="w-3.5 h-3.5" />
                Invite family
              </Button>
              <Button
                variant="outline"
                className="flex items-center gap-2 text-xs border-border text-foreground hover:bg-accent rounded-xl"
                onClick={() => {
                  if (navigator.share) {
                    navigator.share({
                      title: `${firstName}'s Memorial`,
                      url: `https://${subdomainSlug}.tribute.com`,
                    });
                  }
                }}
              >
                <Share2 className="w-3.5 h-3.5" />
                Share
              </Button>
            </div>
            {subdomainSlug && (
              <p className="mt-5 text-xs text-muted-foreground">
                Live at{" "}
                <span className="text-primary font-medium">
                  https://{subdomainSlug}.tribute.com
                </span>
              </p>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
