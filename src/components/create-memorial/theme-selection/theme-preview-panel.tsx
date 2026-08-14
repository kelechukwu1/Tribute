import { Theme } from "./theme-data";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Image as ImageIcon } from "lucide-react";

interface ThemePreviewPanelProps {
  theme: Theme | null;
  isAnimatedSettingEnabled: boolean;
  memorialName: string;
}

export function ThemePreviewPanel({ theme, isAnimatedSettingEnabled, memorialName }: ThemePreviewPanelProps) {
  if (!theme) {
    return (
      <div className="w-full h-[400px] rounded-3xl border-2 border-dashed border-border/60 bg-muted/20 flex flex-col items-center justify-center text-muted-foreground transition-all duration-500">
        <ImageIcon className="w-12 h-12 mb-4 opacity-20" />
        <p className="font-medium">Select a theme to preview</p>
      </div>
    );
  }

  const showAnimations = theme.isAnimated && isAnimatedSettingEnabled;

  return (
    <div className="relative w-full h-[400px] rounded-3xl overflow-hidden shadow-2xl transition-all duration-700 isolate border border-black/5">
      <AnimatePresence mode="wait">
        <motion.div
          key={theme.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          className="absolute inset-0 w-full h-full"
        >
          {/* Background Image / Gradient */}
          <div
            className="absolute inset-0 bg-cover bg-center transition-transform duration-[20s] ease-linear"
            style={{ 
              backgroundImage: `url(${theme.coverImage})`,
              transform: showAnimations ? "scale(1.1)" : "scale(1)"
            }}
          />
          
          {/* Gradients */}
          <div className={cn("absolute inset-0 bg-gradient-to-br opacity-60 mix-blend-multiply", theme.gradient)} />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/10" />

          {/* Simulated Particles if Animated */}
          {showAnimations && (
            <div className="absolute inset-0 overflow-hidden pointer-events-none mix-blend-screen opacity-40">
              {/* CSS particles could be implemented here. For now, simple floating orbs */}
              <motion.div
                animate={{ y: [0, -20, 0], x: [0, 10, 0], opacity: [0.3, 0.6, 0.3] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-1/4 left-1/4 w-32 h-32 rounded-full blur-3xl"
                style={{ backgroundColor: theme.accentColor }}
              />
              <motion.div
                animate={{ y: [0, 30, 0], x: [0, -15, 0], opacity: [0.2, 0.5, 0.2] }}
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute bottom-1/3 right-1/4 w-40 h-40 rounded-full blur-3xl"
                style={{ backgroundColor: theme.accentColor }}
              />
            </div>
          )}

          {/* Content Mockup */}
          <div className="relative z-10 h-full flex flex-col">
            {/* Header Mock */}
            <div className="w-full flex justify-between items-center p-6 opacity-60">
              <div className="w-24 h-4 bg-white/20 rounded-full backdrop-blur-md" />
              <div className="flex gap-3">
                <div className="w-8 h-4 bg-white/20 rounded-full backdrop-blur-md" />
                <div className="w-8 h-4 bg-white/20 rounded-full backdrop-blur-md" />
              </div>
            </div>

            {/* Main Content Mock */}
            <div className="flex-1 flex flex-col items-center justify-center px-8 text-center pb-12">
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.6 }}
              >
                <p className="text-white/70 font-medium tracking-widest uppercase text-xs mb-4">
                  In Loving Memory
                </p>
                <h2 className="text-4xl md:text-5xl font-serif text-white font-bold drop-shadow-lg mb-6 leading-tight">
                  {memorialName}
                </h2>
                <div className="w-16 h-0.5 mx-auto bg-white/40 mb-6" />
                <p className="text-white/80 max-w-md mx-auto text-sm leading-relaxed line-clamp-3">
                  A beautiful soul who brought joy and light into our lives. This space is dedicated to celebrating the memories we shared.
                </p>
              </motion.div>
            </div>
            
            {/* Bottom Nav Mock */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-4 bg-black/30 backdrop-blur-md px-6 py-3 rounded-full border border-white/10">
              <div className="w-12 h-1 bg-white/80 rounded-full" />
              <div className="w-12 h-1 bg-white/30 rounded-full" />
              <div className="w-12 h-1 bg-white/30 rounded-full" />
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
      
      {/* Absolute Badges over the panel */}
      <div className="absolute top-4 left-4 z-20 flex gap-2">
         <div className="bg-black/50 backdrop-blur-md text-white text-xs px-3 py-1.5 rounded-full border border-white/10 shadow-lg font-medium flex items-center gap-1.5">
           Live Preview
         </div>
      </div>
    </div>
  );
}
