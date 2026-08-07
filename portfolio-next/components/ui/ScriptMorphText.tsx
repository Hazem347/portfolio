"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const CHARS = "!<>-_\\/[]{}—=+*^?#________";
const CYCLES_PER_LETTER = 2;
const SHUFFLE_TIME = 50;

interface ScriptMorphTextProps {
  texts: { text: string; fontClass: string; isRtl?: boolean }[];
  intervalMs?: number;
  className?: string;
}

export function ScriptMorphText({ texts, intervalMs = 4000, className = "" }: ScriptMorphTextProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [displayText, setDisplayText] = useState(texts[0].text);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    if (currentIndex >= texts.length - 1) return; // Stop at the last text

    const timer = setTimeout(() => {
      scrambleToNext();
    }, intervalMs);

    return () => clearTimeout(timer);
  }, [currentIndex, texts, intervalMs]);

  const scrambleToNext = async () => {
    if (isAnimating || currentIndex >= texts.length - 1) return;
    setIsAnimating(true);

    const nextIndex = currentIndex + 1;
    const targetText = texts[nextIndex].text;
    
    let pos = 0;

    const interval = setInterval(() => {
      const scrambled = targetText.split("").map((char, index) => {
        if (pos / CYCLES_PER_LETTER > index) {
          return char;
        }

        if (char === " ") return " ";
        
        const randomCharIndex = Math.floor(Math.random() * CHARS.length);
        const randomChar = CHARS[randomCharIndex];

        return randomChar;
      }).join("");

      setDisplayText(scrambled);
      pos++;

      if (pos >= targetText.length * CYCLES_PER_LETTER) {
        clearInterval(interval);
        setDisplayText(targetText);
        setCurrentIndex(nextIndex);
        setIsAnimating(false);
      }
    }, SHUFFLE_TIME);
  };

  const currentConfig = texts[currentIndex] || texts[0];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className={`relative inline-block ${currentConfig.fontClass} ${className}`}
      dir={currentConfig.isRtl ? "rtl" : "ltr"}
    >
      <span className="relative z-10">{displayText}</span>
      <span className="absolute left-0 top-0 opacity-0 pointer-events-none">{currentConfig.text}</span>
    </motion.div>
  );
}
