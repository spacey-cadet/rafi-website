import Hero from "@/components/Hero";
import Problem from "@/components/Problem";
import WhatIs from "@/components/WhatIs";
import Features from "@/components/Features";
import ForWho from "@/components/ForWho";
import WhyDifferent from "@/components/WhyDifferent";
import Escalation from "@/components/Escalation";
import Privacy from "@/components/Privacy";
import TechFoundation from "@/components/TechFoundation";
import Universities from "@/components/Universities";
import CTA from "@/components/CTA";

export default function Home() {
  return (
    <main>
      <Hero />
      <Problem />
      <WhatIs />
      <Features />
      <ForWho />
      <WhyDifferent />
      <Escalation />
      <Privacy />
      <TechFoundation />
      <Universities />
      <CTA />
    </main>
  );
}
