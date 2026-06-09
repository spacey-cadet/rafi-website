"use client";
import { useState } from "react";

export default function CTA() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <section
      className="py-28 px-6 relative overflow-hidden"
      id="cta"
      style={{ background: "#F7F5F1" }}
    >
      {/* Dual radial bloom: amber top-right, teal bottom-left */}
      <div
        className="absolute pointer-events-none"
        style={{
          width: 900,
          height: 900,
          top: -250,
          right: -200,
          background: "radial-gradient(circle, rgba(212,132,90,0.07) 0%, rgba(212,132,90,0.025) 40%, transparent 65%)",
        }}
      />
      <div
        className="absolute pointer-events-none"
        style={{
          width: 700,
          height: 700,
          bottom: -200,
          left: -150,
          background: "radial-gradient(circle, rgba(0,168,188,0.05) 0%, rgba(0,168,188,0.015) 45%, transparent 65%)",
        }}
      />

      {/* Faint centre radial — adds warmth to the whole section */}
      <div
        className="absolute pointer-events-none"
        style={{
          width: 1000,
          height: 600,
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          background: "radial-gradient(ellipse, rgba(212,132,90,0.035) 0%, transparent 60%)",
        }}
      />

      <div className="max-w-4xl mx-auto relative">
        {/* Section header */}
        <div className="text-center mb-14">
          <span
            className="inline-block text-xs font-bold uppercase tracking-widest mb-4"
            style={{ color: "#B86A40" }}
          >
            Get Started
          </span>
          <h2
            className="font-serif text-[clamp(2rem,3.5vw,3rem)] leading-tight mb-4"
            style={{ color: "#1A1714" }}
          >
            Transform student wellbeing<br className="hidden md:block" /> at your institution
          </h2>
          <p className="text-lg leading-relaxed max-w-xl mx-auto" style={{ color: "#7A7468" }}>
            Rafi helps universities move from reactive counseling to proactive,
            always-on student support — starting with your next semester.
          </p>
        </div>

        {/* Two-column layout */}
        <div className="grid md:grid-cols-5 gap-8 items-start">
          {/* Left: CTA + trust signals */}
          <div className="md:col-span-2 flex flex-col gap-6">
            <div className="flex flex-col gap-3">
              <button
                className="w-full font-bold px-6 py-3.5 rounded-full transition-all duration-200 text-sm text-white"
                style={{
                  background: "linear-gradient(135deg, #D4845A 0%, #BC6840 100%)",
                  boxShadow: "0 4px 20px rgba(212,132,90,0.35), inset 0 1px 0 rgba(255,255,255,0.15)",
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.boxShadow = "0 6px 28px rgba(212,132,90,0.5), inset 0 1px 0 rgba(255,255,255,0.15)";
                  e.currentTarget.style.transform = "translateY(-1px)";
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.boxShadow = "0 4px 20px rgba(212,132,90,0.35), inset 0 1px 0 rgba(255,255,255,0.15)";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                Schedule a Demo
              </button>
              <button
                className="w-full font-semibold px-6 py-3.5 rounded-full transition-all text-sm"
                style={{
                  background: "rgba(255,255,255,0.7)",
                  border: "1px solid rgba(212,132,90,0.25)",
                  color: "#B86A40",
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.borderColor = "rgba(212,132,90,0.5)";
                  e.currentTarget.style.background = "rgba(255,255,255,0.95)";
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.borderColor = "rgba(212,132,90,0.25)";
                  e.currentTarget.style.background = "rgba(255,255,255,0.7)";
                }}
              >
                Join Pilot Program
              </button>
            </div>

            <div className="flex flex-col gap-4" style={{ borderTop: "1px solid #E8E6E1", paddingTop: "1.5rem" }}>
              {[
                "Free pilot for partner universities",
                "Student data stays on-premise",
                "Live in under 2 weeks",
                "Dedicated onboarding support",
              ].map((text) => (
                <div key={text} className="flex items-start gap-3">
                  <span className="text-sm leading-relaxed" style={{ color: "#7A7468" }}>{text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Contact form */}
          <div
            className="md:col-span-3 rounded-3xl p-7"
            style={{
              background: "linear-gradient(155deg, #FFFFFF 0%, #FAF8F5 100%)",
              border: "1px solid rgba(0,0,0,0.07)",
              boxShadow: "0 4px 24px rgba(0,0,0,0.05), inset 0 1px 0 rgba(255,255,255,0.9)",
            }}
          >
            {submitted ? (
              <div className="text-center py-10">
                <h3 className="font-serif text-xl mb-2" style={{ color: "#1A1714" }}>Message sent!</h3>
                <p className="text-sm" style={{ color: "#7A7468" }}>We'll be in touch within 24 hours.</p>
              </div>
            ) : (
              <>
                <h3 className="font-serif text-xl mb-6" style={{ color: "#1A1714" }}>Get in touch</h3>
                <div className="grid sm:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="text-xs font-semibold block mb-1.5" style={{ color: "#A09890" }}>Your name</label>
                    <input
                      type="text"
                      placeholder="Dr. Jane Wanjiku"
                      className="w-full rounded-xl px-4 py-2.5 text-sm outline-none transition-colors"
                      style={{
                        background: "#F4F2EE",
                        border: "1px solid #E0DDD8",
                        color: "#1A1714",
                      }}
                      onFocus={(e) => (e.target.style.borderColor = "#D4845A")}
                      onBlur={(e) => (e.target.style.borderColor = "#E0DDD8")}
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold block mb-1.5" style={{ color: "#A09890" }}>Institution</label>
                    <input
                      type="text"
                      placeholder="Kenyatta University"
                      className="w-full rounded-xl px-4 py-2.5 text-sm outline-none transition-colors"
                      style={{
                        background: "#F4F2EE",
                        border: "1px solid #E0DDD8",
                        color: "#1A1714",
                      }}
                      onFocus={(e) => (e.target.style.borderColor = "#D4845A")}
                      onBlur={(e) => (e.target.style.borderColor = "#E0DDD8")}
                    />
                  </div>
                </div>
                <div className="mb-4">
                  <label className="text-xs font-semibold block mb-1.5" style={{ color: "#A09890" }}>Email address</label>
                  <input
                    type="email"
                    placeholder="j.wanjiku@ku.ac.ke"
                    className="w-full rounded-xl px-4 py-2.5 text-sm outline-none transition-colors"
                    style={{
                      background: "#F4F2EE",
                      border: "1px solid #E0DDD8",
                      color: "#1A1714",
                    }}
                    onFocus={(e) => (e.target.style.borderColor = "#D4845A")}
                    onBlur={(e) => (e.target.style.borderColor = "#E0DDD8")}
                  />
                </div>
                <div className="mb-5">
                  <label className="text-xs font-semibold block mb-1.5" style={{ color: "#A09890" }}>Message (optional)</label>
                  <textarea
                    rows={3}
                    placeholder="Tell us about your institution's counseling needs…"
                    className="w-full rounded-xl px-4 py-2.5 text-sm outline-none transition-colors resize-none"
                    style={{
                      background: "#F4F2EE",
                      border: "1px solid #E0DDD8",
                      color: "#1A1714",
                    }}
                    onFocus={(e) => (e.target.style.borderColor = "#D4845A")}
                    onBlur={(e) => (e.target.style.borderColor = "#E0DDD8")}
                  />
                </div>
                <button
                  onClick={() => setSubmitted(true)}
                  className="w-full font-bold py-3 rounded-xl transition-all duration-200 text-sm text-white"
                  style={{
                    background: "linear-gradient(135deg, #D4845A 0%, #BC6840 100%)",
                    boxShadow: "0 4px 16px rgba(212,132,90,0.35)",
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.boxShadow = "0 6px 24px rgba(212,132,90,0.5)";
                    e.currentTarget.style.transform = "translateY(-1px)";
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.boxShadow = "0 4px 16px rgba(212,132,90,0.35)";
                    e.currentTarget.style.transform = "translateY(0)";
                  }}
                >
                  Send Message
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
