"use client";

import { useState, useMemo, useCallback } from "react";
import { Theme, THEMES, THEME_CATEGORIES } from "./theme-data";
import { cn } from "@/lib/utils";
import { ThemeFilmstrip } from "./theme-filmstrip";
import {
  ChevronDown,
  Edit,
  Menu,
  UserPlus,
  Volume2,
  VolumeX,
  X,
  Heart,
  Clock,
  Camera,
  MessageSquare,
  Settings,
  Crown,
  Facebook,
  Twitter,
  Mail,
  Share2,
  Bell,
  Image as ImageIcon,
  Users,
  ExternalLink,
  Search,
  HelpCircle,
  FileText,
  Shield,
  Zap,
} from "lucide-react";

interface MemorialDashboardProps {
  theme: Theme | null;
  memorialName: string;
  birthYear?: string;
  deathYear?: string;
  isAnimated?: boolean;
  isAdmin?: boolean;
}

export function MemorialDashboard({
  theme: initialTheme,
  memorialName,
  birthYear,
  deathYear,
  isAdmin = true,
}: MemorialDashboardProps) {
  const [activeTab, setActiveTab] = useState("ABOUT");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [adminMenuOpen, setAdminMenuOpen] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [animationEnabled, setAnimationEnabled] = useState(true);
  const [themeDrawerOpen, setThemeDrawerOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("All Themes");
  const [savedTheme, setSavedTheme] = useState<Theme | null>(initialTheme);
  const [previewThemeId, setPreviewThemeId] = useState<string | null>(null);

  const firstName = memorialName.split(" ")[0];

  // The preview theme object (from THEMES array by id)
  const previewTheme = useMemo(() => {
    if (!previewThemeId) return null;
    return THEMES.find((t) => t.id === previewThemeId) ?? null;
  }, [previewThemeId]);

  // Active theme: use preview if drawer is open and user selected one, otherwise use saved
  const theme = useMemo(() => {
    if (themeDrawerOpen && previewTheme) return previewTheme;
    return savedTheme;
  }, [themeDrawerOpen, previewTheme, savedTheme]);

  const filteredThemes = useMemo(() => {
    return THEMES.filter((t) => {
      const matchesCategory =
        selectedCategory === "All Themes" || t.category === selectedCategory;
      return matchesCategory;
    });
  }, [selectedCategory]);

  const handleToggleAnimation = useCallback((enabled: boolean) => {
    setAnimationEnabled(enabled);
  }, []);

  const handleSaveTheme = useCallback(() => {
    if (previewTheme) {
      setSavedTheme(previewTheme);
    }
    setThemeDrawerOpen(false);
    setPreviewThemeId(null);
  }, [previewTheme]);

  const handleCloseFilmstrip = useCallback(() => {
    // Close without saving — revert to saved theme (previewThemeId cleared, theme reverts)
    setThemeDrawerOpen(false);
    setPreviewThemeId(null);
  }, []);

  const tabs = [
    { id: "ABOUT", label: "ABOUT", icon: Heart },
    { id: "TRIBUTES", label: "TRIBUTES", icon: MessageSquare },
    { id: "LIFE", label: "LIFE", icon: Clock },
    { id: "GALLERY", label: "GALLERY", icon: Camera },
    { id: "STORIES", label: "STORIES", icon: FileText },
    { id: "ADMIN", label: "ADMIN", icon: Settings, hasDropdown: true },
    { id: "PREMIUM", label: "PREMIUM", icon: Crown },
  ];

  const desktopTabs = tabs.filter((t) => t.id !== "TRIBUTES");
  const mobileTabs = tabs.filter((t) =>
    ["ABOUT", "TRIBUTES", "LIFE", "GALLERY", "STORIES"].includes(t.id)
  );

  const recentUpdates = [
    { name: "Chioma", action: "added a photo", time: "2 days ago" },
    { name: "Emeka", action: "wrote a tribute", time: "3 days ago" },
    { name: "Ngozi", action: "shared a memory", time: "5 days ago" },
  ];

  const galleryPhotos = [
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop",
    "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop",
    "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop",
  ];

  return (
    <div
      className="min-h-screen w-full"
      style={{
        backgroundColor: theme?.colorPalette.background ?? "#1c1917",
        color: theme?.colorPalette.text ?? "#f5f5f4",
        fontFamily: theme?.fontPairing?.body,
      }}
    >
      {/* ── App Header ── */}
      <header
        className="app-header fixed top-0 left-0 right-0 z-50 border-b"
        style={{
          backgroundColor: `${theme?.colorPalette.background ?? "#1c1917"}EE`,
          borderColor: `${theme?.colorPalette.primary ?? "#d97706"}33`,
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14">
            {/* Brand */}
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                <svg
                  width="28"
                  height="28"
                  viewBox="0 0 40 40"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M20 0C14 0 9 3 6 8C3 13 2 18 5 23C8 28 14 32 20 40C26 32 32 28 35 23C38 18 37 13 34 8C31 3 26 0 20 0Z"
                    fill="#f97316"
                  />
                </svg>
                <span
                  className="font-serif font-bold text-sm tracking-tight hidden sm:block"
                  style={{ color: theme?.colorPalette.text ?? "#f5f5f4" }}
                >
                  Tribute
                </span>
              </div>
            </div>

            {/* Desktop Nav Links */}
            <nav className="hidden lg:flex items-center gap-6 text-xs font-medium">
              <div className="flex items-center gap-1 cursor-pointer hover:opacity-80">
                <span
                  className="truncate max-w-[120px]"
                  style={{ color: theme?.colorPalette.text ?? "#f5f5f4" }}
                >
                  Hello, {firstName}
                </span>
                <ChevronDown
                  className="w-3 h-3"
                  style={{ color: `${theme?.colorPalette.text ?? "#f5f5f4"}99` }}
                />
              </div>
              <span
                className="cursor-pointer hover:opacity-80 uppercase tracking-wider"
                style={{ color: `${theme?.colorPalette.text ?? "#f5f5f4"}CC` }}
              >
                Create a new website
              </span>
              <span
                className="cursor-pointer hover:opacity-80 uppercase tracking-wider"
                style={{ color: `${theme?.colorPalette.text ?? "#f5f5f4"}CC` }}
              >
                Invite others
              </span>
              <span
                className="cursor-pointer hover:opacity-80 uppercase tracking-wider"
                style={{ color: `${theme?.colorPalette.text ?? "#f5f5f4"}CC` }}
              >
                Contact support
              </span>
            </nav>

            {/* Mobile Icons */}
            <div className="flex lg:hidden items-center gap-3">
              <button
                type="button"
                onClick={() => setIsMuted(!isMuted)}
                className="p-2"
                style={{ color: `${theme?.colorPalette.text ?? "#f5f5f4"}CC` }}
              >
                {isMuted ? (
                  <VolumeX className="w-5 h-5" />
                ) : (
                  <Volume2 className="w-5 h-5" />
                )}
              </button>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2"
                style={{ color: `${theme?.colorPalette.text ?? "#f5f5f4"}CC` }}
              >
                {mobileMenuOpen ? (
                  <X className="w-5 h-5" />
                ) : (
                  <Menu className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {mobileMenuOpen && (
          <div
            className="lg:hidden border-b p-4 space-y-3 text-sm"
            style={{
              backgroundColor: `${theme?.colorPalette.background ?? "#1c1917"}F5`,
              borderColor: `${theme?.colorPalette.primary ?? "#d97706"}33`,
            }}
          >
            <div
              className="font-semibold text-xs uppercase tracking-wider pb-2"
              style={{ color: `${theme?.colorPalette.text ?? "#f5f5f4"}66` }}
            >
              Account Navigation
            </div>
            <div
              className="py-2 cursor-pointer hover:opacity-80"
              style={{ color: theme?.colorPalette.text ?? "#f5f5f4" }}
            >
              Hello, {firstName}
            </div>
            <div
              className="py-2 cursor-pointer hover:opacity-80"
              style={{ color: `${theme?.colorPalette.text ?? "#f5f5f4"}CC` }}
            >
              Create a new website
            </div>
            <div
              className="py-2 cursor-pointer hover:opacity-80"
              style={{ color: `${theme?.colorPalette.text ?? "#f5f5f4"}CC` }}
            >
              Invite others
            </div>
            <div
              className="py-2 cursor-pointer hover:opacity-80"
              style={{ color: `${theme?.colorPalette.text ?? "#f5f5f4"}CC` }}
            >
              Contact support
            </div>
          </div>
        )}
      </header>

      {/* ── Hero Section ── */}
      <div className="relative pt-14">
        {/* Desktop Hero */}
        <div className="hidden md:block relative min-h-[340px] lg:min-h-[400px] overflow-hidden">
          {/* Cover Image / Video */}
          {theme?.coverImage && (
            <div
              className={cn(
                "absolute inset-0 bg-cover bg-center",
                animationEnabled && theme.isAnimated && "animate-pulse-slow"
              )}
              style={{
                backgroundImage: `url(${theme.coverImage})`,
                animationDuration: "8s",
              }}
            />
          )}

          {/* Gradient Overlay */}
          {theme && (
            <div className={cn("absolute inset-0 bg-gradient-to-b opacity-60", theme.gradient)} />
          )}

          {/* Dark Vignette */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/20" />

          {/* Content */}
          <div className="relative z-10 flex flex-col items-center justify-center min-h-[340px] lg:min-h-[400px] px-4 text-center">
            <h1
              className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-2 drop-shadow-lg"
              style={{
                fontFamily: theme?.fontPairing?.heading,
                color: theme?.colorPalette.text ?? "#f5f5f4",
              }}
            >
              {memorialName}
            </h1>
            {(birthYear || deathYear) && (
              <p
                className="text-lg sm:text-xl font-light italic drop-shadow-md"
                style={{ color: `${theme?.colorPalette.text ?? "#f5f5f4"}CC` }}
              >
                {birthYear} — {deathYear}
              </p>
            )}
          </div>

          {/* Hero Controls */}
          <div className="absolute bottom-4 left-4 z-20 flex items-center gap-2">
            <button
              type="button"
              onClick={() => setAnimationEnabled(!animationEnabled)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium border backdrop-blur-sm transition-colors"
              style={{
                backgroundColor: `${theme?.colorPalette.text ?? "#f5f5f4"}20`,
                borderColor: `${theme?.colorPalette.text ?? "#f5f5f4"}40`,
                color: theme?.colorPalette.text ?? "#f5f5f4",
              }}
            >
              {animationEnabled ? "Turn off animation" : "Turn on animation"}
            </button>
            <button
              type="button"
              onClick={() => setThemeDrawerOpen(true)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium border backdrop-blur-sm transition-colors"
              style={{
                backgroundColor: `${theme?.colorPalette.text ?? "#f5f5f4"}20`,
                borderColor: `${theme?.colorPalette.text ?? "#f5f5f4"}40`,
                color: theme?.colorPalette.text ?? "#f5f5f4",
              }}
            >
              Change theme
            </button>
          </div>
        </div>

        {/* Mobile Hero */}
        <div className="md:hidden relative min-h-[300px] overflow-hidden">
          {/* Cover Image */}
          {theme?.coverImage && (
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${theme.coverImage})` }}
            />
          )}

          {/* Gradient Overlay */}
          {theme && (
            <div className={cn("absolute inset-0 bg-gradient-to-b opacity-60", theme.gradient)} />
          )}

          {/* Dark Vignette */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/20" />

          {/* Mobile Content */}
          <div className="relative z-10 flex flex-col items-center justify-center min-h-[300px] px-4 pt-8 text-center">
            {/* Avatar */}
            <div
              className="w-20 h-20 rounded-full border-3 mb-4 bg-cover bg-center shadow-xl"
              style={{
                backgroundImage: theme?.coverImage ? `url(${theme.coverImage})` : undefined,
                backgroundColor: theme ? undefined : "#292524",
                borderWidth: "3px",
                borderColor: `${theme?.colorPalette.primary ?? "#d97706"}80`,
              }}
            />

            <h1
              className="text-2xl font-bold mb-4 drop-shadow-lg leading-tight"
              style={{
                fontFamily: theme?.fontPairing?.heading,
                color: theme?.colorPalette.text ?? "#f5f5f4",
              }}
            >
              {memorialName}
            </h1>

            <button
              type="button"
              className="flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold border backdrop-blur-sm"
              style={{
                backgroundColor: `${theme?.colorPalette.text ?? "#f5f5f4"}20`,
                borderColor: `${theme?.colorPalette.text ?? "#f5f5f4"}40`,
                color: theme?.colorPalette.text ?? "#f5f5f4",
              }}
            >
              <UserPlus className="w-3.5 h-3.5" />
              Share this memorial
            </button>
          </div>
        </div>
      </div>

      {/* ── Tab Menu (memorial-menu) ── */}
      <div
        id="menu_memorial"
        className="memorial-menu sticky top-14 z-40 border-b"
        style={{
          backgroundColor: theme?.colorPalette.primary ?? "#d97706",
          borderColor: `${theme?.colorPalette.primary ?? "#d97706"}66`,
        }}
      >
        <div className="memorial-menu__inner">
          {/* Desktop Tabs */}
          <div className="memorial-menu__list hidden md:flex items-center justify-between max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {desktopTabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <div
                  key={tab.id}
                  className={cn(
                    "memorial-menu__item",
                    isActive && "memorial-menu__item_active"
                  )}
                  style={tab.id === "TRIBUTES" ? { display: "none" } : undefined}
                >
                  <button
                    onClick={() => setActiveTab(tab.id)}
                    className={cn(
                      "memorial-menu__link px-4 lg:px-6 py-3 text-xs font-semibold uppercase tracking-wider transition-colors whitespace-nowrap",
                      isActive
                        ? "text-white"
                        : "text-white/60 hover:text-white"
                    )}
                  >
                    {tab.label}
                    {tab.hasDropdown && (
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="12"
                        height="12"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="inline-block ml-1 -mt-0.5"
                      >
                        <path d="M7.756 9h8.488c.15 0 .297.048.421.135a.8.8 0 0 1 .278.356.82.82 0 0 1-.168.861l-4.236 4.414A.76.76 0 0 1 12 15a.73.73 0 0 1-.539-.234l-4.236-4.414a.822.822 0 0 1-.168-.861.8.8 0 0 1 .278-.356A.74.74 0 0 1 7.756 9" />
                      </svg>
                    )}
                  </button>
                </div>
              );
            })}
          </div>

          {/* Mobile Tabs */}
          <div className="memorial-menu__list md:hidden flex items-center justify-between px-2">
            {mobileTabs.map((tab) => {
              const isActive = activeTab === tab.id || (tab.id === "TRIBUTES" && activeTab === "ABOUT");
              return (
                <div
                  key={tab.id}
                  className={cn(
                    "memorial-menu__item",
                    isActive && "memorial-menu__item_active"
                  )}
                >
                  <button
                    onClick={() => setActiveTab(tab.id)}
                    className={cn(
                      "memorial-menu__link px-3 py-3 text-[10px] font-semibold uppercase tracking-wider transition-colors whitespace-nowrap",
                      isActive
                        ? "text-white"
                        : "text-white/60 hover:text-white"
                    )}
                  >
                    {tab.id === "TRIBUTES" ? "ABOUT" : tab.label}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* ── Main Layout (content + sidebar) ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* ── Main Content Area ── */}
          <main className="flex-1 min-w-0">
            {/* Admin Bar */}
            {isAdmin && (
              <div
                className="admin-bar mb-6 rounded-lg border p-4"
                style={{
                  backgroundColor: `${theme?.colorPalette.primary ?? "#d97706"}15`,
                  borderColor: `${theme?.colorPalette.primary ?? "#d97706"}30`,
                }}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ backgroundColor: "#22c55e" }}
                    />
                    <span
                      className="text-sm font-medium"
                      style={{ color: theme?.colorPalette.text ?? "#f5f5f4" }}
                    >
                      You are signed in as a website administrator
                    </span>
                  </div>

                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => setAdminMenuOpen(!adminMenuOpen)}
                      className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors"
                      style={{
                        backgroundColor: `${theme?.colorPalette.text ?? "#f5f5f4"}10`,
                        borderColor: `${theme?.colorPalette.text ?? "#f5f5f4"}20`,
                        color: theme?.colorPalette.text ?? "#f5f5f4",
                      }}
                    >
                      <Edit className="w-3.5 h-3.5" />
                      Edit page
                      <ChevronDown className="w-3 h-3" />
                    </button>

                    {adminMenuOpen && (
                      <div
                        className="absolute right-0 top-full mt-1 w-52 rounded-lg border shadow-xl z-50 py-1"
                        style={{
                          backgroundColor: theme?.colorPalette.background ?? "#1c1917",
                          borderColor: `${theme?.colorPalette.primary ?? "#d97706"}33`,
                        }}
                      >
                        {[
                          { icon: Edit, label: "Edit Details" },
                          { icon: Camera, label: "Change Cover Photo" },
                          { icon: ImageIcon, label: "Manage Photos" },
                          { icon: MessageSquare, label: "Manage Stories" },
                          { icon: Settings, label: "Settings" },
                        ].map((item) => (
                          <button
                            key={item.label}
                            className="w-full text-left px-4 py-2 text-xs hover:bg-white/10 transition-colors flex items-center gap-2"
                            style={{ color: `${theme?.colorPalette.text ?? "#f5f5f4"}CC` }}
                            onClick={() => setAdminMenuOpen(false)}
                          >
                            <item.icon className="w-3.5 h-3.5" />
                            {item.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Personal Phrase / Quote */}
            <div className="text-center mb-8">
              <p
                className="text-xl sm:text-2xl italic font-serif leading-relaxed"
                style={{ color: `${theme?.colorPalette.text ?? "#f5f5f4"}CC` }}
              >
                &ldquo;Forever in our hearts, always remembered, never forgotten.&rdquo;
              </p>
              <div
                className="mt-2 text-sm"
                style={{ color: `${theme?.colorPalette.text ?? "#f5f5f4"}99` }}
              >
                Shared by {firstName}&apos;s family
              </div>
            </div>

            {/* About Section */}
            <section className="mb-10">
              <h2
                className="text-lg font-semibold mb-4 uppercase tracking-wider"
                style={{
                  fontFamily: theme?.fontPairing?.heading,
                  color: theme?.colorPalette.primary ?? "#d97706",
                }}
              >
                About {firstName}
              </h2>
              <div
                className="prose prose-sm max-w-none"
                style={{ color: `${theme?.colorPalette.text ?? "#f5f5f4"}CC` }}
              >
                <p className="mb-4">
                  {memorialName} was a beloved soul who touched the lives of everyone around them.
                  Born in {birthYear || "a time of hope"}, they lived a life filled with love,
                  compassion, and unwavering dedication to family and community.
                </p>
                <p className="mb-4">
                  Throughout their journey, {firstName} inspired countless individuals with their
                  kindness, wisdom, and infectious laughter. Their legacy lives on in the hearts
                  of all who had the privilege of knowing them.
                </p>
                <p>
                  This memorial website serves as a tribute to {firstName}&apos;s remarkable life,
                  a place where friends and family can come together to share memories, stories,
                  and celebrate the beautiful moments they gave us.
                </p>
              </div>
            </section>

            {/* Tributes Section */}
            <section className="mb-10">
              <h2
                className="text-lg font-semibold mb-4 uppercase tracking-wider flex items-center gap-2"
                style={{
                  fontFamily: theme?.fontPairing?.heading,
                  color: theme?.colorPalette.primary ?? "#d97706",
                }}
              >
                <MessageSquare className="w-5 h-5" />
                Tributes & Condolences
              </h2>

              {/* Tributes List */}
              <div className="space-y-4 mb-6">
                {[
                  {
                    name: "Chioma Obiefuna",
                    avatar:
                      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop",
                    text: `Dear Uncle ${firstName}, your warmth and wisdom will forever guide us. Rest in perfect peace.`,
                    time: "2 days ago",
                  },
                  {
                    name: "Emeka Okonkwo",
                    avatar:
                      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop",
                    text: `The memories we shared will forever be cherished. You were more than family, you were a friend.`,
                    time: "3 days ago",
                  },
                  {
                    name: "Ngozi Adeyemi",
                    avatar:
                      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop",
                    text: `Your gentle spirit and loving nature touched everyone. We will miss you dearly.`,
                    time: "5 days ago",
                  },
                ].map((tribute, index) => (
                  <div
                    key={index}
                    className="flex gap-3 p-4 rounded-lg border"
                    style={{
                      backgroundColor: `${theme?.colorPalette.background ?? "#1c1917"}40`,
                      borderColor: `${theme?.colorPalette.primary ?? "#d97706"}15`,
                    }}
                  >
                    <div
                      className="w-10 h-10 rounded-full flex-shrink-0 bg-cover bg-center"
                      style={{ backgroundImage: `url(${tribute.avatar})` }}
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span
                          className="font-semibold text-sm"
                          style={{ color: theme?.colorPalette.text ?? "#f5f5f4" }}
                        >
                          {tribute.name}
                        </span>
                        <span
                          className="text-xs"
                          style={{ color: `${theme?.colorPalette.text ?? "#f5f5f4"}66` }}
                        >
                          {tribute.time}
                        </span>
                      </div>
                      <p
                        className="text-sm leading-relaxed"
                        style={{ color: `${theme?.colorPalette.text ?? "#f5f5f4"}CC` }}
                      >
                        {tribute.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Leave a Tribute Form */}
              <div
                className="p-4 rounded-lg border"
                style={{
                  backgroundColor: `${theme?.colorPalette.background ?? "#1c1917"}60`,
                  borderColor: `${theme?.colorPalette.primary ?? "#d97706"}20`,
                }}
              >
                <h3
                  className="text-sm font-semibold mb-3"
                  style={{ color: theme?.colorPalette.text ?? "#f5f5f4" }}
                >
                  Leave a Tribute
                </h3>
                <div className="flex gap-3">
                  <div
                    className="w-10 h-10 rounded-full flex-shrink-0 flex items-center justify-center"
                    style={{
                      backgroundColor: `${theme?.colorPalette.primary ?? "#d97706"}20`,
                      color: theme?.colorPalette.primary ?? "#d97706",
                    }}
                  >
                    <UserPlus className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <textarea
                      placeholder={`Share your memories of ${firstName}...`}
                      className="w-full rounded-lg border px-3 py-2 text-sm resize-none focus:outline-none focus:ring-2"
                      rows={3}
                      style={{
                        backgroundColor: `${theme?.colorPalette.background ?? "#1c1917"}80`,
                        borderColor: `${theme?.colorPalette.primary ?? "#d97706"}30`,
                        color: theme?.colorPalette.text ?? "#f5f5f4",
                      }}
                    />
                    <div className="flex justify-end mt-2">
                      <button
                        type="button"
                        className="px-4 py-2 rounded-lg text-xs font-semibold transition-colors"
                        style={{
                          backgroundColor: theme?.colorPalette.primary ?? "#d97706",
                          color: theme?.colorPalette.background ?? "#1c1917",
                        }}
                      >
                        Post Tribute
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Gallery Section */}
            <section className="mb-10">
              <h2
                className="text-lg font-semibold mb-4 uppercase tracking-wider flex items-center gap-2"
                style={{
                  fontFamily: theme?.fontPairing?.heading,
                  color: theme?.colorPalette.primary ?? "#d97706",
                }}
              >
                <Camera className="w-5 h-5" />
                Photo Gallery
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {galleryPhotos.map((photo, index) => (
                  <div
                    key={index}
                    className="aspect-square rounded-lg bg-cover bg-center cursor-pointer hover:opacity-90 transition-opacity border"
                    style={{
                      backgroundImage: `url(${photo})`,
                      borderColor: `${theme?.colorPalette.primary ?? "#d97706"}20`,
                    }}
                  />
                ))}
                <div
                  className="aspect-square rounded-lg border border-dashed flex items-center justify-center cursor-pointer hover:bg-white/5 transition-colors"
                  style={{
                    borderColor: `${theme?.colorPalette.primary ?? "#d97706"}40`,
                    color: `${theme?.colorPalette.text ?? "#f5f5f4"}66`,
                  }}
                >
                  <div className="text-center">
                    <Camera className="w-6 h-6 mx-auto mb-1" />
                    <span className="text-xs">Add Photos</span>
                  </div>
                </div>
              </div>
            </section>
          </main>

          {/* ── Sidebar ── */}
          <aside className="w-full lg:w-80 flex-shrink-0 space-y-6">
            {/* Invite Others Box */}
            <div
              className="rounded-lg border p-4"
              style={{
                backgroundColor: `${theme?.colorPalette.primary ?? "#d97706"}10`,
                borderColor: `${theme?.colorPalette.primary ?? "#d97706"}25`,
              }}
            >
              <div className="flex items-center gap-3 mb-3">
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center"
                  style={{
                    backgroundColor: `${theme?.colorPalette.primary ?? "#d97706"}20`,
                    color: theme?.colorPalette.primary ?? "#d97706",
                  }}
                >
                  <UserPlus className="w-5 h-5" />
                </div>
                <div>
                  <h3
                    className="font-semibold text-sm"
                    style={{ color: theme?.colorPalette.text ?? "#f5f5f4" }}
                  >
                    Invite {firstName}&apos;s family
                  </h3>
                  <p
                    className="text-xs"
                    style={{ color: `${theme?.colorPalette.text ?? "#f5f5f4"}99` }}
                  >
                    Help create a tribute together
                  </p>
                </div>
              </div>
              <button
                type="button"
                className="w-full py-2 rounded-lg text-xs font-semibold transition-colors flex items-center justify-center gap-2"
                style={{
                  backgroundColor: theme?.colorPalette.primary ?? "#d97706",
                  color: theme?.colorPalette.background ?? "#1c1917",
                }}
              >
                <Mail className="w-3.5 h-3.5" />
                Send Invitations
              </button>
            </div>

            {/* Notification Preferences */}
            <div
              className="rounded-lg border p-4"
              style={{
                backgroundColor: `${theme?.colorPalette.background ?? "#1c1917"}40`,
                borderColor: `${theme?.colorPalette.primary ?? "#d97706"}15`,
              }}
            >
              <div className="flex items-center gap-2 mb-3">
                <Bell
                  className="w-4 h-4"
                  style={{ color: theme?.colorPalette.primary ?? "#d97706" }}
                />
                <h3
                  className="font-semibold text-sm"
                  style={{ color: theme?.colorPalette.text ?? "#f5f5f4" }}
                >
                  Notification Preferences
                </h3>
              </div>
              <div className="space-y-2">
                {["New tributes", "Photo uploads", "Visitor messages"].map((item) => (
                  <label
                    key={item}
                    className="flex items-center gap-2 cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      defaultChecked
                      className="w-3.5 h-3.5 rounded"
                      style={{
                        accentColor: theme?.colorPalette.primary ?? "#d97706",
                      }}
                    />
                    <span
                      className="text-xs"
                      style={{ color: `${theme?.colorPalette.text ?? "#f5f5f4"}CC` }}
                    >
                      {item}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* Photos Slideshow */}
            <div
              className="rounded-lg border overflow-hidden"
              style={{
                backgroundColor: `${theme?.colorPalette.background ?? "#1c1917"}40`,
                borderColor: `${theme?.colorPalette.primary ?? "#d97706"}15`,
              }}
            >
              <div className="p-4 pb-3">
                <div className="flex items-center gap-2">
                  <ImageIcon
                    className="w-4 h-4"
                    style={{ color: theme?.colorPalette.primary ?? "#d97706" }}
                  />
                  <h3
                    className="font-semibold text-sm"
                    style={{ color: theme?.colorPalette.text ?? "#f5f5f4" }}
                  >
                    Photos Slideshow
                  </h3>
                </div>
              </div>
              <div
                className="aspect-video bg-cover bg-center"
                style={{
                  backgroundImage: `url(${theme?.coverImage ?? galleryPhotos[0]})`,
                }}
              />
              <div className="p-3 flex items-center justify-between">
                <div className="flex gap-1">
                  {[0, 1, 2].map((i) => (
                    <div
                      key={i}
                      className="w-2 h-2 rounded-full"
                      style={{
                        backgroundColor:
                          i === 0
                            ? theme?.colorPalette.primary ?? "#d97706"
                            : `${theme?.colorPalette.text ?? "#f5f5f4"}30`,
                      }}
                    />
                  ))}
                </div>
                <span
                  className="text-xs"
                  style={{ color: `${theme?.colorPalette.text ?? "#f5f5f4"}66` }}
                >
                  1 of 3
                </span>
              </div>
            </div>

            {/* Recent Updates */}
            <div
              className="rounded-lg border p-4"
              style={{
                backgroundColor: `${theme?.colorPalette.background ?? "#1c1917"}40`,
                borderColor: `${theme?.colorPalette.primary ?? "#d97706"}15`,
              }}
            >
              <div className="flex items-center gap-2 mb-3">
                <Clock
                  className="w-4 h-4"
                  style={{ color: theme?.colorPalette.primary ?? "#d97706" }}
                />
                <h3
                  className="font-semibold text-sm"
                  style={{ color: theme?.colorPalette.text ?? "#f5f5f4" }}
                >
                  Recent Updates
                </h3>
              </div>
              <div className="space-y-3">
                {recentUpdates.map((update, index) => (
                  <div key={index} className="flex items-start gap-2">
                    <div
                      className="w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0"
                      style={{ backgroundColor: theme?.colorPalette.primary ?? "#d97706" }}
                    />
                    <div>
                      <p
                        className="text-xs"
                        style={{ color: `${theme?.colorPalette.text ?? "#f5f5f4"}CC` }}
                      >
                        <span className="font-semibold">{update.name}</span>{" "}
                        {update.action}
                      </p>
                      <p
                        className="text-[10px] mt-0.5"
                        style={{ color: `${theme?.colorPalette.text ?? "#f5f5f4"}66` }}
                      >
                        {update.time}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Visits Counter */}
            <div
              className="rounded-lg border p-4 text-center"
              style={{
                backgroundColor: `${theme?.colorPalette.background ?? "#1c1917"}40`,
                borderColor: `${theme?.colorPalette.primary ?? "#d97706"}15`,
              }}
            >
              <div
                className="text-2xl font-bold mb-1"
                style={{ color: theme?.colorPalette.primary ?? "#d97706" }}
              >
                1,247
              </div>
              <div
                className="text-xs"
                style={{ color: `${theme?.colorPalette.text ?? "#f5f5f4"}99` }}
              >
                Total visits to this memorial
              </div>
            </div>

            {/* Helpful Resources */}
            <div
              className="rounded-lg border p-4"
              style={{
                backgroundColor: `${theme?.colorPalette.background ?? "#1c1917"}40`,
                borderColor: `${theme?.colorPalette.primary ?? "#d97706"}15`,
              }}
            >
              <div className="flex items-center gap-2 mb-3">
                <HelpCircle
                  className="w-4 h-4"
                  style={{ color: theme?.colorPalette.primary ?? "#d97706" }}
                />
                <h3
                  className="font-semibold text-sm"
                  style={{ color: theme?.colorPalette.text ?? "#f5f5f4" }}
                >
                  Helpful Resources
                </h3>
              </div>
              <div className="space-y-2">
                {[
                  { icon: Shield, label: "Privacy Policy" },
                  { icon: FileText, label: "Terms of Service" },
                  { icon: HelpCircle, label: "Help Center" },
                  { icon: Zap, label: "Upgrade to Premium" },
                ].map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs hover:bg-white/5 transition-colors"
                    style={{ color: `${theme?.colorPalette.text ?? "#f5f5f4"}CC` }}
                  >
                    <item.icon
                      className="w-3.5 h-3.5"
                      style={{ color: theme?.colorPalette.primary ?? "#d97706" }}
                    />
                    {item.label}
                    <ExternalLink className="w-3 h-3 ml-auto opacity-50" />
                  </button>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* ── Footer ── */}
      <footer
        className="border-t mt-12"
        style={{
          borderColor: `${theme?.colorPalette.primary ?? "#d97706"}22`,
          backgroundColor: `${theme?.colorPalette.background ?? "#1c1917"}CC`,
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Social Links */}
          <div className="flex items-center justify-center gap-4 mb-6">
            <span
              className="text-xs mr-2"
              style={{ color: `${theme?.colorPalette.text ?? "#f5f5f4"}99` }}
            >
              Share via:
            </span>
            {[
              { icon: Facebook, label: "Facebook", color: "#1877F2" },
              { icon: Twitter, label: "Twitter", color: "#1DA1F2" },
              { icon: Mail, label: "Email", color: theme?.colorPalette.primary ?? "#d97706" },
              { icon: Share2, label: "Share", color: "#22c55e" },
            ].map((social) => (
              <button
                key={social.label}
                type="button"
                className="w-9 h-9 rounded-full flex items-center justify-center transition-colors hover:opacity-80"
                style={{
                  backgroundColor: `${social.color}20`,
                  color: social.color,
                }}
                title={social.label}
              >
                <social.icon className="w-4 h-4" />
              </button>
            ))}
          </div>

          {/* Footer Links */}
          <div className="flex flex-wrap items-center justify-center gap-4 mb-6">
            {["About", "Terms", "Privacy", "Contact Us", "Help Center"].map((link) => (
              <button
                key={link}
                type="button"
                className="text-xs hover:underline transition-colors"
                style={{ color: `${theme?.colorPalette.text ?? "#f5f5f4"}99` }}
              >
                {link}
              </button>
            ))}
          </div>

          {/* Copyright */}
          <div className="text-center">
            <p
              className="text-xs"
              style={{ color: `${theme?.colorPalette.text ?? "#f5f5f4"}66` }}
            >
              © {new Date().getFullYear()} {memorialName}&apos;s Memorial. Created with{" "}
              <span className="font-semibold" style={{ color: theme?.colorPalette.primary ?? "#d97706" }}>
                Tribute
              </span>
            </p>
          </div>
        </div>
      </footer>

      {/* Theme Filmstrip Drawer */}
      {themeDrawerOpen && (
        <ThemeFilmstrip
          themes={filteredThemes}
          selectedThemeId={previewThemeId}
          savedThemeId={savedTheme?.id ?? null}
          isAnimated={animationEnabled}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          onThemeSelect={(t) => setPreviewThemeId(t.id)}
          onSave={handleSaveTheme}
          onClose={handleCloseFilmstrip}
          onToggleAnimation={handleToggleAnimation}
          memorialName={memorialName}
        />
      )}
    </div>
  );
}
