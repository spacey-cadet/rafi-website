"use client";
import { useEffect, useRef } from "react";

const techItems = [
  { label: "Emotion classification engine" },
  { label: "Risk assessment models" },
  { label: "Facial emotion recognition (FER)" },
  { label: "Speech emotion recognition (SER)" },
  { label: "Multi-agent reasoning architecture" },
  { label: "Safety supervision layer" },
];

const flowSteps = [
  { n: "01", label: "Emotion\nClassifier", color: "bg-or-light border-or/30 text-or-dark" },
  { n: "02", label: "Causal\nAnalysis", color: "bg-tl-light border-tl/30 text-tl-dark" },
  { n: "03", label: "Strategy\nPlanner", color: "bg-or-light border-or/30 text-or-dark" },
  { n: "04", label: "Response\nGenerator", color: "bg-tl-light border-tl/30 text-tl-dark" },
];

export default function TechFoundation() {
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
    <section className="py-24 px-6" style={{ background: "#F7F5F1" }} id="tech">
      <div className="max-w-6xl mx-auto">
        <span className="text-or text-xs font-bold uppercase tracking-widest block mb-3">
          Technical foundation
        </span>
        <h2 className="font-serif text-dk text-[clamp(1.8rem,2.8vw,2.6rem)] leading-tight mb-4 max-w-lg">
          Powered by advanced AI
        </h2>
        <p className="text-muted text-lg leading-relaxed mb-12 max-w-xl">
          A multi-layer architecture designed specifically for the nuance and
          sensitivity required in mental health support.
        </p>

        <div ref={ref} className="fade-in">
          {/* Architecture flow */}
          <div className="bg-neu-2 rounded-3xl border border-neu p-8 mb-8">
            <p className="text-xs font-bold uppercase tracking-widest text-muted mb-6 text-center">
              Core AI pipeline
            </p>
            <div className="flex items-center justify-center gap-2 flex-wrap">
              {flowSteps.map((step, i) => (
                <div key={step.n} className="flex items-center gap-2">
                  <div className={`border rounded-2xl px-5 py-3 text-center min-w-[110px] ${step.color}`}>
                    <span className="text-xs font-bold block mb-1 opacity-60">{step.n}</span>
                    <span className="text-sm font-semibold whitespace-pre-line leading-tight">
                      {step.label}
                    </span>
                  </div>
                  {i < flowSteps.length - 1 && (
                    <span className="text-muted">→</span>
                  )}
                </div>
              ))}
            </div>
            <div className="mt-6 pt-6 border-t border-neu flex items-center justify-center gap-3 flex-wrap">
              <div className="bg-red-50 border border-red-200 text-red-700 rounded-full px-4 py-1.5 text-xs font-semibold">
                Safety supervision layer (always active)
              </div>
            </div>
          </div>

          {/* Tech chip grid */}
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-3">
            {techItems.map((t) => (
              <div
                key={t.label}
                className="flex items-center gap-3 bg-neu-2 border border-neu rounded-2xl px-5 py-4 hover:border-tl transition-colors"
              >
                <span className="text-sm font-medium text-body">{t.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
