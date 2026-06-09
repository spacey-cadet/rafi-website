"use client";
import { useEffect, useRef } from "react";

const tiers = [
  {
    label: "Level 1 — Routine",
    dotColor: "bg-green-400",
    labelCls: "bg-green-400/15 text-green-600",
    title: "AI handles independently",
    desc: "Everyday stress, academic pressure, mild anxiety. The AI provides coping strategies, guided exercises, and resource links. Session notes logged for trend monitoring.",
  },
  {
    label: "Level 2 — Moderate risk",
    dotColor: "bg-or",
    labelCls: "bg-or-light text-or-dark",
    title: "Mental health professional alerted",
    desc: "Persistent distress, self-worth concerns, social isolation. AI flags the session and notifies the mental health professional dashboard. Warm handoff offered to the person.",
  },
  {
    label: "Level 3 — Crisis",
    dotColor: "bg-red-400",
    labelCls: "bg-red-100 text-red-700",
    title: "Immediate professional connect",
    desc: "Suicidal ideation or self-harm signals detected. Mental health professional is immediately paged. Emergency contacts and Befrienders Kenya hotline presented. Session fully transferred.",
  },
];

const quickStats = [
  { n: "94%", l: "Resolved by AI", c: "text-green-400" },
  { n: "4 min", l: "Avg mental health professional response", c: "text-or" },
  { n: "100%", l: "Crisis cases escalated", c: "text-white" },
];

export default function Escalation() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("visible")),
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="py-24 px-6" style={{ background: "#F7F5F1" }} id="escalation">
      <div className="max-w-6xl mx-auto">
        <span className="text-or text-xs font-bold uppercase tracking-widest block mb-3">
          Safety first
        </span>
        <h2 className="font-serif text-dk text-[clamp(1.8rem,2.8vw,2.6rem)] leading-tight mb-4">
          Escalation when it matters most
        </h2>
        <p className="text-muted text-lg leading-relaxed mb-12 max-w-xl">
          Rafi knows its limits. A smart triage system ensures no person in
          crisis is left without human support.
        </p>

        <div ref={ref} className="fade-in grid md:grid-cols-3 gap-5 mb-8">
          {tiers.map((t) => (
            <div
              key={t.title}
              className="bg-neu-2 border border-neu rounded-3xl p-6 card-hover"
            >
              <div className={`inline-flex items-center gap-2 text-xs font-bold px-3 py-1.5 rounded-full mb-5 ${t.labelCls}`}>
                <span className={`w-2 h-2 rounded-full ${t.dotColor}`} />
                {t.label}
              </div>
              <h3 className="font-serif text-dk text-lg mb-2">{t.title}</h3>
              <p className="text-muted text-sm leading-relaxed">{t.desc}</p>
            </div>
          ))}
        </div>

        {/* Counselor dashboard callout */}
        <div className="rounded-3xl p-7 grid md:grid-cols-2 gap-8 items-center" style={{ background: "#1A1714" }}>
          <div>
            <span className="text-xs font-bold uppercase tracking-widest block mb-2" style={{ color: "#00A8BC" }}>
              Mental Health Professional Dashboard
            </span>
            <h3 className="font-serif text-white text-xl mb-3">
              Mental health professionals stay in control
            </h3>
            <p className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.7)" }}>
              A real-time dashboard shows session risk levels across the
              body, flagged cases, and complete conversation context — so
              mental health professionals can act fast with full information.
            </p>
          </div>
          <div className="flex gap-4 flex-wrap">
            {quickStats.map((s) => (
              <div
                key={s.n}
                className="rounded-2xl px-5 py-4 text-center flex-1 min-w-[110px]"
                style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.1)" }}
              >
                <span className="font-serif text-2xl font-bold block mb-1" style={{ color: s.c === "text-green-400" ? "#4ADE80" : s.c === "text-or" ? "#D4845A" : "#FFFFFF" }}>
                  {s.n}
                </span>
                <span className="text-xs" style={{ color: "rgba(255,255,255,0.6)" }}>{s.l}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
