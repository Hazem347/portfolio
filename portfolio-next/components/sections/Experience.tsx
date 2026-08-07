"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WeaveCard } from "@/components/ui/WeaveCard";
import { GraduationCap, Briefcase } from "lucide-react";

const timelineItems = [
  {
    type: "education",
    icon: GraduationCap,
    role: "BS Computer Science",
    org: "PAF-IAST",
    date: "2025 — Present",
    bullets: [
      "Full-time undergraduate CS program with focus on software engineering, web development, and modern computing.",
      "Actively applying coursework to real freelance projects — theory and practice in parallel, not sequentially.",
    ],
    color: "#3B6EFF",
  },
  {
    type: "work",
    icon: Briefcase,
    role: "Operations & Logistics Manager",
    org: "Qassimy Brothers Carpet Company (QBCC)",
    date: "2023 — 2024",
    bullets: [
      "Directed end-to-end supply chain for custom carpet exports: manufacturing coordination, quality control, international logistics, client relationship management.",
      "Managed precise technical specifications across supplier and client networks — built the professional reliability habits that transfer directly to software delivery.",
    ],
    color: "#C9A15A",
  },
  {
    type: "work",
    icon: Briefcase,
    role: "Admin & Data Operations Manager",
    org: "Qassimy Brothers Carpet Company (QBCC)",
    date: "2022 — 2023",
    bullets: [
      "Managed core administrative operations, digital database systems, financial records, and employee data integrity.",
      "Established secure, organised digital information workflows — directly applicable to the data-handling and security mindset I bring to software projects.",
    ],
    color: "#C9A15A",
  },
  {
    type: "work",
    icon: Briefcase,
    role: "Online Systems & Applications Manager",
    org: "NEXO Online Services",
    date: "2016 — 2018",
    bullets: [
      "Coordinated complex online registration systems for international scholarships and professional fellowships.",
      "Technical guidance on digital application processes; coordinated with global organisations for secure, successful data submission.",
    ],
    color: "#00E5FF",
  },
];

export function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" className="section-padding relative">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading
          eyebrow="Timeline"
          title="Experience &"
          highlight="Education"
          description="A real track record across technology, operations, and international client work — not just internships."
        />

        <div ref={ref} className="relative max-w-3xl mx-auto">
          {/* Vertical line */}
          <div className="absolute left-6 top-0 bottom-0 w-px overflow-hidden">
            <motion.div
              initial={{ height: "0%" }}
              animate={isInView ? { height: "100%" } : {}}
              transition={{ duration: 2, ease: "easeInOut" }}
              className="w-full"
              style={{ background: "linear-gradient(to bottom, #3B6EFF, #C9A15A, transparent)" }}
            />
          </div>

          {/* Items */}
          <div className="space-y-10 pl-16">
            {timelineItems.map(({ icon: Icon, role, org, date, bullets, color }, i) => (
              <motion.div
                key={role}
                initial={{ opacity: 0, x: 30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="relative"
              >
                {/* Dot */}
                <div
                  className="absolute -left-[42px] w-4 h-4 rounded-full border-2 border-[#07070F] flex items-center justify-center"
                  style={{ background: color, boxShadow: `0 0 12px ${color}60` }}
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-white" />
                </div>

                <WeaveCard delay={i * 0.1} className="p-6">
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <Icon size={14} style={{ color }} />
                        <span className="text-[10px] font-semibold tracking-widest uppercase" style={{ color }}>
                          {org}
                        </span>
                      </div>
                      <h3 className="font-display text-lg font-bold text-text-primary">{role}</h3>
                    </div>
                    <span className="shrink-0 text-[10px] text-text-muted font-mono bg-surface-light/30 px-3 py-1.5 rounded-full border border-white/5">
                      {date}
                    </span>
                  </div>
                  <ul className="space-y-3 mt-4">
                    {bullets.map((bullet, bi) => (
                      <li key={bi} className="flex gap-3 text-text-muted text-sm font-light leading-relaxed">
                        <span
                          className="shrink-0 mt-2 w-1 h-1 rounded-full"
                          style={{ background: color }}
                        />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </WeaveCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
