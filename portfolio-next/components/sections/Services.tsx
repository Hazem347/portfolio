"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { WeaveCard } from "@/components/ui/WeaveCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  Globe, LayoutDashboard, Smartphone, Paintbrush,
  Code2, RefreshCw, Rocket, ShieldCheck,
} from "lucide-react";

const services = [
  {
    icon: Code2,
    title: "Portfolio Website Development",
    description:
      "Stunning personal or professional portfolios that convert visitors into clients — built with modern frameworks, premium animations, and conversion-optimised layouts.",
  },
  {
    icon: Globe,
    title: "Business Website Development",
    description:
      "Production-ready business sites that establish authority, communicate value clearly, and drive real enquiries — not just placeholder pages.",
  },
  {
    icon: LayoutDashboard,
    title: "Landing Page Design",
    description:
      "High-converting landing pages engineered around a single goal — sign-ups, sales, leads — with persuasive copy structure and tested UX patterns.",
  },
  {
    icon: Smartphone,
    title: "Responsive Website Development",
    description:
      "Every site I build works flawlessly across all devices — mobile-first, tablet-optimised, desktop-polished. Responsive is non-negotiable, not an add-on.",
  },
  {
    icon: RefreshCw,
    title: "Website Redesign",
    description:
      "Transform an outdated or underperforming site into a premium digital asset. Full audit, UX improvements, modern visual overhaul, zero downtime.",
  },
  {
    icon: Paintbrush,
    title: "UI/UX Design",
    description:
      "User-centred design from wireframes to high-fidelity Figma prototypes — interfaces that feel intuitive, look exceptional, and convert at higher rates.",
  },
  {
    icon: Rocket,
    title: "Frontend Development & Deployment",
    description:
      "Clean, performant React / Next.js builds deployed to Vercel or Netlify with CI/CD, proper SEO metadata, and Lighthouse scores that prove the quality.",
  },
  {
    icon: ShieldCheck,
    title: "Basic Cybersecurity Consultation",
    description:
      "Security-conscious development advice: secure coding review, vulnerability audits for Flask / Node apps, phishing-awareness guidance, and 2FA implementation.",
  },
];

export function Services() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.08 } },
  };

  return (
    <section id="services" className="section-padding relative">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading
          eyebrow="What I Do"
          title="Services &"
          highlight="Expertise"
          description="Not just skills — outcomes. Each service is built around what you actually get, not a list of tools I know how to use."
        />

        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {services.map(({ icon: Icon, title, description }, index) => (
            <WeaveCard key={title} delay={index * 0.08} className="p-6 h-full flex flex-col">
              {/* Icon */}
              <div className="mb-6 w-10 h-10 rounded-lg flex items-center justify-center border border-white/5 group-hover:border-accent-amber/30 transition-all duration-500">
                <Icon size={18} className="text-text-muted group-hover:text-accent-amber transition-colors duration-500" />
              </div>

              <h3 className="font-display text-card-title font-medium text-text-primary mb-3 leading-snug">
                {title}
              </h3>
              <p className="text-text-muted text-sm leading-relaxed font-light mt-auto">
                {description}
              </p>
            </WeaveCard>
          ))}
        </motion.div>

        {/* CTA bridge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16 text-center"
        >
          <p className="text-text-muted mb-4 font-light">
            Have a project in mind?{" "}
            <button
              onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
              className="text-text-primary hover:text-accent-amber transition-colors border-b border-accent-amber/30 pb-0.5 ml-2"
            >
              Let&apos;s discuss it
            </button>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
