"use client";
import { useEffect, useRef } from "react";
import { useInView } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WeaveCard } from "@/components/ui/WeaveCard";

const stats = [
  { value: 4, suffix: "+", label: "Years of Experience", sub: "coding professionally" },
  { value: 6, suffix: "+", label: "Projects Delivered", sub: "live sites for real clients" },
  { value: 6, suffix: "", label: "Languages Spoken", sub: "global client advantage" },
  { value: 4, suffix: "", label: "Professional Roles", sub: "cross-domain track record" },
];

function AnimatedCounter({
  target,
  suffix,
  duration = 2,
}: {
  target: number;
  suffix: string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  useEffect(() => {
    if (!isInView || !ref.current) return;

    const startTime = performance.now();
    const startVal = 0;

    const animate = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / (duration * 1000), 1);
      // Ease out
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(startVal + (target - startVal) * eased);
      if (ref.current) ref.current.textContent = String(current) + suffix;
      if (progress < 1) requestAnimationFrame(animate);
    };

    requestAnimationFrame(animate);
  }, [isInView, target, suffix, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      0{suffix}
    </span>
  );
}

export function Stats() {
  return (
    <section id="stats" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent-amber/10 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <SectionHeading
          eyebrow="By the Numbers"
          title="Real"
          highlight="Track Record"
          centered
          description="Honest stats — no inflated metrics, no fabricated numbers. Just what's real."
        />

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map(({ value, suffix, label, sub }, i) => (
            <WeaveCard
              key={label}
              delay={i * 0.1}
              className="p-7 text-center h-full flex flex-col justify-center"
            >
              {/* Counter */}
              <div className="font-display text-5xl font-bold text-text-primary mb-3 group-hover:text-accent-amber transition-colors">
                <AnimatedCounter target={value} suffix={suffix} />
              </div>
              <p className="font-medium text-sm text-text-primary mb-1 tracking-wide">{label}</p>
              <p className="text-text-faint text-xs font-light">{sub}</p>
            </WeaveCard>
          ))}
        </div>
      </div>
    </section>
  );
}
