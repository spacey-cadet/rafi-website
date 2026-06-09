"use client";

const unis = [
  "JKUAT",
  "University of Nairobi",
  "Kenyatta University",
  "Strathmore University",
  "Moi University",
  "Multimedia University",
];

export default function Universities() {
  return (
    <section className="py-16 px-6" style={{ background: "#F0EDE8", borderTop: "1px solid #E8E6E1", borderBottom: "1px solid #E8E6E1" }}>
      <div className="max-w-6xl mx-auto text-center">
        <p className="text-xs font-bold uppercase tracking-widest text-muted mb-8">
          Trusted by Kenyan universities
        </p>
        <div className="flex flex-wrap gap-3 justify-center">
          {unis.map((u) => (
            <div
              key={u}
              className="bg-white border border-neu rounded-2xl px-5 py-3 text-sm font-semibold text-muted hover:border-or hover:text-or-dark transition-colors cursor-default"
            >
              {u}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
