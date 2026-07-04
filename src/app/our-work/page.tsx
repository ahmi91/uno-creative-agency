"use client";

import { useState } from "react";
import VideoCard from "@/components/VideoCard";
import { categories, videos } from "@/content/site";

export default function OurWork() {
  const [platformFilter, setPlatformFilter] = useState<"all" | "tiktok" | "instagram">("all");

  const filtered =
    platformFilter === "all" ? videos : videos.filter((v) => v.platform === platformFilter);

  return (
    <div>
      <section className="border-b border-white/10 px-5 py-16 md:px-8">
        <div className="mx-auto max-w-6xl">
          <p className="font-mono-ui mb-3 text-xs uppercase tracking-widest text-[var(--gold)]">
            Portfolio
          </p>
          <h1 className="font-display text-4xl font-semibold sm:text-5xl">
            <span className="text-metal">Our Work</span>
          </h1>
          <p className="mt-4 max-w-2xl text-[var(--text-dim)]">
            Swipe through each category to see the range — from trend-jacked TikToks to
            polished Instagram brand stories. Every clip here is real client or in-house work.
          </p>

          <div className="mt-6 flex gap-2">
            {(["all", "tiktok", "instagram"] as const).map((p) => (
              <button
                key={p}
                onClick={() => setPlatformFilter(p)}
                className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
                  platformFilter === p
                    ? "bg-[var(--crimson)] text-white"
                    : "panel text-[var(--text-dim)] hover:text-[var(--text)]"
                }`}
              >
                {p === "all" ? "All platforms" : p === "tiktok" ? "TikTok" : "Instagram"}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14 md:px-8">
        <div className="flex flex-col gap-14">
          {categories.map((cat) => {
            const items = filtered.filter((v) => v.category === cat.key);
            if (items.length === 0) return null;
            return (
              <div key={cat.key}>
                <div className="mb-4 flex items-baseline justify-between gap-4">
                  <div>
                    <h2 className="font-display text-xl font-semibold text-[var(--text)]">
                      {cat.label}
                    </h2>
                    <p className="text-sm text-[var(--text-dim)]">{cat.description}</p>
                  </div>
                  <span className="font-mono-ui shrink-0 text-xs text-[var(--text-dim)]">
                    {items.length} video{items.length !== 1 ? "s" : ""} · swipe →
                  </span>
                </div>
                <div className="swipe-row">
                  {items.map((v) => (
                    <VideoCard key={v.id} video={v} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
