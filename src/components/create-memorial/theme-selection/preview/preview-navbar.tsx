"use client";

import { Theme } from "../theme-data";
import { cn } from "@/lib/utils";
import { ChevronDown, Menu, Volume2 } from "lucide-react";

interface PreviewNavbarProps {
  isMobile: boolean;
  mobileMenuOpen: boolean;
  onToggleMobileMenu: () => void;
}

export function PreviewNavbar({
  isMobile,
  mobileMenuOpen,
  onToggleMobileMenu,
}: PreviewNavbarProps) {
  return (
    <>
      <header
        className={cn(
          "relative z-30 flex items-center justify-between px-3 sm:px-5 py-2 bg-black/60 backdrop-blur-md border-b border-white/10 text-xs font-medium text-white/80 shrink-0"
        )}
      >
        {isMobile ? (
          <>
            <button
              type="button"
              onClick={onToggleMobileMenu}
              className="p-1 text-white/80 hover:text-white"
              aria-label="Toggle menu"
            >
              <Menu className="w-3.5 h-3.5" />
            </button>
            <span className="font-serif font-bold text-xs tracking-tight text-white flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400 inline-block" />
              forever missed
            </span>
            <button type="button" className="p-1 text-white/80 hover:text-white">
              <Volume2 className="w-3 h-3" />
            </button>
          </>
        ) : (
          <>
            <div className="flex items-center gap-1.5">
              <span className="font-serif font-bold text-xs tracking-tight text-white">
                Tribute
              </span>
            </div>
            <div className="flex items-center gap-2 text-[10px] truncate">
              <div className="flex items-center gap-0.5 cursor-pointer hover:text-white shrink-0">
                <span className="truncate max-w-[80px]">Hello, Creator</span>
                <ChevronDown className="w-2.5 h-2.5" />
              </div>
              <span className="hover:text-white cursor-pointer truncate">Create Website</span>
              <span className="hover:text-white cursor-pointer truncate hidden xs:inline">Invite</span>
              <span className="hover:text-white cursor-pointer">Support</span>
            </div>
          </>
        )}
      </header>

      {/* Mobile Hamburger Drawer Menu */}
      {isMobile && mobileMenuOpen && (
        <div className="absolute top-14 inset-x-0 bg-stone-950/95 backdrop-blur-xl z-40 border-b border-white/10 p-3 space-y-1.5 text-xs">
          <div className="font-semibold text-white/60 text-[9px] uppercase tracking-wider">
            Account Navigation
          </div>
          <div className="py-1 text-white hover:text-amber-400 cursor-pointer">
            Hello, Creator
          </div>
          <div className="py-1 text-white/80 hover:text-white cursor-pointer">
            Create a New Website
          </div>
          <div className="py-1 text-white/80 hover:text-white cursor-pointer">
            Invite Others
          </div>
          <div className="py-1 text-white/80 hover:text-white cursor-pointer">
            Contact Support
          </div>
        </div>
      )}
    </>
  );
}
