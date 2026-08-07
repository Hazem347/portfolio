"use client";
import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { springConfig } from "@/components/sections/Hero";
import { 
  SiReact, SiNextdotjs, SiTypescript, SiTailwindcss, SiFramer, 
  SiJavascript, SiPython, SiHtml5, SiCss, 
  SiFigma, SiCanvas, SiWebflow,
  SiWireshark, SiKalilinux, 
  SiGit, SiGithub, SiVercel, SiNetlify, SiPostman, SiThreedotjs,
  SiFlutter
} from "react-icons/si";
import { TbBrandReactNative, TbApi } from "react-icons/tb";
import { Globe2 } from "lucide-react";

// The grid layout handles specific positioning.
const bentoGroups = [
  {
    label: "Core Stack & Frameworks",
    span: "md:col-span-2 lg:col-span-2 md:row-span-2 lg:row-span-2",
    items: [
      { name: "React / Next.js", icon: SiNextdotjs, tier: "Advanced", color: "#3B6EFF" },
      { name: "TypeScript", icon: SiTypescript, tier: "Proficient", color: "#3178C6" },
      { name: "Tailwind CSS", icon: SiTailwindcss, tier: "Advanced", color: "#38B2AC" },
      { name: "Framer Motion", icon: SiFramer, tier: "Proficient", color: "#0055FF" },
      { name: "Component-Based Dev", icon: SiReact, tier: "Advanced", color: "#61DAFB" },
      { name: "React Native", icon: TbBrandReactNative, tier: "Proficient", color: "#61DAFB" },
      { name: "Flutter", icon: SiFlutter, tier: "Proficient", color: "#02569B" },
      { name: "Three.js / R3F", icon: SiThreedotjs, tier: "Working", color: "#FFFFFF" }
    ]
  },
  {
    label: "Languages",
    span: "md:col-span-1 lg:col-span-1 md:row-span-1 lg:row-span-1",
    items: [
      { name: "JavaScript (ES6+)", icon: SiJavascript, tier: "Advanced", color: "#F7DF1E" },
      { name: "Python", icon: SiPython, tier: "Proficient", color: "#3776AB" },
      { name: "HTML5 / CSS3", icon: SiCss, tier: "Advanced", color: "#1572B6" }
    ]
  },
  {
    label: "Cybersecurity",
    span: "md:col-span-1 lg:col-span-1 md:row-span-1 lg:row-span-1",
    items: [
      { name: "Network Analysis", icon: SiWireshark, tier: "Working", color: "#1679A7" },
      { name: "Scapy", icon: SiKalilinux, tier: "Working", color: "#557C94" },
    ]
  },
  {
    label: "Dev Tools & Deploy",
    span: "md:col-span-2 lg:col-span-2 md:row-span-1 lg:row-span-1",
    items: [
      { name: "Git & GitHub", icon: SiGithub, tier: "Proficient", color: "#FFFFFF" },
      { name: "Vercel / Netlify", icon: SiVercel, tier: "Proficient", color: "#FFFFFF" },
      { name: "Postman", icon: SiPostman, tier: "Working", color: "#FF6C37" },
      { name: "API Integration", icon: TbApi, tier: "Proficient", color: "#FFB000" }
    ]
  },
  {
    label: "UI/UX & Design Tools",
    span: "md:col-span-1 lg:col-span-1 md:row-span-1 lg:row-span-1",
    items: [
      { name: "Figma", icon: SiFigma, tier: "Advanced", color: "#F24E1E" },
      { name: "Webflow", icon: SiWebflow, tier: "Advanced", color: "#4353FF" },
      { name: "Wireframing (Canva)", icon: SiCanvas, tier: "Proficient", color: "#00C4CC" },
    ]
  },
  {
    label: "Spoken Languages",
    span: "md:col-span-3 lg:col-span-3 md:row-span-1 lg:row-span-1",
    items: [
      { name: "Turkmen", icon: Globe2, tier: "Native", color: "#3B6EFF" },
      { name: "English", icon: Globe2, tier: "Professional Working Proficiency", color: "#00E5FF" },
      { name: "Persian / Dari", icon: Globe2, tier: "Professional Working Proficiency", color: "#C9A15A" },
      { name: "Turkish", icon: Globe2, tier: "Professional Working Proficiency", color: "#9A9AB0" },
      { name: "Uzbek", icon: Globe2, tier: "Professional Working Proficiency", color: "#4A90E2" },
      { name: "Urdu", icon: Globe2, tier: "Conversational", color: "#50C878" }
    ]
  }
];

function TiltCard({ children, className }: { children: React.ReactNode, className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    setRotateX(yPct * -10);
    setRotateY(xPct * 10);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ rotateX, rotateY }}
      transition={{ type: "spring", stiffness: 400, damping: 30, mass: 0.5 }}
      style={{ perspective: 1000 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function BentoSkills() {
  return (
    <section id="techstack" className="section-padding relative">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading
          eyebrow="Technical Depth"
          title="Skills &"
          highlight="Tooling"
          centered
          description="A cohesive ecosystem of modern tools, languages, and frameworks powering premium web experiences."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3 gap-5 mt-16 perspective-1000">
          {bentoGroups.map((group, gi) => (
            <motion.div
              key={group.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ ...springConfig, delay: gi * 0.1 }}
              className={group.span}
            >
              <TiltCard className="glass-panel h-full p-6 sm:p-8 flex flex-col group/bento hover:border-white/30 transition-colors relative overflow-hidden">
                {/* Glow effect on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/[0.05] to-transparent opacity-0 group-hover/bento:opacity-100 transition-opacity duration-500 pointer-events-none" />
                
                <h3 className="font-display text-lg font-bold text-text-primary mb-6 relative z-10">{group.label}</h3>
                
                {/* If the span includes row-span-2, we render a larger grid inside */}
                <div className={`grid gap-4 mt-auto relative z-10 ${
                  group.span.includes("col-span-3") 
                    ? "grid-cols-2 lg:grid-cols-3" // Spoken Languages
                    : group.span.includes("col-span-2")
                      ? "grid-cols-2 lg:grid-cols-2" // Core Stack / Dev Tools
                      : "grid-cols-1" // Side columns
                }`}>
                  {group.items.map((item) => (
                    <div key={item.name} className="group/item flex flex-col items-start gap-2">
                      <div className="flex items-center gap-3 w-full">
                        <div className="w-9 h-9 shrink-0 rounded-lg bg-surface/80 border border-white/5 flex items-center justify-center group-hover/item:border-white/20 transition-all duration-300 shadow-lg group-hover/item:shadow-[0_0_15px_rgba(255,255,255,0.1)]">
                          <item.icon size={18} style={{ color: item.color }} className="group-hover/item:scale-110 transition-transform duration-300" />
                        </div>
                        <div className="flex flex-col">
                          <span className="text-xs font-semibold text-text-primary leading-tight">{item.name}</span>
                          <span className="text-[10px] text-text-faint uppercase tracking-wider mt-0.5">{item.tier}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
