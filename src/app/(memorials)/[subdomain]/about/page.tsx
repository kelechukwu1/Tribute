"use client";

import { ThemeSelector } from "@/components/create-memorial/theme-selection/theme-selector";
import { MemorialDashboard } from "@/components/create-memorial/theme-selection/memorial-dashboard";
import { useWizardStore } from "@/stores/create-memorial/wizard.store";
import { useThemeSelectionStore } from "@/stores/create-memorial/theme.store";
import { THEMES } from "@/components/create-memorial/theme-selection/theme-data";

export default function MemorialAboutPage() {
  const { formData } = useWizardStore();
  const { previewThemeId } = useThemeSelectionStore();

  const savedThemeId = formData.theme?.themeId || "";
  const activeThemeId = previewThemeId ?? (savedThemeId || null);
  const activeTheme = activeThemeId ? THEMES.find((t) => t.id === activeThemeId) ?? null : null;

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

  return (
    <>
      <ThemeSelector />

      {activeTheme ? (
        <MemorialDashboard
          theme={activeTheme}
          memorialName={fullName}
          birthYear={birthYear}
          deathYear={deathYear}
          isAnimated={formData.theme?.animated ?? true}
          isAdmin={true}
        />
      ) : (
        <div className="min-h-screen bg-[#1c1917]" />
      )}
    </>
  );
}
