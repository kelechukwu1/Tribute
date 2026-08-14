import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Create a Memorial | Tribute",
  description: "Create a beautiful online memorial to honour and celebrate the life of your loved one.",
};

export default function CreateMemorialLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative min-h-screen bg-background">
      {/* Theme Background Gradients */}
      <div className="fixed inset-0 bg-gradient-to-br from-background via-muted/50 to-background -z-10" />
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl -z-10 pointer-events-none" />
      
      {children}
    </div>
  );
}
