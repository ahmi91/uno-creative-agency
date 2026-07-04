"use client";

import { useState } from "react";
import { howWeWork, languages } from "@/content/site";

const tabs = [
  { id: "approach", label: "Approach" },
  { id: "process", label: "Process" },
  { id: "services", label: "Services" },
  { id: "languages", label: "Languages" },
  { id: "strategy", label: "Strategy" },
] as const;

type TabId = (typeof tabs)[number]["id"];

export default function HowWeWork() {
  const [active, setActive] = useState<TabId>("approach");

  return (
    <div>
      <section className="border-b border-white/10 px-5 py-16 text-center md:px-8">
        <div className="mx-auto max-w-2xl">
          <h1 className="font-display text-4xl font-semibold sm:text-5xl">
            <span className="text-metal">{howWeWork.heroHeadline}</span>
          </h1>
          <p className="mt-4 text-[var(--text-dim)]">{howWeWork.heroSub}</p>
        </div>
      </section>

      <section className="sticky top-[57px] z-40 border-b border-white/10 bg-[var(--ink)]/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl gap-1 overflow-x-auto px-5 md:px-8">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setActive(t.id)}
              className={`whitespace-nowrap border-b-2 px-5 py-4 text-sm font-medium transition ${
                active === t.id
                  ? "border-[var(--crimson)] text-[var(--text)]"
                  : "border-transparent text-[var(--text-dim)] hover:text-[var(--text)]"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 py-16 md:px-8">
        {active === "approach" && (
          <div>
            <h2 className="font-display text-2xl font-semibold text-[var(--gold)]">
              {howWeWork.philosophyHeadline}
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-[var(--text-dim)]">
              {howWeWork.philosophyBody}
            </p>
          </div>
        )}

        {active === "process" && (
          <div className="space-y-8">
            {howWeWork.process.map((step, i) => (
              <div key={step.title} className="flex gap-5">
                <div className="font-mono-ui flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-[var(--crimson)] text-sm font-bold text-white">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold text-[var(--text)]">
                    {step.title}
                  </h3>
                  <p className="mt-1 text-sm text-[var(--text-dim)]">{step.body}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {active === "services" && (
          <div className="grid gap-4 sm:grid-cols-2">
            {howWeWork.services.map((s) => (
              <div key={s.title} className="panel panel-hover p-5">
                <h3 className="font-display text-base font-semibold text-[var(--text)]">
                  {s.title}
                </h3>
                <p className="mt-1.5 text-sm text-[var(--text-dim)]">{s.body}</p>
              </div>
            ))}
          </div>
        )}

        {active === "languages" && (
          <div className="grid gap-4 sm:grid-cols-2">
            {languages.map((l) => (
              <div key={l.code} className="panel p-5">
                <p className="text-2xl">{l.flag}</p>
                <h3 className="font-display mt-2 text-base font-semibold text-[var(--text)]">
                  {l.name}
                </h3>
                <p className="mt-1 text-sm text-[var(--text-dim)]">{l.market}</p>
                <p className="font-mono-ui mt-2 text-xs text-[var(--gold)]">{l.note}</p>
              </div>
            ))}
          </div>
        )}

        {active === "strategy" && (
          <div className="space-y-8">
            <div className="panel p-6">
              <h3 className="font-display text-lg font-semibold text-[var(--text)]">
                Posting cadence
              </h3>
              <p className="mt-2 text-sm text-[var(--text-dim)]">
                {howWeWork.postingStrategy.frequency}
              </p>
              <ul className="mt-3 space-y-1 text-sm text-[var(--text-dim)]">
                {howWeWork.postingStrategy.peakTimes.map((t) => (
                  <li key={t}>· {t}</li>
                ))}
              </ul>
            </div>

            <div className="panel p-6">
              <h3 className="font-display mb-4 text-lg font-semibold text-[var(--text)]">
                Content mix
              </h3>
              <div className="space-y-3">
                {howWeWork.postingStrategy.contentMix.map((m) => (
                  <div key={m.label}>
                    <div className="mb-1 flex justify-between text-xs text-[var(--text-dim)]">
                      <span>{m.label}</span>
                      <span className="font-mono-ui">{m.value}%</span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-white/5">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[var(--gold)] to-[var(--crimson)]"
                        style={{ width: `${m.value}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="panel p-6">
              <h3 className="font-display text-lg font-semibold text-[var(--text)]">
                Audience
              </h3>
              <ul className="mt-3 space-y-1 text-sm text-[var(--text-dim)]">
                {howWeWork.audience.map((a) => (
                  <li key={a}>· {a}</li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
