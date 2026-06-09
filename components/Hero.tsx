"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";

const chatMessages = [
  {
    role: "ai",
    text: "Habari! I'm here whenever you need someone to talk to. How are you feeling today?",
    chips: [{ label: "Neutral", type: "tl" }],
  },
  {
    role: "user",
    text: "Exams are in two weeks and I haven't been sleeping. I feel so overwhelmed.",
  },
  {
    role: "ai",
    text: "That sounds really exhausting — carrying exam pressure while running on little sleep. You're not alone. What's weighing on you most right now?",
    chips: [
      { label: "Stress detected", type: "or" },
      { label: "Sleep concern", type: "tl" },
    ],
  },
];

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    setTimeout(() => el.classList.add("visible"), 100);
  }, []);

  return (
    <section
      className="relative pt-10 pb-0 px-6 overflow-hidden"
      style={{
        background: "#F7F5F1",
      }}
    >
      {/* Radial amber bloom — top right */}
      <div
        className="absolute pointer-events-none"
        style={{
          width: 900,
          height: 900,
          top: -300,
          right: -250,
          background: "radial-gradient(circle, rgba(212,132,90,0.07) 0%, rgba(212,132,90,0.025) 40%, transparent 70%)",
        }}
      />
      {/* Radial teal bloom — bottom left */}
      <div
        className="absolute pointer-events-none"
        style={{
          width: 700,
          height: 700,
          bottom: -100,
          left: -200,
          background: "radial-gradient(circle, rgba(0,168,188,0.05) 0%, transparent 65%)",
        }}
      />

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-end relative">
        {/* Left: copy */}
        <div ref={ref} className="fade-in pb-16">

          <h1
            className="font-serif leading-[1.08] mb-5 text-[clamp(2.4rem,4vw,3.6rem)]"
            style={{ color: "#1A1714" }}
          >
            24/7 Mental Health<br className="hidden md:block" /> Support for<br className="hidden md:block" />{" "}
            <span style={{ color: "#D4845A" }}>University Students</span>
          </h1>

          <p className="text-lg leading-relaxed mb-8 max-w-[520px]" style={{ color: "#7A7468" }}>
            Rafi provides immediate emotional support, tracks wellbeing
            trends, identifies students at risk, and connects them with human
            counselors — exactly when it matters.
          </p>

          <div className="flex flex-wrap gap-3">
            <a
              href="#cta"
              className="inline-flex items-center gap-2 font-bold px-6 py-3 rounded-full transition-all duration-200 text-sm text-white"
              style={{
                background: "linear-gradient(135deg, #D4845A 0%, #BC6840 100%)",
                boxShadow: "0 4px 20px rgba(212,132,90,0.3), inset 0 1px 0 rgba(255,255,255,0.15)",
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.boxShadow = "0 6px 28px rgba(212,132,90,0.45), inset 0 1px 0 rgba(255,255,255,0.15)";
                e.currentTarget.style.transform = "translateY(-1px)";
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.boxShadow = "0 4px 20px rgba(212,132,90,0.3), inset 0 1px 0 rgba(255,255,255,0.15)";
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              Request Demo
            </a>
            <a
              href="#features"
              className="inline-flex items-center gap-2 font-semibold px-6 py-3 rounded-full transition-all text-sm"
              style={{
                border: "1px solid #E0DDD8",
                color: "#7A7468",
                background: "rgba(255,255,255,0.5)",
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.borderColor = "#D4845A";
                e.currentTarget.style.color = "#B86A40";
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.borderColor = "#E0DDD8";
                e.currentTarget.style.color = "#7A7468";
              }}
            >
              See Features
            </a>
            <a
              href="#cta"
              className="inline-flex items-center gap-2 font-semibold px-6 py-3 rounded-full transition-all text-sm"
              style={{
                border: "1px solid #E0DDD8",
                color: "#7A7468",
                background: "rgba(255,255,255,0.5)",
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.borderColor = "#D4845A";
                e.currentTarget.style.color = "#B86A40";
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.borderColor = "#E0DDD8";
                e.currentTarget.style.color = "#7A7468";
              }}
            >
              Partner With Us
            </a>
          </div>

          {/* Stats bar */}
          <div
            className="flex flex-wrap gap-8 mt-10 pt-8"
            style={{ borderTop: "1px solid #E8E6E1" }}
          >
            {[
              { n: "24/7", l: "Always available" },
              { n: "English & Swahili", l: "Bilingual support" },
              { n: "100%", l: "Crisis escalation rate" },
            ].map((s) => (
              <div key={s.n}>
                <span className="font-serif text-2xl font-bold block" style={{ color: "#D4845A" }}>
                  {s.n}
                </span>
                <span className="text-xs" style={{ color: "#A09890" }}>{s.l}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right: chat mockup */}
        <div
          className="rounded-t-3xl p-5"
          style={{
            background: "linear-gradient(160deg, #FFFFFF 0%, #F8F6F2 100%)",
            border: "1px solid #E8E6E1",
            borderBottom: "none",
            boxShadow: "0 -2px 0 0 #E8E6E1, 0 8px 40px rgba(0,0,0,0.06), inset 0 1px 0 rgba(255,255,255,0.9)",
          }}
        >
          {/* Chat header */}
          <div
            className="rounded-2xl p-4 flex items-center gap-3 mb-4"
            style={{ background: "#F4F2EE", border: "1px solid #E8E6E1" }}
          >
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 overflow-hidden"
              style={{ background: "#EDE9E3", border: "1px solid #DDD9D2" }}
            >
              <Image src="/rafi-logo.svg" alt="Rafi" width={32} height={32} className="w-7 h-7 object-contain" />
            </div>
            <div className="flex-1">
              <span className="block text-sm font-semibold" style={{ color: "#1A1714" }}>
                Rafi Scholar
              </span>
              <span className="text-xs" style={{ color: "#A09890" }}>
                Wellbeing Companion · JKUAT
              </span>
            </div>
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 chat-dot" />
          </div>

          {/* Messages */}
          <div className="flex flex-col gap-3">
            {chatMessages.map((msg, i) => (
              <div key={i} className={`max-w-[86%] ${msg.role === "user" ? "ml-auto" : ""}`}>
                <div
                  className="rounded-2xl px-4 py-3 text-sm leading-relaxed"
                  style={
                    msg.role === "ai"
                      ? {
                          background: "#F4F2EE",
                          color: "#3A3530",
                          border: "1px solid #E8E6E1",
                          borderTopLeftRadius: "4px",
                        }
                      : {
                          background: "linear-gradient(135deg, #D4845A 0%, #BC6840 100%)",
                          color: "white",
                          borderTopRightRadius: "4px",
                        }
                  }
                >
                  {msg.text}
                  {msg.chips && (
                    <div className="flex gap-2 mt-2 flex-wrap">
                      {msg.chips.map((c) => (
                        <span
                          key={c.label}
                          className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full"
                          style={
                            c.type === "tl"
                              ? { background: "rgba(0,168,188,0.1)", color: "#0088A0" }
                              : { background: "rgba(212,132,90,0.12)", color: "#B86A40" }
                          }
                        >
                          {c.label}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Input row */}
          <div
            className="flex items-center gap-2 mt-4 pt-4"
            style={{ borderTop: "1px solid #E8E6E1" }}
          >
            <input
              type="text"
              placeholder="Share what's on your mind…"
              className="flex-1 rounded-full px-4 py-2.5 text-sm outline-none"
              style={{
                background: "#F4F2EE",
                border: "1px solid #E0DDD8",
                color: "#3A3530",
                transition: "border-color 0.2s",
              }}
              onFocus={(e) => (e.target.style.borderColor = "#D4845A")}
              onBlur={(e) => (e.target.style.borderColor = "#E0DDD8")}
            />
            <button
              className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 transition-all"
              style={{ background: "linear-gradient(135deg, #D4845A 0%, #BC6840 100%)" }}
              onMouseOver={(e) => (e.currentTarget.style.opacity = "0.85")}
              onMouseOut={(e) => (e.currentTarget.style.opacity = "1")}
            >
              Send
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
