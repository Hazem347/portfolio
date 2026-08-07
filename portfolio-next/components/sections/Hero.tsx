"use client";

import { motion } from "framer-motion";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { ArrowDown, Download } from "lucide-react";
import Image from "next/image";
import React from "react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/SocialIcons";
import { Mail } from "lucide-react";

// Global spring configuration for premium motion
export const springConfig = {
  type: "spring",
  stiffness: 100,
  damping: 20,
  mass: 1,
} as const;

const heroVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: springConfig 
  },
};

export function Hero() {
  const handleScrollDown = () => {
    const next = document.querySelector("#services");
    if (next) next.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* 
        The background is handled by the persistent Aurora WebGL shader (WeaveBackground.tsx).
        We just add a subtle scrim here if needed to ensure text contrast against the aurora. 
      */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-[#07070F]/80 via-transparent to-[#07070F]/80" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 w-full flex flex-col-reverse md:flex-row items-center justify-between gap-12 md:gap-20">
        
        {/* Left: Text Block */}
        <motion.div 
          variants={heroVariants} 
          initial="hidden" 
          animate="visible" 
          className="flex-1 flex flex-col items-center md:items-start text-center md:text-left w-full"
        >
          {/* 1. Status Pill */}
          <motion.div variants={itemVariants} className="mb-8">
            <span className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full border border-white/15 bg-white/[0.06] backdrop-blur-xl shadow-[0_4px_12px_rgba(0,0,0,0.1)] text-xs text-text-primary font-medium tracking-[0.15em] uppercase">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-amber opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-amber"></span>
              </span>
              Available for Freelance
            </span>
          </motion.div>

          {/* 2. Name + Title */}
          <motion.h1 
            variants={itemVariants} 
            className="text-hero-xl font-bold text-text-primary leading-[1.05] tracking-tight mb-5 drop-shadow-md"
          >
            Abdul Qadeer <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-blue via-accent-cyan to-accent-cyan-light">
              Hazem
            </span>
          </motion.h1>

          <motion.div 
            variants={itemVariants} 
            className="font-body text-xl md:text-2xl font-light text-text-muted mb-6 tracking-wide"
          >
            Full-Stack Developer <span className="text-white/20 px-2 font-serif italic">/</span> UI/UX Designer
          </motion.div>

          <motion.p 
            variants={itemVariants} 
            className="text-text-muted text-base md:text-lg leading-relaxed max-w-xl mb-12 font-light drop-shadow-sm"
          >
            Bridging engineering precision and visual craft. Building <span className="text-text-primary font-medium">premium, conversion-focused</span> web experiences that stand out and deliver results.
          </motion.p>

          {/* 4. Three-part CTA Row + Social Row */}
          <motion.div variants={itemVariants} className="flex flex-col gap-6 w-full items-center md:items-start">
            <div className="flex flex-wrap items-center gap-4 justify-center md:justify-start w-full">
              {/* Primary CTA */}
              <MagneticButton
                href="#contact"
                onClick={(e: React.MouseEvent) => { 
                  e.preventDefault(); 
                  document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" }); 
                }}
                className="glass-panel px-8 py-3.5 text-white font-semibold text-sm tracking-wide transition-all duration-300 hover:bg-white/[0.1] hover:border-white/30 hover:shadow-[0_0_20px_rgba(59,110,255,0.4)] inline-flex items-center justify-center"
                id="hero-hire-btn"
              >
                Start a Project
              </MagneticButton>

              {/* Secondary CTA */}
              <MagneticButton
                href="#projects"
                onClick={(e: React.MouseEvent) => { 
                  e.preventDefault(); 
                  document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" }); 
                }}
                className="px-8 py-3.5 rounded-full border border-white/10 bg-surface/40 backdrop-blur-md text-text-primary font-semibold text-sm tracking-wide transition-colors hover:bg-white/[0.05] hover:border-white/20 inline-flex items-center justify-center"
                id="hero-view-work-btn"
              >
                View Work
              </MagneticButton>

              {/* Tertiary CTA */}
              <MagneticButton
                href="/Abdul_Qadeer_Hazem_CV.pdf"
                className="px-8 py-3.5 rounded-full border border-white/10 bg-surface/40 backdrop-blur-md text-text-primary font-semibold text-sm tracking-wide transition-colors hover:bg-white/[0.05] hover:border-white/20 inline-flex items-center justify-center gap-2 group"
                id="hero-cv-btn"
              >
                <Download size={14} className="group-hover:-translate-y-0.5 transition-transform" />
                Resume
              </MagneticButton>
            </div>

            {/* Social Row */}
            <div className="flex items-center gap-4 mt-2">
              <span className="text-xs text-text-faint tracking-widest uppercase mr-2">Connect</span>
              <div className="w-8 h-[1px] bg-white/10 mr-2" />
              <a href="https://github.com/Hazem347" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full glass-panel flex items-center justify-center text-text-muted hover:text-accent-cyan hover:border-accent-cyan/30 transition-colors">
                <GithubIcon size={16} />
              </a>
              <a href="https://linkedin.com/in/qadeer-hazem" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full glass-panel flex items-center justify-center text-text-muted hover:text-accent-blue hover:border-accent-blue/30 transition-colors">
                <LinkedinIcon size={16} />
              </a>
              <a href="mailto:qadeerhazem@gmail.com" className="w-10 h-10 rounded-full glass-panel flex items-center justify-center text-text-muted hover:text-accent-amber hover:border-accent-amber/30 transition-colors">
                <Mail size={16} />
              </a>
            </div>
          </motion.div>
        </motion.div>

        {/* Right: Photo/Visual Anchor */}
        {/* On mobile, this stacks above the text for stronger visual introduction before reading */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }} 
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }} 
          transition={{ ...springConfig, delay: 0.4 }}
          className="relative shrink-0 flex items-center justify-center w-64 h-64 md:w-80 md:h-80 lg:w-[400px] lg:h-[400px] mb-8 md:mb-0"
        >
          {/* Animated Glow Rings tied to Aurora colors */}
          <div className="absolute inset-[-15%] rounded-full bg-accent-blue/20 blur-3xl animate-[pulse-glow_6s_ease-in-out_infinite]" />
          <div className="absolute inset-[-5%] rounded-full bg-accent-cyan/20 blur-2xl animate-[pulse-glow_4s_ease-in-out_infinite_reverse]" />
          
          {/* Glass framing rings */}
          <div className="absolute inset-[-8%] rounded-full border border-white/5 bg-white/[0.01] backdrop-blur-sm" />
          <div className="absolute inset-[-3%] rounded-full border border-white/10 bg-white/[0.02] backdrop-blur-md" />
          
          {/* Anchor Container */}
          <div className="relative w-full h-full rounded-full overflow-hidden glass-panel border-2 border-white/20 shadow-[0_0_50px_rgba(59,110,255,0.2)] group z-10">
            {/* 
              Fallback Abstract Composition (in case photo is absent/loading).
              This uses a beautiful, on-brand mesh gradient that fits the aurora style perfectly.
            */}
            <div className="absolute inset-0 bg-gradient-to-br from-surface-light via-surface to-[#07070F] -z-10" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-accent-blue/40 via-transparent to-transparent -z-10 opacity-70 group-hover:opacity-100 transition-opacity duration-700" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-accent-cyan/30 via-transparent to-transparent -z-10 opacity-70 group-hover:opacity-100 transition-opacity duration-700" />
            
            {/* Real Headshot */}
            <Image
              src="/img/profilepic.jpeg"
              alt="Abdul Qadeer Hazem"
              fill
              className="object-cover transition-transform duration-1000 group-hover:scale-105"
              sizes="(max-width: 768px) 256px, 400px"
              priority
            />
            {/* Inner vignette for depth */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#07070F]/80 via-transparent to-transparent pointer-events-none" />
          </div>

          {/* Indicator Dot Anchored to Frame */}
          <div className="absolute bottom-6 right-6 md:bottom-10 md:right-10 z-20 flex items-center justify-center">
            <div className="relative flex items-center justify-center w-12 h-12 rounded-full glass-panel border border-white/20 bg-surface/80 backdrop-blur-xl shadow-lg cursor-help group" title="Available for work">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
              </span>
              
              {/* Tooltip on hover */}
              <div className="absolute -top-10 right-0 whitespace-nowrap px-3 py-1.5 rounded-lg glass-panel text-[10px] font-semibold tracking-wider text-text-primary uppercase opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                Available
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <motion.button
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }}
        onClick={handleScrollDown}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-text-faint hover:text-accent-cyan transition-colors z-20"
        id="hero-scroll-cue" aria-label="Scroll to next section"
      >
        <span className="text-[9px] tracking-[0.4em] uppercase font-semibold">Scroll</span>
        <motion.div animate={{ y: [0, 6, 0] }} transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}>
          <ArrowDown size={14} strokeWidth={1.5} />
        </motion.div>
      </motion.button>
    </section>
  );
}
