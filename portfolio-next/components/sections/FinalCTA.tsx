"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { ArrowUpRight, Download } from "lucide-react";

export function FinalCTA() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="final-cta" className="py-24 relative overflow-hidden">
      {/* Gradient background */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(135deg, rgba(59,110,255,0.12) 0%, rgba(107,59,255,0.10) 50%, rgba(0,229,255,0.08) 100%)",
          }}
        />
        <div className="absolute inset-0 border-t border-white/[0.04]" />
        {/* Animated glow orbs */}
        <div
          className="absolute top-1/2 left-1/4 -translate-y-1/2 w-64 h-64 rounded-full blur-3xl animate-pulse-glow"
          style={{ background: "rgba(59,110,255,0.15)" }}
        />
        <div
          className="absolute top-1/2 right-1/4 -translate-y-1/2 w-64 h-64 rounded-full blur-3xl animate-pulse-glow"
          style={{ background: "rgba(0,229,255,0.10)", animationDelay: "1s" }}
        />
      </div>

      <div ref={ref} className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-accent-blue text-sm font-semibold tracking-[0.15em] uppercase mb-4"
        >
          Ready when you are
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-display text-hero-lg font-bold text-text-primary mb-6 leading-tight"
        >
          Ready to Build Something{" "}
          <span className="gradient-text">Remarkable?</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-text-muted text-lg mb-10 max-w-2xl mx-auto leading-relaxed"
        >
          Whether you need a client-winning portfolio, a conversion-focused business site, or a
          full-stack web application — let's talk about what you need and how I can build it.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          <MagneticButton
            href="#contact"
            onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
            className="flex items-center gap-2 px-8 py-4 rounded-full font-bold text-white text-base tracking-wide transition-all duration-300"
            style={{
              background: "linear-gradient(135deg, #3B6EFF 0%, #2B4EDF 100%)",
              boxShadow: "0 0 40px rgba(59,110,255,0.4)",
            } as React.CSSProperties}
            id="final-cta-start-btn"
          >
            <ArrowUpRight size={18} />
            Start a Project
          </MagneticButton>

          <MagneticButton
            href="/CV_Hazem.pdf"
            download
            className="flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-text-muted border border-white/15 hover:border-white/30 hover:text-text-primary glass text-base transition-all duration-300"
            id="final-cta-cv-btn"
          >
            <Download size={18} />
            View Résumé
          </MagneticButton>
        </motion.div>
      </div>
    </section>
  );
}
