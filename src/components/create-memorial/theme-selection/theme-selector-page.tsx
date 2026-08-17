"use client";

import { useState, useMemo } from "react";
import { useWizardStore } from "@/stores/create-memorial/wizard.store";
import { useThemeSelectionStore } from "@/stores/create-memorial/theme.store";
import { THEMES, Theme } from "./theme-data";
import { ThemeCard } from "./theme-card";
import { ThemePreviewPanel } from "./theme-preview-panel";
import { ThemeCategoryTabs } from "./theme-category-tabs";
import { ThemeSearchBar } from "./theme-search-bar";
import { PremiumThemeModal } from "./premium-theme-modal";
import {
  Flame,
  ArrowRight,
  UserPlus,
  Share2,
  Sparkles,
  ChevronLeft,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { StepCard, StepHeader } from "../wizard-step-wrapper";

// ─── Confetti ──────────────────────────────────────────────────────────────────

function fireConfetti() {
  if (typeof window === "undefined") return;
  const defaults = { startVelocity: 18, spread: 360, ticks: 55, zIndex: 9999 };
  const rand = (min: number, max: number) => Math.random() * (max - min) + min;
  setTimeout(() => {
    import("canvas-confetti").then(({ default: confetti }) => {
      confetti({
        ...defaults,
        particleCount: 55,
        origin: { x: rand(0.2, 0.4), y: 0.45 },
        colors: ["#e7d5b3", "#c4a882", "#f5f0e8", "#ffffff"],
      });
      confetti({
        ...defaults,
        particleCount: 55,
        origin: { x: rand(0.6, 0.8), y: 0.45 },
        colors: ["#e7d5b3", "#c4a882", "#f5f0e8", "#ffffff"],
      });
    });
  }, 300);
}

// ─── Completion Modal ──────────────────────────────────────────────────────────

interface CompletionModalProps {
  isOpen: boolean;
  firstName: string;
  subdomainSlug?: string;
  onGetStarted: () => void;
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
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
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

// ─── Main Page ────────────────────────────────────────────────────────────────

export function ThemeSelectorPage() {
  const { formData, updateFormData, clearDraft, prevStep } = useWizardStore();
  const { selectedCategory, searchTerm } = useThemeSelectionStore();
  const router = useRouter();

  const [premiumModalOpen, setPremiumModalOpen] = useState(false);
  const [completionOpen, setCompletionOpen] = useState(false);

  const selectedThemeId = formData.theme?.themeId || THEMES[0].id;
  const isAnimatedSettingEnabled = formData.theme?.animated ?? true;
  const userPlan = formData.subscription?.plan ?? "basic";
  const isPremiumUser = userPlan === "premium" || userPlan === "lifetime";
  const firstName = formData.personalDetails?.firstName ?? "Your Loved One";
  const subdomainSlug = formData.personalDetails?.subdomain;
  const fullName =
    [formData.personalDetails?.firstName, formData.personalDetails?.lastName]
      .filter(Boolean)
      .join(" ") || "Justine Obiefuna";
  const birthYear = formData.lifeDates?.birthDate
    ? new Date(formData.lifeDates.birthDate).getFullYear().toString()
    : "1948";
  const deathYear = formData.lifeDates?.deathDate
    ? new Date(formData.lifeDates.deathDate).getFullYear().toString()
    : "2024";

  // Active theme is strictly the selected theme (no hover previewing)
  const activeTheme = useMemo(
    () => THEMES.find((t) => t.id === selectedThemeId) || THEMES[0],
    [selectedThemeId]
  );

  const filteredThemes = useMemo(() => {
    return THEMES.filter((theme) => {
      const matchesCategory =
        selectedCategory === "All Themes" || theme.category === selectedCategory;
      const matchesSearch =
        theme.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        theme.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
        theme.descriptor.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchTerm]);

  // Selection logic — press card to update selected theme and preview
  const handleSelectTheme = (theme: Theme) => {
    updateFormData("theme", { themeId: theme.id });
  };

  // Commitment gating at Continue CTA
  const handleSaveAndContinue = () => {
    if (activeTheme.isPremium && !isPremiumUser) {
      setPremiumModalOpen(true);
      return;
    }
    if (selectedThemeId) {
      fireConfetti();
      setCompletionOpen(true);
    }
  };

  const handleGetStarted = () => {
    clearDraft();
    router.push(`/memorial/${subdomainSlug || "justine-obiefuna"}/dashboard`);
  };

  const handleToggleAnimation = (enabled: boolean) => {
    updateFormData("theme", { animated: enabled });
  };

  const handleUpgradeNavigation = () => {
    setPremiumModalOpen(false);
    updateFormData("subscription", { plan: "premium" });
    fireConfetti();
    setCompletionOpen(true);
  };

  const handleFallbackFreeTheme = () => {
    setPremiumModalOpen(false);
    const firstFreeTheme = THEMES.find((t) => !t.isPremium) || THEMES[0];
    updateFormData("theme", { themeId: firstFreeTheme.id });
  };

  return (
    <>
      {/* Premium Commitment Gate Modal */}
      <PremiumThemeModal
        isOpen={premiumModalOpen}
        onClose={() => setPremiumModalOpen(false)}
        theme={activeTheme}
        onUpgrade={handleUpgradeNavigation}
        onFallbackFree={handleFallbackFreeTheme}
      />

      {/* Completion Modal */}
      <CompletionModal
        isOpen={completionOpen}
        firstName={firstName}
        subdomainSlug={subdomainSlug}
        onGetStarted={handleGetStarted}
      />

      {/* Content area — scrollable on mobile, padded for fixed footer */}
      <div className="pb-16">
        <StepCard className="p-4 sm:p-6 lg:p-6 bg-white border border-slate-200/80 shadow-xl rounded-2xl">
          {/* App Shell Standard Header */}
          <StepHeader
            title="Choose a theme that feels like them"
            description="Select a visual identity for the memorial website. You can preview and change themes anytime."
          />

          {/* Two-Column Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-start">
            {/* LEFT: Live Preview Mockup Panel */}
            <div className="lg:col-span-7 xl:col-span-7 flex flex-col">
              <div className="p-3 sm:p-4 rounded-2xl bg-slate-50 border border-slate-200/80 shadow-inner">
                <ThemePreviewPanel
                  theme={activeTheme}
                  isAnimatedSettingEnabled={isAnimatedSettingEnabled}
                  onToggleAnimation={handleToggleAnimation}
                  memorialName={fullName}
                  birthYear={birthYear}
                  deathYear={deathYear}
                />
              </div>
            </div>

            {/* RIGHT: Theme Browsing Catalog */}
            <div className="lg:col-span-5 xl:col-span-5 flex flex-col space-y-3">
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-sm font-semibold text-slate-800 tracking-tight">
                  Theme Gallery
                </h3>
                <ThemeSearchBar />
              </div>

              <ThemeCategoryTabs />

              {/* Theme Gallery Grid — scrollable on desktop via max-height */}
              <div className="pt-1">
                {filteredThemes.length > 0 ? (
                  <div className="grid grid-cols-2 gap-3 lg:max-h-[calc(100vh-320px)] lg:overflow-y-auto lg:pr-1 scrollbar-none">
                    {filteredThemes.map((theme) => (
                      <ThemeCard
                        key={theme.id}
                        theme={theme}
                        isSelected={selectedThemeId === theme.id}
                        onSelect={handleSelectTheme}
                        realName={fullName}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center py-16 text-center bg-slate-50 rounded-xl border border-slate-200/60 p-6">
                    <Sparkles className="w-6 h-6 text-slate-400 mb-2" />
                    <p className="text-sm text-slate-600 font-medium">No themes found</p>
                    <p className="text-xs text-slate-400 mt-1">Try a different search or filter</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </StepCard>
      </div>

      {/* ── Fixed Footer: Back / Continue — always at viewport bottom ── */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-slate-200 shadow-[0_-2px_12px_rgba(0,0,0,0.06)]">
        <div className="flex items-center justify-between max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={prevStep}
            className="gap-1.5 text-muted-foreground hover:text-foreground font-medium"
          >
            <ChevronLeft className="w-4 h-4" />
            Back
          </Button>
          <Button
            type="button"
            onClick={handleSaveAndContinue}
            className="min-w-[140px] bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-6 py-2.5 rounded-lg shadow-sm"
            size="lg"
          >
            Continue
          </Button>
        </div>
      </div>
    </>
  );
}
