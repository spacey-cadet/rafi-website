"use client";
import { useEffect, useRef } from "react";

const privacyItems = [
  {
    title: "End-to-end encryption",
    desc: "Every conversation is encrypted in transit and at rest. No third party can access student session data.",
  },
  {
    title: "Consent-driven access",
    desc: "Counselors can only view session content with explicit student consent. Role-based access enforced at every level.",
  },
  {
    title: "Kenya DPA 2019 compliant",
    desc: "Fully compliant with Kenya's Data Protection Act 2019. Institutional data processed and stored locally where required.",
  },
  {
    title: "Secure cloud infrastructure",
    desc: "Built on enterprise-grade infrastructure with redundancy, monitoring, and penetration-tested security protocols.",
  },
  {
    title: "Anonymous option",
    desc: "Students can use Rafi anonymously. Zero stigma — no institutional login required to start a conversation.",
  },
  {
    title: "Privacy-first design",
    desc: "Data minimization by default. Only what's needed for care is stored. Students can delete their data at any time.",
  },
];

export default function Privacy() {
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
    <section className="py-24 px-6" style={{ background: "#F7F5F1" }} id="privacy">
      <div className="max-w-6xl mx-auto">
        <span className="text-or text-xs font-bold uppercase tracking-widest block mb-3">
          Privacy &amp; safety
        </span>
        <h2 className="font-serif text-dk text-[clamp(1.8rem,2.8vw,2.6rem)] leading-tight mb-4">
          Built for trust from the ground up
        </h2>
        <p className="text-muted text-lg leading-relaxed mb-12 max-w-xl">
          Mental health data is deeply personal. Rafi treats it that way —
          with end-to-end encryption, strict access controls, and full compliance
          with Kenyan law.
        </p>

        <div ref={ref} className="fade-in grid sm:grid-cols-2 md:grid-cols-3 gap-5">
          {privacyItems.map((item) => (
            <div
              key={item.title}
              className="bg-white border border-neu rounded-3xl p-6 card-hover"
            >
              <h3 className="font-serif text-dk text-lg mb-2">{item.title}</h3>
              <p className="text-muted text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
