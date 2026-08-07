"use client";
import React, { useRef, useEffect, useState } from "react";
import { motion } from "framer-motion";

interface WeaveCardProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export function WeaveCard({ children, className = "", delay = 0 }: WeaveCardProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

  useEffect(() => {
    if (!containerRef.current) return;
    const updateDimensions = () => {
      setDimensions({
        width: containerRef.current?.offsetWidth || 0,
        height: containerRef.current?.offsetHeight || 0,
      });
    };
    updateDimensions();
    window.addEventListener("resize", updateDimensions);
    return () => window.removeEventListener("resize", updateDimensions);
  }, []);

  const perimeter = (dimensions.width + dimensions.height) * 2;

  return (
    <motion.div
      ref={containerRef}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ type: "spring", stiffness: 100, damping: 20, mass: 1, delay }}
      whileHover={{ y: -4, rotateX: 2, rotateY: -2 }}
      className={`glass-panel group relative overflow-hidden transition-all duration-400 hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)] ${className}`}
      style={{ perspective: 1000 }}
    >
      {/* SVG Weave Border Animation */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none z-10" xmlns="http://www.w3.org/2000/svg">
        <rect
          x="1" y="1" width="calc(100% - 2px)" height="calc(100% - 2px)"
          rx="15" ry="15"
          fill="none"
          stroke="url(#weave-gradient)"
          strokeWidth="1.5"
          className="opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{
            strokeDasharray: perimeter,
            strokeDashoffset: perimeter,
            transition: "stroke-dashoffset 1s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.3s ease",
          }}
          // Re-trigger animation on hover using CSS group-hover equivalent via JS style injection is tricky, 
          // but we can use Tailwind's arbitrary variants or just standard CSS class as done in globals.css
        />
        {/* We use a specific class defined in globals.css for the stroke animation */}
        <rect
          x="1" y="1" width="calc(100% - 2px)" height="calc(100% - 2px)"
          rx="15" ry="15"
          fill="none"
          stroke="url(#weave-gradient)"
          strokeWidth="1.5"
          className="weave-path opacity-0 group-hover:opacity-100"
        />
        <defs>
          <linearGradient id="weave-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#C9A15A" />
            <stop offset="50%" stopColor="#3B6EFF" />
            <stop offset="100%" stopColor="#C9A15A" />
          </linearGradient>
        </defs>
      </svg>
      
      {/* Content */}
      <div className="relative z-20 h-full">
        {children}
      </div>
    </motion.div>
  );
}
