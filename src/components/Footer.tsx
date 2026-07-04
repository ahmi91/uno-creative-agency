import Logo from "./Logo";
import { brand } from "@/content/site";

export default function Footer() {
  return (
    <footer id="contact" className="border-t border-white/10 bg-[var(--ink-soft)]">
      <div className="mx-auto max-w-6xl px-5 py-16 md:px-8">
        <div className="grid gap-10 md:grid-cols-[1.2fr_1fr_1fr]">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <Logo size={24} />
              <span className="font-display text-lg font-semibold">{brand.fullName}</span>
            </div>
            <p className="max-w-sm text-sm text-[var(--text-dim)]">{brand.description}</p>
          </div>

          <div>
            <p className="font-mono-ui mb-3 text-xs uppercase tracking-widest text-[var(--text-dim)]">
              Get in touch
            </p>
            <a href="mailto:hello@unocreative.agency" className="block text-sm text-[var(--text)] hover:text-[var(--gold)]">
              hello@unocreative.agency
            </a>
            <a href="tel:+251900000000" className="mt-1 block text-sm text-[var(--text)] hover:text-[var(--gold)]">
              +251 90 000 0000
            </a>
          </div>

          <div>
            <p className="font-mono-ui mb-3 text-xs uppercase tracking-widest text-[var(--text-dim)]">
              Follow
            </p>
            <div className="flex flex-col gap-1 text-sm">
              <a href="#" className="text-[var(--text)] hover:text-[var(--gold)]">TikTok</a>
              <a href="#" className="text-[var(--text)] hover:text-[var(--gold)]">Instagram</a>
              <a href="#" className="text-[var(--text)] hover:text-[var(--gold)]">LinkedIn</a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-2 border-t border-white/10 pt-6 text-xs text-[var(--text-dim)] sm:flex-row">
          <p>© {new Date().getFullYear()} {brand.fullName}. All rights reserved.</p>
          <p className="font-mono-ui">Addis Ababa · Remote-first</p>
        </div>
      </div>
    </footer>
  );
}
