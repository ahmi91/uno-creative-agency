"use client";

import { useState } from "react";
import VideoEmbed from "./VideoEmbed";
import type { Video } from "@/content/site";

function formatCount(n: number) {
  if (n >= 1000) return `${(n / 1000).toFixed(n % 1000 === 0 ? 0 : 1)}K`;
  return `${n}`;
}

export default function VideoCard({ video }: { video: Video }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="swipe-item panel panel-hover w-[220px] text-left"
      >
        <div className="flex aspect-[9/16] w-full items-center justify-center rounded-t-lg bg-gradient-to-br from-[#1a1d21] to-[#0b0d10]">
          <span className="text-3xl">{video.platform === "tiktok" ? "🎵" : "📸"}</span>
        </div>
        <div className="p-3">
          <p className="font-mono-ui text-[10px] uppercase tracking-wide text-[var(--gold)]">
            {video.brand}
          </p>
          <p className="mt-1 truncate text-sm font-medium text-[var(--text)]">{video.title}</p>
          <div className="font-mono-ui mt-2 flex justify-between text-[11px] text-[var(--text-dim)]">
            <span>👁 {formatCount(video.views)}</span>
            <span>❤ {formatCount(video.likes)}</span>
          </div>
        </div>
      </button>

      {open && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/85 p-4"
          onClick={() => setOpen(false)}
        >
          <div className="relative w-full max-w-md" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setOpen(false)}
              className="absolute -top-10 right-0 text-2xl text-white"
              aria-label="Close"
            >
              ✕
            </button>
            <VideoEmbed url={video.url} platform={video.platform} />
          </div>
        </div>
      )}
    </>
  );
}
