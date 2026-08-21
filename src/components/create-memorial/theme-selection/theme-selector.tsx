"use client";

import { useState, useMemo, useCallback } from "react";
import { useWizardStore } from "@/stores/create-memorial/wizard.store";
import { useThemeSelectionStore } from "@/stores/create-memorial/theme.store";
import { THEMES, Theme } from "./theme-data";
import { useTheme } from "./use-theme";
import { ThemeFilmstrip } from "./theme-filmstrip";
import { UnsavedSelectionModal } from "./unsaved-selection-modal";

export function ThemeSelector() {
  const { updateFormData } = useWizardStore();
  const { selectedCategory, setCategory, previewThemeId, setPreviewThemeId } = useThemeSelectionStore();
  const { hasChosenTheme, savedThemeId } = useTheme();

  const [filmstripOpen, setFilmstripOpen] = useState(true);
  const [unsavedModalOpen, setUnsavedModalOpen] = useState(false);
  const [pendingAction, setPendingAction] = useState<(() => void) | null>(null);

  const activeThemeId = previewThemeId ?? (savedThemeId || null);
  const isAnimatedSettingEnabled = useWizardStore((s) => s.formData.theme?.animated ?? true);
  const firstName = useWizardStore((s) => s.formData.personalDetails?.firstName ?? "Your Loved One");
  const fullName =
    [useWizardStore((s) => s.formData.personalDetails?.firstName), useWizardStore((s) => s.formData.personalDetails?.lastName)]
      .filter(Boolean)
      .join(" ") || "Justine Obiefuna";

  const filteredThemes = useMemo(() => {
    return THEMES.filter((theme) => {
      const matchesCategory =
        selectedCategory === "All Themes" || theme.category === selectedCategory;
      return matchesCategory;
    });
  }, [selectedCategory]);

  const handleSelectTheme = (theme: Theme) => {
    setPreviewThemeId(theme.id);
  };

  const handleSaveTheme = useCallback(() => {
    if (previewThemeId) {
      updateFormData("theme", { themeId: previewThemeId });
      setPreviewThemeId(null);
    }
  }, [previewThemeId, updateFormData, setPreviewThemeId]);

  const handleCloseFilmstrip = useCallback(() => {
    if (previewThemeId) {
      setUnsavedModalOpen(true);
      setPendingAction(() => () => {
        handleSaveTheme();
        setFilmstripOpen(false);
      });
    } else {
      setFilmstripOpen(false);
    }
  }, [previewThemeId, handleSaveTheme]);

  const handleToggleAnimation = (enabled: boolean) => {
    updateFormData("theme", { animated: enabled });
  };

  const handleConfirmSave = () => {
    if (pendingAction) {
      pendingAction();
      setPendingAction(null);
    }
    setUnsavedModalOpen(false);
  };

  const handleCancelModal = () => {
    setPendingAction(null);
    setUnsavedModalOpen(false);
  };

  const handleContentClick = useCallback(
    (e: React.MouseEvent) => {
      if (!previewThemeId) return;

      const target = e.target as HTMLElement;
      const filmstrip = document.querySelector("[data-theme-filmstrip]");
      if (filmstrip && filmstrip.contains(target)) return;

      setUnsavedModalOpen(true);
      setPendingAction(() => () => {
        handleSaveTheme();
        setFilmstripOpen(false);
      });
    },
    [previewThemeId, handleSaveTheme]
  );

  return (
    <>
      <UnsavedSelectionModal
        isOpen={unsavedModalOpen}
        onConfirmSave={handleConfirmSave}
        onCancel={handleCancelModal}
      />

      {!hasChosenTheme && !previewThemeId && (
        <div
          className="fixed inset-0 z-40 flex flex-col items-center pt-[180px] md:pt-[220px] pointer-events-none"
          onClick={handleContentClick}
        >
          <div className="absolute inset-0 bg-black/40" />
          <div className="relative z-10 text-center px-6">
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-white mb-2 drop-shadow-lg">
              Please choose a theme for {firstName}&apos;s website
            </h2>
            <p className="text-sm text-white/60">(You can change it later)</p>
          </div>
        </div>
      )}

      {filmstripOpen && (
        <ThemeFilmstrip
          themes={filteredThemes}
          selectedThemeId={activeThemeId}
          savedThemeId={savedThemeId || null}
          isAnimated={isAnimatedSettingEnabled}
          selectedCategory={selectedCategory}
          onCategoryChange={setCategory}
          onThemeSelect={handleSelectTheme}
          onSave={handleSaveTheme}
          onClose={handleCloseFilmstrip}
          onToggleAnimation={handleToggleAnimation}
          memorialName={fullName}
        />
      )}
    </>
  );
}
