"use client";
import Image from "next/image";

const nav = {
  Product: [
    { label: "AI Companion", href: "#features" },
    { label: "Counselor Dashboard", href: "#for-who" },
    { label: "Analytics", href: "#features" },
    { label: "Crisis Escalation", href: "#features" },
    { label: "Tech Foundation", href: "#tech" },
  ],
  Company: [
    { label: "About Rafi", href: "#" },
    { label: "Why Us", href: "#why" },
    { label: "Partner Universities", href: "#" },
    { label: "Pilot Program", href: "#cta" },
    { label: "Research", href: "#" },
  ],
  Resources: [
    { label: "Privacy & Security", href: "#privacy" },
    { label: "Kenya DPA 2019", href: "#" },
    { label: "Documentation", href: "#" },
    { label: "Student Guide", href: "#" },
  ],
  Contact: [
    { label: "Request Demo", href: "#cta" },
    { label: "partnerships@rafi.ac.ke", href: "mailto:partnerships@rafi.ac.ke" },
    { label: "JKUAT, Juja, Kenya", href: "#" },
  ],
};

export default function Footer() {
  return (
    <footer
      style={{
        background: "linear-gradient(180deg, #F0EDE7 0%, #EAE7E1 100%)",
        borderTop: "1px solid #E0DDD8",
      }}
    >
      <div className="max-w-6xl mx-auto px-6 pt-16 pb-10">
        <div className="grid md:grid-cols-5 gap-10 mb-14">
          {/* Brand column */}
          <div className="md:col-span-1">
            <a href="#" className="inline-block mb-5">
              <Image
                src="/rafi-logo.svg"
                alt="Rafi"
                width={90}
                height={36}
                style={{ height: "90px", width: "auto" }}
              />
            </a>
            <p className="text-sm leading-relaxed mb-6" style={{ color: "#8A8278" }}>
              24/7 mental wellbeing support for Kenyan university students. Built at JKUAT.
            </p>
            <div className="flex gap-2">
              <span
                className="text-[10px] font-bold uppercase tracking-wider rounded-lg px-3 py-1.5"
                style={{
                  color: "#B86A40",
                  background: "rgba(212,132,90,0.1)",
                  border: "1px solid rgba(212,132,90,0.2)",
                }}
              >
                Kenya DPA
              </span>
              <span
                className="text-[10px] font-bold uppercase tracking-wider rounded-lg px-3 py-1.5"
                style={{
                  color: "#0088A0",
                  background: "rgba(0,168,188,0.07)",
                  border: "1px solid rgba(0,168,188,0.15)",
                }}
              >
                ISO 27001
              </span>
            </div>
          </div>

          {/* Nav columns */}
          {Object.entries(nav).map(([group, links]) => (
            <div key={group}>
              <h4
                className="text-[10px] font-bold uppercase tracking-widest mb-5"
                style={{ color: "#B86A40" }}
              >
                {group}
              </h4>
              <ul className="flex flex-col gap-3">
                {links.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      className="text-sm transition-colors leading-relaxed"
                      style={{ color: "#8A8278" }}
                      onMouseOver={(e) => (e.currentTarget.style.color = "#3A3530")}
                      onMouseOut={(e) => (e.currentTarget.style.color = "#8A8278")}
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div style={{ borderTop: "1px solid #E0DDD8" }} />

        {/* Bottom bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-8">
          <p className="text-xs" style={{ color: "#B0ACA4" }}>
            © 2025 Rafi · Built at JKUAT · Nairobi, Kenya
          </p>
          <div className="flex flex-wrap gap-6">
            {["Privacy Policy", "Terms of Service", "Cookie Policy", "Accessibility"].map((label) => (
              <a
                key={label}
                href="#"
                className="text-xs transition-colors"
                style={{ color: "#B0ACA4" }}
                onMouseOver={(e) => (e.currentTarget.style.color = "#5A5450")}
                onMouseOut={(e) => (e.currentTarget.style.color = "#B0ACA4")}
              >
                {label}
              </a>
            ))}
          </div>
          <a
            href="#cta"
            className="text-xs font-bold px-4 py-2 rounded-full text-white transition-all"
            style={{
              background: "linear-gradient(135deg, #D4845A 0%, #BC6840 100%)",
              boxShadow: "0 2px 10px rgba(212,132,90,0.3)",
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.boxShadow = "0 4px 16px rgba(212,132,90,0.45)";
              e.currentTarget.style.transform = "translateY(-1px)";
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.boxShadow = "0 2px 10px rgba(212,132,90,0.3)";
              e.currentTarget.style.transform = "translateY(0)";
            }}
          >
            Request Demo
          </a>
        </div>
      </div>
    </footer>
  );
}
