"use client";
import { useEffect, useRef } from "react";

const moodData = [
  { label: "Calm", pct: 72, color: "bg-tl" },
  { label: "Stressed", pct: 44, color: "bg-or" },
  { label: "Anxious", pct: 21, color: "bg-red-400" },
];

const weekBars = [40, 55, 65, 50, 75, 80, 90];

export default function Features() {
  const ref = useRef<HTMLDivElement>(null);
  const barsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => e.isIntersecting && e.target.classList.add("visible")),
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);

    const barsObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const fills = e.target.querySelectorAll<HTMLElement>(".mood-bar-fill");
            fills.forEach((el) => {
              el.style.width = el.dataset.width || "0%";
            });
          }
        });
      },
      { threshold: 0.3 }
    );
    if (barsRef.current) barsObserver.observe(barsRef.current);

    return () => {
      observer.disconnect();
      barsObserver.disconnect();
    };
  }, []);

  return (
    <section className="py-24 px-6" style={{ background: "#F7F5F1" }} id="features">
      <div className="max-w-6xl mx-auto">
        <span className="text-or text-xs font-bold uppercase tracking-widest block mb-3">
          Core features
        </span>
        <h2 className="font-serif text-dk text-[clamp(1.8rem,2.8vw,2.6rem)] leading-tight mb-12 max-w-xl">
          Everything a person needs. Everything a mental health professional wants.
        </h2>

        <div ref={ref} className="fade-in grid md:grid-cols-2 gap-5">
          {/* Card 1 — AI Companion */}
          <div className="bg-neu-2 border border-neu rounded-3xl p-7 card-hover">
            <h3 className="font-serif text-dk text-xl mb-2">
              AI counseling companion
            </h3>
            <p className="text-muted text-sm leading-relaxed mb-4">
              People access supportive, judgment-free conversations anytime.
              Responds with empathy grounded in evidence-based counseling
              frameworks.
            </p>
            <ul className="space-y-2">
              {[
                "Available 24/7 — no appointments needed",
                "English and Swahili language support",
                "Context-aware, personalized responses",
                "CBT and mindfulness-based techniques",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-muted border-b border-neu pb-2 last:border-0">
                  <span className="w-1.5 h-1.5 rounded-full bg-or flex-shrink-0 mt-1.5" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Card 2 — Mood Tracking */}
          <div className="bg-neu-2 border border-neu rounded-3xl p-7 card-hover">
            <h3 className="font-serif text-dk text-xl mb-2">
              Mood tracking &amp; wellbeing monitoring
            </h3>
            <p className="text-muted text-sm leading-relaxed mb-5">
              People log moods and visualize emotional trends over time —
              building self-awareness and spotting patterns before they become
              problems.
            </p>
            <div ref={barsRef} className="space-y-3">
              {moodData.map((bar) => (
                <div key={bar.label} className="flex items-center gap-3">
                  <span className="text-muted text-xs w-14 flex-shrink-0">{bar.label}</span>
                  <div className="flex-1 h-2 rounded-full bg-neu overflow-hidden">
                    <div
                      className={`mood-bar-fill h-full rounded-full ${bar.color}`}
                      style={{ width: "0%" }}
                      data-width={`${bar.pct}%`}
                    />
                  </div>
                  <span className="text-xs font-semibold text-body w-8 text-right">
                    {bar.pct}%
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Card 3 — Early Risk */}
          <div className="bg-neu-2 border border-neu rounded-3xl p-7 card-hover">
            <h3 className="font-serif text-dk text-xl mb-2">
              Early risk detection
            </h3>
            <p className="text-muted text-sm leading-relaxed mb-4">
              Rafi continuously analyzes conversations for signs of distress
              — catching struggling people early, before a crisis develops.
            </p>
            <ul className="space-y-2">
              {[
                "Multi-signal risk classification",
                "Detects subtle distress indicators",
                "Reduces time to intervention significantly",
                "Prioritizes urgent cases automatically",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-muted border-b border-neu pb-2 last:border-0">
                  <span className="w-1.5 h-1.5 rounded-full bg-or flex-shrink-0 mt-1.5" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Card 4 — Escalation */}
          <div className="bg-neu-2 border border-neu rounded-3xl p-7 card-hover">
            <h3 className="font-serif text-dk text-xl mb-2">
              Human mental health professional escalation
            </h3>
            <p className="text-muted text-sm leading-relaxed mb-4">
              AI support never replaces professional care. When risk is detected,
              the transition to a human mental health professional is smooth, warm, and immediate.
            </p>
            <ul className="space-y-2">
              {[
                "Three-tier escalation system",
                "Mental health professional receives full session context",
                "Person-consented handoff process",
                "Crisis resources surfaced instantly",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-muted border-b border-neu pb-2 last:border-0">
                  <span className="w-1.5 h-1.5 rounded-full bg-tl flex-shrink-0 mt-1.5" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Card 5 — Wide: Progress */}
          <div className="md:col-span-2 bg-neu-2 border border-neu rounded-3xl p-7 grid md:grid-cols-2 gap-8 items-center card-hover">
            <div>
              <h3 className="font-serif text-dk text-xl mb-2">
                Person reflection &amp; progress
              </h3>
              <p className="text-muted text-sm leading-relaxed mb-4">
                People can review past sessions, track their emotional growth
                over time, and recognize recurring patterns — turning every
                conversation into a step toward long-term wellbeing.
              </p>
              <ul className="space-y-2">
                {[
                  "Session history and summaries",
                  "Emotional trend visualization",
                  "Personalized coping strategy library",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-muted border-b border-neu pb-2 last:border-0">
                    <span className="w-1.5 h-1.5 rounded-full bg-or flex-shrink-0 mt-1.5" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Mini bar chart */}
            <div className="bg-white rounded-2xl border border-neu p-5">
              <p className="text-xs font-bold uppercase tracking-widest text-muted mb-4">
                Your progress this month
              </p>
              <div className="flex items-end gap-1.5 h-20 mb-3">
                {weekBars.map((h, i) => (
                  <div
                    key={i}
                    className="flex-1 rounded-t-sm"
                    style={{
                      height: `${h}%`,
                      backgroundColor:
                        i < 3 ? "#EDECE8" : i < 5 ? "rgba(212,132,90,0.6)" : "#00C1D6",
                    }}
                  />
                ))}
              </div>
              <div className="flex justify-between text-[11px] text-muted">
                <span>Wk 1</span>
                <span>Wk 2</span>
                <span>Wk 3</span>
                <span>Wk 4</span>
              </div>
              <div className="mt-4 pt-4 border-t border-neu text-sm">
                <span className="text-tl font-semibold">↑ Wellbeing score improving</span>
                <span className="text-muted"> — keep it up</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
