import { Metadata } from "next";
import { HomeNavbar } from "@/components/partials/navbar/home-navbar";
import { HomeFooter } from "@/components/partials/footer/home-footer";
import { Hero } from "@/components/home/components/hero";
import { FeaturedMemorials } from "@/components/home/components/featured-memorials";
import { TrendingMemorials } from "@/components/home/components/trending-memorials";
import { ProductShowcase } from "@/components/home/components/product-showcase";
import { Testimonials } from "@/components/home/components/testimonials";
import { Pricing } from "@/components/home/components/pricing";
import { BlogPreview } from "@/components/home/components/blog-preview";

export const metadata: Metadata = {
  title: "Tribute | Preserve Their Legacy Forever",
  description: "A premium digital memorial platform to celebrate, remember, and preserve the legacy of your loved ones forever.",
  openGraph: {
    title: "Tribute | Preserve Their Legacy Forever",
    description: "Create a beautiful, lasting digital memorial to celebrate the life, stories, and memories of your loved ones.",
    type: "website",
    url: "https://tribute.example.com",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tribute | Preserve Their Legacy Forever",
    description: "A premium digital memorial platform.",
  },
  alternates: {
    canonical: "https://tribute.example.com",
  },
};

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col font-sans">
      <HomeNavbar />
      
      <main className="flex-1">
        <Hero />
        <FeaturedMemorials />
        <TrendingMemorials />
        <ProductShowcase />
        <Testimonials />
        <Pricing />
        <BlogPreview />
      </main>

      <HomeFooter />
    </div>
  );
}
