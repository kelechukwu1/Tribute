"use client";

import { MemorialDashboard } from "@/components/create-memorial/theme-selection/memorial-dashboard";
import { THEMES } from "@/components/create-memorial/theme-selection/theme-data";

interface DashboardPageProps {
  params: Promise<{
    subdomain: string;
  }>;
}

export default function MemorialDashboardPage({ params }: DashboardPageProps) {
  const theme = THEMES[0];

  return (
    <MemorialDashboard
      theme={theme}
      memorialName="Justine Obiefuna"
      birthYear="1948"
      deathYear="2024"
      isAnimated={true}
      isAdmin={true}
    />
  );
}
