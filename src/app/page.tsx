import Link from "next/link";
import Logo from "@/components/Logo";
import { home, languages } from "@/content/site";

export default function Home() {
  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 md:grid-cols-[1.1fr_0.9fr] md:px-8 md:py-28">
          <div>
            <p className="font-mono-ui mb-5 text-xs uppercase tracking-[0.2em] text-[var(--gold)]">
              {home.heroEyebrow}
            </p>
            <h1 className="font-display text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
              <span className="text-metal">{home.heroHeadline}</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-[var(--text-dim)]">
              {home.heroSub}
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/our-work"
                className="rounded-md bg-[var(--crimson)] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[var(--crimson-deep)]"
              >
                {home.primaryCta}
              </Link>
              <Link
                href="/how-we-work"
                className="rounded-md border border-white/15 px-7 py-3.5 text-sm font-semibold text-[var(--text)] transition hover:border-[var(--gold)] hover:text-[var(--gold)]"
              >
                {home.secondaryCta}
              </Link>
            </div>
          </div>

          <div className="flex justify-center md:justify-end">
            <div className="relative">
              <div className="absolute -inset-10 -z-10 rounded-full bg-[var(--crimson)]/10 blur-3xl" />
              <Logo size={180} animated />
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="border-b border-white/10 bg-[var(--ink-soft)]">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-5 py-14 md:grid-cols-4 md:px-8">
          {home.stats.map((s) => (
            <div key={s.label} className="text-center md:text-left">
              <p className="font-display text-3xl font-semibold text-[var(--text)] sm:text-4xl">
                {s.value}
              </p>
              <p className="font-mono-ui mt-1 text-xs uppercase tracking-wide text-[var(--text-dim)]">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* WHY US */}
      <section className="mx-auto max-w-6xl px-5 py-20 md:px-8">
        <h2 className="font-display text-3xl font-semibold sm:text-4xl">{home.whyHeadline}</h2>
        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {home.whyItems.map((item) => (
            <div key={item.title} className="panel panel-hover p-6">
              <h3 className="font-display text-lg font-semibold text-[var(--text)]">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-dim)]">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* LANGUAGES STRIP */}
      <section className="border-y border-white/10 bg-[var(--ink-soft)] py-14">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <p className="font-mono-ui mb-6 text-xs uppercase tracking-widest text-[var(--text-dim)]">
            Content produced natively in
          </p>
          <div className="flex flex-wrap gap-3">
            {languages.map((l) => (
              <span
                key={l.code}
                className="panel flex items-center gap-2 px-4 py-2 text-sm text-[var(--text)]"
              >
                <span>{l.flag}</span>
                {l.name}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* CLOSING CTA */}
      <section className="mx-auto max-w-4xl px-5 py-24 text-center md:px-8">
        <Logo size={44} className="mx-auto mb-6" />
        <h2 className="font-display text-3xl font-semibold sm:text-4xl">{home.closingHeadline}</h2>
        <p className="mt-4 text-[var(--text-dim)]">{home.closingSub}</p>
        <a
          href="mailto:hello@unocreative.agency"
          className="mt-8 inline-block rounded-md bg-[var(--crimson)] px-8 py-4 text-sm font-semibold text-white transition hover:bg-[var(--crimson-deep)]"
        >
          {home.closingCta}
        </a>
      </section>
    </div>
  );
}
