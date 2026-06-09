"use client";
import { useState } from "react";
import Image from "next/image";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav
      className="bg-[#F7F5F1]/98 pt-12"
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2.5 py-1">
          <Image
            src="/rafi-logo.svg"
            alt="Rafi"
            width={150}
            height={40}
            className="w-auto"
            style={{ height: "120px" }}
            priority
          />
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {[
            ["Features", "#features"],
            ["For Professionals", "#for-who"],
            ["Why Us", "#why"],
            ["Privacy", "#privacy"],
          ].map(([label, href]) => (
            <a
              key={label}
              href={href}
              className="text-muted text-sm font-medium hover:text-dk transition-colors"
            >
              {label}
            </a>
          ))}
        </div>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href="#cta"
            className="text-sm font-semibold text-body hover:text-dk transition-colors"
          >
            Contact
          </a>
          <a
            href="#cta"
            className="relative inline-flex items-center gap-1.5 text-sm font-bold px-5 py-2.5 rounded-full transition-all duration-200 text-white"
            style={{
              background: "linear-gradient(135deg, #D4845A 0%, #BC6840 100%)",
              boxShadow: "0 2px 12px rgba(212,132,90,0.35), inset 0 1px 0 rgba(255,255,255,0.15)",
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.boxShadow = "0 4px 18px rgba(212,132,90,0.5), inset 0 1px 0 rgba(255,255,255,0.15)";
              e.currentTarget.style.transform = "translateY(-1px)";
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.boxShadow = "0 2px 12px rgba(212,132,90,0.35), inset 0 1px 0 rgba(255,255,255,0.15)";
              e.currentTarget.style.transform = "translateY(0)";
            }}
          >
            Request Demo
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <div className="w-5 flex flex-col gap-1.5">
            <span className={`block h-0.5 bg-dk transition-all ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
            <span className={`block h-0.5 bg-dk transition-all ${menuOpen ? "opacity-0" : ""}`} />
            <span className={`block h-0.5 bg-dk transition-all ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
          </div>
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-[#F7F5F1] border-t border-neu px-6 py-4 flex flex-col gap-4">
          {[
            ["Features", "#features"],
            ["For Professionals", "#for-who"],
            ["Why Us", "#why"],
            ["Privacy", "#privacy"],
          ].map(([label, href]) => (
            <a
              key={label}
              href={href}
              className="text-muted text-sm font-medium hover:text-dk"
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </a>
          ))}
          <a
            href="#cta"
            className="text-white text-sm font-bold px-5 py-2.5 rounded-full text-center"
            style={{ background: "linear-gradient(135deg, #D4845A 0%, #BC6840 100%)", boxShadow: "0 2px 12px rgba(212,132,90,0.3)" }}
            onClick={() => setMenuOpen(false)}
          >
            Request Demo
          </a>
        </div>
      )}
    </nav>
  );
}
