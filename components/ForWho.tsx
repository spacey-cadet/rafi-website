"use client";
import { useEffect, useRef } from "react";

const counselorFeats = [
  {
    title: "Flagged person monitoring",
    desc: "See at-risk people ranked by urgency before they reach out",
  },
  {
    title: "Conversation review",
    desc: "Access session transcripts (with person consent) to prepare for handoffs",
  },
  {
    title: "Intervention scheduling",
    desc: "Book follow-ups directly from the dashboard without leaving the platform",
  },
];

const uniFeats = [
  {
    title: "Campus trend analytics",
    desc: "Anonymised wellbeing data across faculties, year groups, and campuses",
  },
  {
    title: "Risk trend tracking",
    desc: "Identify high-stress periods like exams before they peak",
  },
  {
    title: "Resource planning support",
    desc: "Data-driven recommendations for counseling staffing needs",
  },
];

export default function ForWho() {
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
    <section className="py-24 px-6" style={{ background: "#F7F5F1" }} id="for-who">
      <div className="max-w-6xl mx-auto">
        <span className="text-or text-xs font-bold uppercase tracking-widest block mb-3">
          Built for everyone on campus
        </span>
        <h2 className="font-serif text-dk text-[clamp(1.8rem,2.8vw,2.6rem)] leading-tight mb-12 max-w-2xl">
          Tools for people. Visibility for professionals. Insights for
          institutions.
        </h2>

        <div ref={ref} className="fade-in grid md:grid-cols-2 gap-6">
          {/* Counselors */}
          <div className="bg-white rounded-3xl border border-neu p-7">
            <span className="inline-block bg-or-light text-or-dark text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-5">
              For professionals
            </span>
            <h3 className="font-serif text-dk text-xl mb-2">
              Mental Health Professional Dashboard
            </h3>
            <p className="text-muted text-sm leading-relaxed mb-6">
              Give mental health professionals tools, not extra work. The dashboard surfaces the
              people who need them most, with full context — so every session
              starts informed.
            </p>
            <div className="space-y-3">
              {counselorFeats.map((f) => (
                <div key={f.title} className="flex items-start gap-3 bg-neu-2 rounded-2xl p-4">
                  <div>
                    <p className="text-sm font-semibold text-dk mb-0.5">{f.title}</p>
                    <p className="text-muted text-xs leading-relaxed">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Universities */}
          <div className="bg-white rounded-3xl border border-neu p-7">
            <span className="inline-block bg-tl-light text-tl-dark text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-5">
              For universities
            </span>
            <h3 className="font-serif text-dk text-xl mb-2">
              Institutional wellbeing insights
            </h3>
            <p className="text-muted text-sm leading-relaxed mb-6">
              Administrators gain population-level visibility into mental
              health trends — enabling smarter resource allocation and proactive
              policy-making.
            </p>
            <div className="space-y-3">
              {uniFeats.map((f) => (
                <div key={f.title} className="flex items-start gap-3 bg-neu-2 rounded-2xl p-4">
                  <div>
                    <p className="text-sm font-semibold text-dk mb-0.5">{f.title}</p>
                    <p className="text-muted text-xs leading-relaxed">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
