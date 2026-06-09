"use client";
import { useEffect, useRef } from "react";

const differentiators = [
  {
    accent: "or",
    title: "Understands emotions",
    desc: "Emotion classification reads beyond words — tone, phrasing, and emotional context are all considered before a response is generated.",
  },
  {
    accent: "tl",
    title: "Identifies root causes",
    desc: "A causal reasoning layer identifies underlying stressors — academic, financial, social — so responses address the actual problem, not just the surface symptom.",
  },
  {
    accent: "neutral",
    title: "Selects the right strategy",
    desc: "A planning module chooses from evidence-based counseling strategies — CBT, motivational interviewing, psychoeducation — matched to each person's situation.",
  },
  {
    accent: "or",
    title: "Responds with empathy",
    desc: "Responses are warm, human, and culturally appropriate — not clinical or robotic. Bilingual in English and Swahili.",
  },
  {
    accent: "tl",
    title: "Detects crisis signals",
    desc: "A dedicated safety supervision layer watches every conversation for crisis indicators and escalates immediately — no delay, no missed signals.",
  },
  {
    accent: "neutral",
    title: "Built for Kenya",
    desc: "Trained on the Kenyan university experience — local academic calendar, cultural context, and specific stressors that generic global products miss entirely.",
  },
];

const bigStats = [
  { n: "94%", l: "Sessions resolved by AI without escalation" },
  { n: "< 4 min", l: "Average mental health professional response on escalations" },
  { n: "12+", l: "Partner universities across Kenya" },
  { n: "100%", l: "Crisis cases escalated to human mental health professionals" },
];

const accentMap: Record<string, { iconBg: string; iconColor: string; titleColor: string; cardBg: string; cardBorder: string }> = {
  or: {
    iconBg: "rgba(212,132,90,0.1)",
    iconColor: "#B86A40",
    titleColor: "#1A1714",
    cardBg: "linear-gradient(145deg, #FFFCFA 0%, #FFF7F0 100%)",
    cardBorder: "rgba(212,132,90,0.15)",
  },
  tl: {
    iconBg: "rgba(0,168,188,0.08)",
    iconColor: "#0088A0",
    titleColor: "#1A1714",
    cardBg: "linear-gradient(145deg, #FAFCFD 0%, #F0F9FA 100%)",
    cardBorder: "rgba(0,168,188,0.12)",
  },
  neutral: {
    iconBg: "rgba(122,116,104,0.08)",
    iconColor: "#5A5450",
    titleColor: "#1A1714",
    cardBg: "linear-gradient(145deg, #FCFCFB 0%, #F4F2EE 100%)",
    cardBorder: "rgba(0,0,0,0.07)",
  },
};

export default function WhyDifferent() {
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
    <section
      className="py-24 px-6 relative overflow-hidden"
      id="why"
      style={{ background: "#F7F5F1" }}
    >
      {/* Amber radial bloom top-right */}
      <div
        className="absolute pointer-events-none"
        style={{
          width: 800,
          height: 800,
          top: -200,
          right: -200,
          background: "radial-gradient(circle, rgba(212,132,90,0.06) 0%, rgba(212,132,90,0.02) 45%, transparent 70%)",
        }}
      />
      {/* Teal radial bloom bottom-left */}
      <div
        className="absolute pointer-events-none"
        style={{
          width: 600,
          height: 600,
          bottom: -100,
          left: -150,
          background: "radial-gradient(circle, rgba(0,168,188,0.04) 0%, transparent 65%)",
        }}
      />

      <div className="max-w-6xl mx-auto relative">
        <span className="text-xs font-bold uppercase tracking-widest block mb-3" style={{ color: "#00A8BC" }}>
          Why Rafi is different
        </span>
        <h2 className="font-serif text-[clamp(1.8rem,2.8vw,2.6rem)] leading-tight mb-4" style={{ color: "#1A1714" }}>
          Multi-layer mental health intelligence
        </h2>
        <p className="text-lg leading-relaxed mb-12 max-w-xl" style={{ color: "#7A7468" }}>
          Instead of simple chatbot responses, Rafi understands what's
          underneath — the emotion, the cause, the right approach — and acts on it.
        </p>

        <div ref={ref} className="fade-in grid sm:grid-cols-2 md:grid-cols-3 gap-4 mb-12">
          {differentiators.map((d) => {
            const a = accentMap[d.accent];
            return (
              <div
                key={d.title}
                className="rounded-3xl p-6 transition-all duration-200 card-hover"
                style={{
                  background: a.cardBg,
                  border: `1px solid ${a.cardBorder}`,
                  boxShadow: "0 2px 12px rgba(0,0,0,0.03)",
                }}
              >
                <h3 className="font-serif text-lg mb-2" style={{ color: a.titleColor }}>{d.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "#7A7468" }}>{d.desc}</p>
              </div>
            );
          })}
        </div>

        {/* Stats strip */}
        <div
          className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-10"
          style={{ borderTop: "1px solid #E8E6E1" }}
        >
          {bigStats.map((s) => (
            <div key={s.n} className="text-center">
              <span className="font-serif text-[2.2rem] font-bold block mb-1" style={{ color: "#D4845A" }}>
                {s.n}
              </span>
              <span className="text-xs leading-relaxed" style={{ color: "#A09890" }}>{s.l}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
