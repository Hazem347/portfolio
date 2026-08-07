"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Code2, Paintbrush, ShieldCheck } from "lucide-react";

const highlights = [
  {
    icon: Code2,
    title: "Engineering",
    color: "#3B6EFF", // Blue
  },
  {
    icon: Paintbrush,
    title: "Design",
    color: "#C9A15A", // Amber
  },
  {
    icon: ShieldCheck,
    title: "Security",
    color: "#00E5FF", // Cyan
  },
];

export function About() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="section-padding relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Photo */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden group glass-panel p-2">
              <Image
                src="/img/pic.jpeg"
                alt="Abdul Qadeer Hazem"
                width={600}
                height={700}
                className="w-full object-cover rounded-2xl grayscale group-hover:grayscale-0 transition-all duration-700 opacity-90 group-hover:opacity-100"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#07070F] via-transparent to-transparent rounded-2xl pointer-events-none opacity-80" />
              
              {/* Minimal SVG thread border */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none z-10" xmlns="http://www.w3.org/2000/svg">
                <rect
                  x="1" y="1" width="calc(100% - 2px)" height="calc(100% - 2px)"
                  rx="15" ry="15"
                  fill="none"
                  stroke="rgba(201, 161, 90, 0.15)" // subtle amber
                  strokeWidth="1"
                />
              </svg>
            </div>
          </motion.div>

          {/* Right: Text */}
          <div ref={ref}>
            <SectionHeading
              eyebrow="About Me"
              title="Engineering meets"
              highlight="Design"
            />

            <div className="space-y-6 text-text-muted leading-relaxed mb-10 font-light">
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                I'm Abdul Qadeer Hazem — a computer science undergraduate at{" "}
                <span className="text-text-primary font-medium">PAF-IAST (2025–present)</span> and
                a full-stack developer who bridges the gap between clean engineering and genuine
                visual craft. I build production-grade web applications under <span className="text-accent-amber font-medium">NEXO Online Consultancy</span>.
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                Before moving strictly into tech, I directed{" "}
                <span className="text-text-primary font-medium">end-to-end international operations</span>{" "}
                for my family's carpet export company (Qassimy Brothers Carpet Company). I managed supply chains, client relationships, and international logistics.
              </motion.p>
              
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="pl-4 border-l-2 border-accent-amber/30 text-text-primary/90 italic text-sm"
              >
                Growing up immersed in the Turkmen carpet trade gave me an early appreciation for intricate, interwoven systems — an appreciation that informs the thread-and-weave motif driving the design of this very portfolio, and the meticulous attention I bring to code architecture.
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.5 }}
              >
                I've also grounded myself in{" "}
                <span className="text-accent-cyan font-medium">cybersecurity fundamentals</span> —
                network traffic analysis, secure coding audits, and phishing-awareness training.
                Security-conscious development isn't a checkbox for me; it's part of the build.
              </motion.p>
            </div>

            {/* Highlight cards */}
            <div className="grid grid-cols-3 gap-4">
              {highlights.map(({ icon: Icon, title, color }, i) => (
                <motion.div
                  key={title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.6 + i * 0.1 }}
                  className="glass-panel rounded-xl p-4 text-center group hover:bg-white/[0.08] transition-colors"
                >
                  <div
                    className="w-9 h-9 rounded-lg flex items-center justify-center mx-auto mb-3 border border-white/10 group-hover:border-opacity-30 transition-colors"
                  >
                    <Icon size={16} className="text-text-muted transition-colors" style={{ color: "inherit" }} />
                    <style>{`.group:hover svg { color: ${color} !important; }`}</style>
                  </div>
                  <p className="font-medium text-xs text-text-primary mb-1 tracking-wide">{title}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
