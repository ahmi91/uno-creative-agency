"use client";

import { useEffect, useRef } from "react";
import type { Platform } from "@/content/site";

declare global {
  interface Window {
    tiktokEmbedLoad?: () => void;
    instgrm?: { Embeds: { process: () => void } };
  }
}

/**
 * Renders a real, playable TikTok or Instagram embed from a post URL.
 * Loads each platform's official embed script once per page and
 * re-processes it whenever a new embed mounts.
 */
export default function VideoEmbed({ url, platform }: { url: string; platform: Platform }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scriptId =
      platform === "tiktok" ? "tiktok-embed-script" : "instagram-embed-script";
    const src =
      platform === "tiktok"
        ? "https://www.tiktok.com/embed.js"
        : "https://www.instagram.com/embed.js";

    const existing = document.getElementById(scriptId) as HTMLScriptElement | null;

    const process = () => {
      if (platform === "instagram" && window.instgrm) {
        window.instgrm.Embeds.process();
      }
      // TikTok's embed.js auto-scans on load and on DOM mutation,
      // so no manual call is required once the script is present.
    };

    if (!existing) {
      const script = document.createElement("script");
      script.id = scriptId;
      script.src = src;
      script.async = true;
      script.onload = process;
      document.body.appendChild(script);
    } else {
      process();
    }
  }, [platform, url]);

  return (
    <div ref={containerRef} className="min-h-[560px] w-full overflow-hidden rounded-lg bg-[var(--panel)]">
      {platform === "tiktok" ? (
        <blockquote
          className="tiktok-embed"
          cite={url}
          data-video-id={url.split("/video/")[1]?.split("?")[0] ?? ""}
          style={{ maxWidth: "605px", minWidth: "325px", margin: "0 auto" }}
        >
          <section />
        </blockquote>
      ) : (
        <blockquote
          className="instagram-media"
          data-instgrm-permalink={url}
          data-instgrm-version="14"
          style={{ margin: "0 auto", maxWidth: "540px" }}
        />
      )}
    </div>
  );
}
