"use client";

import { useState, useMemo } from "react";
import { useWizardStore } from "@/stores/create-memorial/wizard.store";
import { useThemeSelectionStore } from "@/stores/create-memorial/theme.store";
import { THEMES, Theme, THEME_CATEGORIES } from "./theme-data";
import { ThemeCard } from "./theme-card";
import { PremiumThemeModal } from "./premium-theme-modal";
import { ChevronDown, Flame, ArrowRight, UserPlus, Share2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

// ─── Completion Modal ──────────────────────────────────────────────────────────

interface CompletionModalProps {
  isOpen: boolean;
  firstName: string;
  subdomainSlug?: string;
  onGetStarted: () => void;
}

function fireConfetti() {
  if (typeof window === "undefined") return;
  const defaults = { startVelocity: 20, spread: 360, ticks: 60, zIndex: 9999 };
  const randomInRange = (min: number, max: number) =>
    Math.random() * (max - min) + min;
  setTimeout(() => {
    import("canvas-confetti").then(({ default: confetti }) => {
      confetti({
        ...defaults,
        particleCount: 60,
        origin: { x: randomInRange(0.2, 0.4), y: 0.4 },
        colors: ["#b45309", "#d97706", "#fbbf24", "#ffffff"],
      });
      confetti({
        ...defaults,
        particleCount: 60,
        origin: { x: randomInRange(0.6, 0.8), y: 0.4 },
        colors: ["#b45309", "#d97706", "#fbbf24", "#ffffff"],
      });
    });
  }, 300);
}

function CompletionModal({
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
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ backdropFilter: "blur(2px)", background: "rgba(0,0,0,0.35)" }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.88, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 16 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="bg-white/96 backdrop-blur-sm rounded-2xl shadow-2xl border border-white/60 p-8 sm:p-12 max-w-md w-full text-center"
          >
            {/* Icon */}
            <div className="flex items-center justify-center w-16 h-16 mx-auto mb-5 rounded-full bg-primary/10 border-2 border-primary/20">
              <Flame className="w-8 h-8 text-primary" />
            </div>

            {/* Heading */}
            <h2 className="text-2xl font-bold font-serif text-foreground mb-2">
              {firstName}&apos;s online memorial is ready
            </h2>
            <p className="text-sm text-muted-foreground mb-8 leading-relaxed">
              You can begin adding photos and memories, and invite others to join
              in creating a meaningful tribute.
            </p>

            {/* Primary CTA */}
            <Button
              onClick={onGetStarted}
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground mb-4"
              size="lg"
            >
              Get started
              <ArrowRight className="w-4 h-4 ml-1" />
            </Button>

            {/* Secondary actions */}
            <div className="grid grid-cols-2 gap-3">
              <Button
                variant="outline"
                className="flex items-center gap-2 text-sm"
                onClick={() => {
                  /* TODO: open invite modal */
                }}
              >
                <UserPlus className="w-4 h-4" />
                Invite family
              </Button>
              <Button
                variant="outline"
                className="flex items-center gap-2 text-sm"
                onClick={() => {
                  if (navigator.share) {
                    navigator.share({
                      title: `${firstName}'s Memorial`,
                      url: `https://${subdomainSlug}.tribute.com`,
                    });
                  }
                }}
              >
                <Share2 className="w-4 h-4" />
                Share
              </Button>
            </div>

            {/* URL */}
            {subdomainSlug && (
              <p className="mt-6 text-xs text-muted-foreground">
                Your memorial is live at{" "}
                <span className="font-medium text-primary">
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

// ─── Main Theme Selector Page ──────────────────────────────────────────────────

export function ThemeSelectorPage() {
  const { formData, updateFormData, clearDraft } = useWizardStore();
  const {
    selectedCategory,
    setCategory,
    searchTerm,
    previewThemeId,
    setPreviewTheme,
  } = useThemeSelectionStore();

  const router = useRouter();

  const [premiumModalOpen, setPremiumModalOpen] = useState(false);
  const [attemptedPremiumTheme, setAttemptedPremiumTheme] =
    useState<Theme | null>(null);
  const [completionOpen, setCompletionOpen] = useState(false);

  const selectedThemeId = formData.theme?.themeId ?? "";
  const isAnimatedSettingEnabled = formData.theme?.animated ?? true;

  const userPlan = formData.subscription?.plan ?? "basic";
  const isPremiumUser = userPlan === "premium" || userPlan === "lifetime";

  const firstName =
    formData.personalDetails?.firstName ?? "Your Loved One";
  const subdomainSlug = formData.personalDetails?.subdomain;

  const fullName =
    [formData.personalDetails?.firstName, formData.personalDetails?.lastName]
      .filter(Boolean)
      .join(" ") || "Your Loved One";

  // Active theme (for preview: hover > selected > default)
  const activeThemeId = previewThemeId ?? selectedThemeId;
  const activeTheme = useMemo(
    () => THEMES.find((t) => t.id === activeThemeId) ?? null,
    [activeThemeId]
  );

  // Filtering
  const filteredThemes = useMemo(() => {
    return THEMES.filter((theme) => {
      const matchesCategory =
        selectedCategory === "All Themes" ||
        theme.category === selectedCategory;
      const matchesSearch =
        theme.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        theme.category.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchTerm]);

  // Handlers
  const handleSelectTheme = (theme: Theme) => {
    if (theme.isPremium && !isPremiumUser) {
      setAttemptedPremiumTheme(theme);
      setPremiumModalOpen(true);
      setPreviewTheme(theme.id);
      return;
    }
    updateFormData("theme", { themeId: theme.id });
  };

  const handleSaveAndContinue = () => {
    if (selectedThemeId) {
      fireConfetti();
      setCompletionOpen(true);
    }
  };

  const handleGetStarted = () => {
    clearDraft();
    router.push(`/memorial/${subdomainSlug}/dashboard`);
  };

  const handleHoverTheme = (theme: Theme | null) => {
    setPreviewTheme(theme ? theme.id : null);
  };

  const handleToggleAnimation = (enabled: boolean) => {
    updateFormData("theme", { animated: enabled });
  };

  const handleUpgradeNavigation = () => {
    setPremiumModalOpen(false);
    console.log("Navigating to upgrade options...");
  };

  return (
    <div className="relative w-full h-[100dvh] overflow-hidden bg-stone-950 text-white flex flex-col font-sans">
      {/* Premium Theme Modal */}
      <PremiumThemeModal
        isOpen={premiumModalOpen}
        onClose={() => setPremiumModalOpen(false)}
        theme={attemptedPremiumTheme}
        onUpgrade={handleUpgradeNavigation}
      />

      {/* Completion Modal — shown after theme is saved */}
      <CompletionModal
        isOpen={completionOpen}
        firstName={firstName}
        subdomainSlug={subdomainSlug}
        onGetStarted={handleGetStarted}
      />

      {/* Top Navbar — no back button on final step */}
      <div className="absolute top-0 inset-x-0 z-30 flex items-center justify-center p-4 sm:p-6 bg-gradient-to-b from-black/60 to-transparent pointer-events-none">
        <div className="font-serif text-2xl font-bold tracking-tight text-white/90 drop-shadow-lg">
          Tribute
        </div>
      </div>

      {/* Main Background Area — simulates the dashboard behind the picker */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="wait">
          {activeTheme ? (
            <motion.div
              key={activeTheme.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8 }}
              className="absolute inset-0"
            >
              <div
                className="absolute inset-0 bg-cover bg-center transition-all duration-[20s] ease-linear"
                style={{
                  backgroundImage: `url(${activeTheme.coverImage})`,
                  transform:
                    isAnimatedSettingEnabled && activeTheme.isAnimated
                      ? "scale(1.05)"
                      : "scale(1)",
                }}
              />
              <div
                className={cn(
                  "absolute inset-0 bg-gradient-to-br opacity-60 mix-blend-multiply",
                  activeTheme.gradient
                )}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

              {/* Simulated Memorial Content */}
              <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center pb-64">
                <span className="text-white/80 uppercase tracking-[0.25em] text-xs sm:text-sm font-bold mb-6 drop-shadow-md">
                  In Loving Memory
                </span>
                <h1 className="text-5xl sm:text-6xl md:text-7xl font-serif font-medium tracking-tight mb-8 text-white drop-shadow-lg">
                  {fullName}
                </h1>
                <p className="max-w-2xl text-white/90 text-lg md:text-xl font-serif italic leading-relaxed drop-shadow-md">
                  &ldquo;A beautiful soul who brought joy and light into our
                  lives. This space is dedicated to celebrating the memories we
                  shared.&rdquo;
                </p>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="empty-state"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex flex-col items-center justify-center text-center p-6 pb-64 bg-gradient-to-b from-[#1a1a1a] to-[#0a0a0a]"
            >
              <h2 className="text-3xl md:text-4xl font-serif font-medium text-white/90">
                Please choose a theme for {fullName}&apos;s website
              </h2>
              <p className="mt-4 text-white/50 italic font-serif text-lg">
                (You can change it later)
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Fixed Bottom Dock — centered with constrained max-width */}
      <div className="absolute bottom-0 inset-x-0 z-20 flex justify-center pointer-events-none">
        <div
          className={cn(
            "w-full max-w-5xl mx-4 sm:mx-6",
            "bg-[#1c1c1c]/95 backdrop-blur-md border border-white/10 shadow-2xl",
            "flex flex-col max-h-[52dvh]",
            "rounded-t-3xl pointer-events-auto"
          )}
        >
          {/* Controls Row */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between px-5 py-3 border-b border-white/5 gap-3 shrink-0">
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold tracking-[0.15em] text-white/50 uppercase">
                Select Category:
              </span>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="outline"
                    className="bg-[#2a2a2a] border-white/10 text-white hover:bg-[#333] hover:text-white rounded-md px-4 h-9"
                  >
                    {selectedCategory}
                    <ChevronDown className="ml-2 h-4 w-4 text-white/50" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-48 bg-[#2a2a2a] border-white/10 text-white rounded-xl shadow-2xl">
                  {THEME_CATEGORIES.map((cat) => (
                    <DropdownMenuItem
                      key={cat}
                      onClick={() => setCategory(cat)}
                      className="hover:bg-white/10 focus:bg-white/10 cursor-pointer rounded-lg"
                    >
                      {cat}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            {/* Animation Toggle */}
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-white/70">
                Animation
              </span>
              <button
                type="button"
                onClick={() => handleToggleAnimation(!isAnimatedSettingEnabled)}
                className={cn(
                  "relative w-11 h-6 rounded-full transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400",
                  isAnimatedSettingEnabled ? "bg-blue-500" : "bg-white/20"
                )}
              >
                <span
                  className={cn(
                    "absolute top-[2px] left-[2px] w-5 h-5 bg-white rounded-full transition-transform duration-300",
                    isAnimatedSettingEnabled && "translate-x-5"
                  )}
                />
              </button>
            </div>
          </div>

          {/* Theme Horizontal Gallery */}
          <div className="px-5 py-4 overflow-x-auto flex gap-4 snap-x snap-mandatory scrollbar-thin scrollbar-thumb-white/20 scrollbar-track-transparent min-h-0 flex-1">
            {filteredThemes.map((theme) => (
              <div
                key={theme.id}
                className="snap-start shrink-0 w-[200px] md:w-[220px] flex flex-col"
              >
                <ThemeCard
                  theme={theme}
                  isSelected={selectedThemeId === theme.id}
                  onSelect={handleSelectTheme}
                  onHover={handleHoverTheme}
                />
                {selectedThemeId === theme.id && (
                  <div className="mt-3 animate-in fade-in slide-in-from-top-2 duration-300">
                    <Button
                      onClick={handleSaveAndContinue}
                      className="w-full bg-white text-black hover:bg-white/90 font-semibold shadow-[0_0_20px_rgba(255,255,255,0.3)] rounded-xl h-10 text-sm"
                    >
                      Save &amp; Continue
                    </Button>
                  </div>
                )}
              </div>
            ))}
            {filteredThemes.length === 0 && (
              <div className="w-full py-10 flex justify-center text-white/40 italic font-serif">
                No themes found in this category.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
