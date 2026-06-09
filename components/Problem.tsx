"use client";
import { useEffect, useRef } from "react";

const stats = [
  {
    n: "1 in 3",
    desc: "university students experience significant psychological distress during their studies",
  },
  {
    n: "76%",
    desc: "never seek professional mental health support due to stigma or access barriers",
  },
  {
    n: "2–3 wks",
    desc: "average wait time for a counseling appointment at Kenyan universities",
  },
  {
    n: "1 : 4000",
    desc: "typical counselor-to-student ratio in Kenyan higher education institutions",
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
              Students are struggling in silence
            </h2>
            <div className="space-y-4 text-muted leading-relaxed">
              <p>
                Many university students face anxiety, burnout, loneliness,
                financial pressure, and academic stress daily. Yet most never
                seek help — not because they don't need it, but because the
                barriers are too high.
              </p>
              <p>
                Traditional counseling services are overwhelmed and understaffed.
                Students wait weeks for appointments while their struggles
                compound. Early intervention is nearly impossible at scale.
              </p>
              <p className="text-body font-medium">
                Rafi changes that — by being available the moment a student
                needs support, not a fortnight later.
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
