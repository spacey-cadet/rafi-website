"use client";
import { useEffect, useRef } from "react";

const pills = [
  "Emotionally intelligent",
  "Culturally aware",
  "Evidence-based",
  "University-integrated",
  "Privacy-first",
  "Bilingual (EN / SW)",
];

const insights = [
  { label: "Mood improving", value: "+18% this week", valueColor: "text-tl-dark" },
  { label: "Sessions this week", value: "3 sessions", valueColor: "text-or-dark" },
  { label: "Risk level", value: "Low", valueColor: "text-green-600" },
  { label: "Top stressor", value: "Academic exams", valueColor: "text-body" },
];

export default function WhatIs() {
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
    <section className="py-24 px-6" style={{ background: "#F7F5F1" }} id="what">
      <div className="max-w-6xl mx-auto">
        <div ref={ref} className="fade-in grid md:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div>
            <span className="text-or text-xs font-bold uppercase tracking-widest block mb-3">
              What is Rafi?
            </span>
            <h2 className="font-serif text-dk text-[clamp(1.8rem,2.8vw,2.6rem)] leading-tight mb-5">
              Proactive wellbeing, not reactive care
            </h2>
            <div className="space-y-4 text-muted leading-relaxed">
              <p>
                Rafi is an AI-powered mental wellbeing platform designed
                specifically for universities. People receive immediate
                emotional support any time of day, while mental health professionals gain the
                visibility they need to intervene before a crisis escalates.
              </p>
              <p>
                It's not a chatbot. It's a clinically-informed support system
                that understands context, detects risk, and knows when to bring
                in a human.
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5 mt-6">
              {pills.map((p) => (
                <span
                  key={p}
                  className="bg-white border border-neu rounded-full px-4 py-1.5 text-sm font-medium text-body"
                >
                  {p}
                </span>
              ))}
            </div>
          </div>

          {/* Right: insight card */}
          <div className="bg-white rounded-3xl border border-neu p-6 shadow-sm">
            <p className="text-xs font-bold uppercase tracking-widest text-muted mb-5">
              Person wellbeing snapshot
            </p>
            <div className="space-y-3">
              {insights.map((row) => (
                <div
                  key={row.label}
                  className="flex justify-between items-center bg-neu-2 rounded-xl px-4 py-3"
                >
                  <span className="text-sm text-body">
                    {row.label}
                  </span>
                  <span className={`text-sm font-semibold ${row.valueColor}`}>
                    {row.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
