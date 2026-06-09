"use client";
import { useEffect, useRef } from "react";

const stats = [
  {
    n: "1 in 4",
    desc: "Kenyans will experience a mental illness at some point in their lives",
  },
  {
    n: "75%",
    desc: "of Kenyans have no access to mental health services",
  },
  {
    n: "3–4 wks",
    desc: "average wait time for a mental health appointment in Kenya",
  },
  {
    n: "1 : 500,000",
    desc: "typical psychiatrist-to-population ratio in Kenya",
  },
];

export default function Problem() {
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
    <section className="py-24 px-6" style={{ background: "#F7F5F1" }} id="problem">
      <div className="max-w-6xl mx-auto">
        <div ref={ref} className="fade-in grid md:grid-cols-2 gap-16 items-center">
          {/* Text */}
          <div>
            <span className="text-or text-xs font-bold uppercase tracking-widest block mb-3">
              The problem
            </span>
            <h2 className="font-serif text-dk text-[clamp(1.8rem,2.8vw,2.6rem)] leading-tight mb-6">
              People are struggling in silence
            </h2>
            <div className="space-y-4 text-muted leading-relaxed">
              <p>
                Millions of People live with anxiety, depression, burnout, loneliness, and financial stress every day. Yet most never seek help — not because they don't need it, but because the barriers are too high.
              </p>
              <p>
                Mental health services are overwhelmed and understaffed. People wait weeks for appointments while their struggles compound. Early intervention is nearly impossible at scale.
              </p>
              <p className="text-body font-medium">
                Rafi changes that — by being available the moment a person needs support, not a fortnight later.
              </p>
            </div>
          </div>

          {/* Stats grid */}
          <div className="grid grid-cols-2 gap-4">
            {stats.map((s) => (
              <div
                key={s.n}
                className="bg-neu-2 border border-neu rounded-3xl p-6 text-center card-hover"
              >
                <span className="font-serif text-or text-[2.6rem] leading-none font-bold block mb-2">
                  {s.n}
                </span>
                <p className="text-muted text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
