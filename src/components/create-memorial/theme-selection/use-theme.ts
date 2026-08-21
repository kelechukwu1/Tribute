"use client";

import { useEffect, useMemo } from "react";
import { useWizardStore } from "@/stores/create-memorial/wizard.store";
import { useThemeSelectionStore } from "@/stores/create-memorial/theme.store";
import { THEMES } from "./theme-data";

export function useTheme() {
  const { formData } = useWizardStore();
  const { previewThemeId } = useThemeSelectionStore();

  const savedThemeId = formData.theme?.themeId || "";
  const hasChosenTheme = savedThemeId !== "";
  const activeThemeId = previewThemeId ?? (savedThemeId || null);

  const theme = useMemo(
    () => activeThemeId ? THEMES.find((t) => t.id === activeThemeId) ?? null : null,
    [activeThemeId]
  );

  useEffect(() => {
    if (!theme) return;
    const root = document.documentElement;
    root.style.setProperty("--theme-bg", theme.colorPalette.background);
    root.style.setProperty("--theme-text", theme.colorPalette.text);
    root.style.setProperty("--theme-primary", theme.colorPalette.primary);
    root.style.setProperty("--theme-secondary", theme.colorPalette.secondary);
    root.style.setProperty("--theme-accent", theme.colorPalette.accent);
    root.style.backgroundColor = theme.colorPalette.background;
    root.style.color = theme.colorPalette.text;
    root.style.fontFamily = theme.fontPairing?.body ?? "";
  }, [theme]);

  return { theme, hasChosenTheme, savedThemeId };
}
