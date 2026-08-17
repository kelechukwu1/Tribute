"use client";

import { Bell, Edit, Heart, MoreHorizontal, Share2, UserPlus } from "lucide-react";

interface PreviewBodyProps {
  isMobile: boolean;
  memorialName: string;
}

export function PreviewBody({ isMobile, memorialName }: PreviewBodyProps) {
  const firstName = memorialName.split(" ")[0];

  return (
    <div className="relative z-20 p-3 sm:p-5 space-y-3 overflow-hidden flex-1">
      {/* Memorial Quote Box */}
      <div className="p-3 rounded-xl bg-white/5 border border-white/10 space-y-1">
        <p className="text-xs text-stone-300 italic font-serif leading-relaxed">
          &ldquo;Let the memory of {firstName} be with us forever.&rdquo;
        </p>
        <p className="text-[10px] text-stone-400 leading-normal">
          This memorial website was created in memory of our loved one, {memorialName}. We will
          remember them forever.
        </p>
      </div>

      {/* Admin Quick Action Banner */}
      <div className="flex items-center justify-between p-2.5 rounded-xl bg-white/5 border border-white/10 text-[11px] text-stone-300">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
          <span>Signed in as admin</span>
        </div>
        <button className="flex items-center gap-1 text-[10px] bg-white/10 px-2.5 py-1 rounded-md text-white">
          <Edit className="w-3 h-3" />
          <span>Edit page</span>
        </button>
      </div>

      {/* Invite & Share Action Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-between">
          <div>
            <h4 className="text-[11px] font-semibold text-amber-200">Invite family</h4>
            <p className="text-[9px] text-amber-300/70">Share memory updates</p>
          </div>
          <button className="px-2.5 py-1 bg-amber-500 text-stone-950 rounded-md font-semibold text-[10px]">
            Invite
          </button>
        </div>

        <div className="p-3 rounded-xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <Share2 className="w-3.5 h-3.5 text-blue-400" />
            <span className="text-[11px] text-blue-200">Share on Facebook</span>
          </div>
          <span className="text-[10px] text-blue-300 font-medium">Share</span>
        </div>
      </div>

      {/* Floating Action Button (FAB) on Mobile matching reference screenshot */}
      {isMobile && (
        <div className="absolute bottom-4 right-4 z-40 flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center text-white shadow-lg">
            <MoreHorizontal className="w-4 h-4" />
          </div>
          <button className="flex items-center gap-1.5 bg-rose-500 text-white px-3.5 py-2 rounded-full font-semibold text-xs shadow-lg">
            <Edit className="w-3.5 h-3.5" />
            <span>Share memories</span>
          </button>
        </div>
      )}
    </div>
  );
}
