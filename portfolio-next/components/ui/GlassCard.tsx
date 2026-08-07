"use client";
import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  glowColor?: "blue" | "cyan" | "none";
  tilt?: boolean;
  onClick?: () => void;
}

export function GlassCard({
  children,
  className = "",
  glowColor = "blue",
  tilt = true,
  onClick,
}: GlassCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [8, -8]), { stiffness: 200, damping: 20 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-8, 8]), { stiffness: 200, damping: 20 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!tilt || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;
    x.set(relX);
    y.set(relY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    setIsHovered(false);
  };

  const glowStyles = {
    blue: "hover:shadow-[0_20px_60px_rgba(0,0,0,0.6),0_0_40px_rgba(59,110,255,0.15)] hover:border-accent-blue/20",
    cyan: "hover:shadow-[0_20px_60px_rgba(0,0,0,0.6),0_0_40px_rgba(0,229,255,0.15)] hover:border-accent-cyan/20",
    none: "",
  };

  return (
    <motion.div
      ref={cardRef}
      style={{ rotateX: tilt ? rotateX : 0, rotateY: tilt ? rotateY : 0, transformPerspective: 1000 }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      className={`relative glass rounded-2xl border border-white/[0.06] transition-all duration-400 ${glowStyles[glowColor]} ${
        onClick ? "cursor-pointer" : ""
      } ${className}`}
    >
      {/* Inner glow on hover */}
      <div
        className={`absolute inset-0 rounded-2xl transition-opacity duration-400 pointer-events-none ${
          isHovered ? "opacity-100" : "opacity-0"
        }`}
        style={{
          background:
            glowColor === "blue"
              ? "radial-gradient(ellipse at 50% 0%, rgba(59,110,255,0.08) 0%, transparent 60%)"
              : glowColor === "cyan"
              ? "radial-gradient(ellipse at 50% 0%, rgba(0,229,255,0.08) 0%, transparent 60%)"
              : "none",
        }}
      />
      {children}
    </motion.div>
  );
}
