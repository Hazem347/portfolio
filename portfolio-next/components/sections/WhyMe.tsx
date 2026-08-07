"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WeaveCard } from "@/components/ui/WeaveCard";
import { Globe, ShieldCheck, Layers, Users } from "lucide-react";

const differentiators = [
  {
    icon: Globe,
    title: "Multilingual Global Communication",
    description:
      "I communicate directly in 6 languages — Turkmen, Urdu, English, Persian/Dari, Turkish, and Uzbek. No translator needed, no brief lost in interpretation. For international clients, this isn't a nice-to-have; it's the difference between a smooth project and a frustrating one.",
    highlight: "6 languages · direct client communication",
    color: "#3B6EFF",
  },
  {
    icon: Users,
    title: "Cross-Domain Professional Reliability",
    description:
      "Before code, I ran international operations: supply chain logistics, client account management, financial record-keeping, deadline-driven delivery across time zones. That background is why I treat your project like a professional contract, not a side gig.",
    highlight: "Operations experience · deadline-proven",
    color: "#00E5FF",
  },
  {
    icon: Layers,
    title: "Design + Development in One Person",
    description:
      "Most developers hand off to a designer, then back again. I do both — UI/UX design, graphic design, and full-stack development under one roof. That means faster turnaround, fewer handoff gaps, and a site that's visually coherent because one person made every decision.",
    highlight: "No designer gap · faster delivery",
    color: "#C9A15A",
  },
  {
    icon: ShieldCheck,
    title: "Security-Conscious by Default",
    description:
      "I've studied network traffic analysis, conducted real vulnerability audits on Flask applications, and trained on phishing/social-engineering defences. Security-conscious development isn't an add-on service — it's embedded in every line of code I write.",
    highlight: "Security audited · hardened by default",
    color: "#4ADE80",
  },
];

export function WhyMe() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="why-me" className="section-padding relative">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-accent-amber/20 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading
          eyebrow="Why Me"
          title="What Sets Me"
          highlight="Apart"
          centered
          description="Four real differentiators — not buzzwords, but verifiable distinctions that change what working together actually looks like."
        />

        <div ref={ref} className="grid md:grid-cols-2 gap-6">
          {differentiators.map(({ icon: Icon, title, description, highlight, color }, i) => (
            <WeaveCard key={title} delay={i * 0.1} className="p-8">
              <div className="flex items-start gap-5 mb-5">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-all duration-300 group-hover:scale-110 bg-surface-light/30 border border-white/5 group-hover:border-opacity-30"
                >
                  <Icon size={22} className="text-text-muted transition-colors group-hover:text-current" style={{ color: "var(--hover-color)" }} />
                  <style>{`.group:hover svg { color: ${color} !important; }`}</style>
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-text-primary mb-2 leading-snug">
                    {title}
                  </h3>
                  <span
                    className="text-[10px] uppercase font-semibold px-3 py-1 rounded-full border border-white/5 bg-surface/50 text-text-muted"
                  >
                    {highlight}
                  </span>
                </div>
              </div>

              <p className="text-text-muted text-sm leading-relaxed font-light">{description}</p>
            </WeaveCard>
          ))}
        </div>
      </div>
    </section>
  );
}
