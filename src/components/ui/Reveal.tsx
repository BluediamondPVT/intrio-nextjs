"use client";

import { motion, type Variants } from "framer-motion";
import type { ReactNode } from "react";

export type RevealVariant =
  | "fadeIn"
  | "fadeInUp"
  | "fadeInLeft"
  | "fadeInRight"
  | "zoomIn"
  | "scaleIn"
  | "scaleInMask";

interface RevealProps {
  children: ReactNode;
  variant?: RevealVariant;
  delay?: number;
  duration?: number;
  className?: string;
}

const EASE_SMOOTH: [number, number, number, number] = [0.25, 0.46, 0.45, 0.94];

const variantMap: Record<RevealVariant, Variants> = {
  fadeIn: {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  },
  fadeInUp: {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0 },
  },
  fadeInLeft: {
    hidden: { opacity: 0, x: -50 },
    visible: { opacity: 1, x: 0 },
  },
  fadeInRight: {
    hidden: { opacity: 0, x: 50 },
    visible: { opacity: 1, x: 0 },
  },
  zoomIn: {
    hidden: { opacity: 0, scale: 0.9 },
    visible: { opacity: 1, scale: 1 },
  },
  scaleIn: {
    hidden: { opacity: 0, scale: 1.5 },
    visible: { opacity: 1, scale: 1 },
  },
  scaleInMask: {
    hidden: {
      opacity: 0,
      scale: 1.5,
      clipPath: "inset(30% 30% 30% 30%)",
    },
    visible: {
      opacity: 1,
      scale: 1,
      clipPath: "inset(0% 0% 0% 0%)",
    },
  },
};

export function Reveal({
  children,
  variant = "fadeInUp",
  delay = 0,
  duration,
  className = "",
}: RevealProps) {
  const defaultDuration = variant === "scaleInMask" || variant === "scaleIn" ? 1.3 : 0.7;

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.12 }}
      variants={variantMap[variant]}
      transition={{
        duration: duration ?? defaultDuration,
        delay,
        ease: EASE_SMOOTH,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface SplitTextProps {
  text: string;
  delayStep?: number;
  className?: string;
}

export function SplitText({
  text,
  delayStep = 0.025,
  className = "",
}: SplitTextProps) {
  return (
    <span className={className} aria-label={text}>
      {text.split("").map((ch, idx) =>
        ch === " " ? (
          <span key={idx}> </span>
        ) : (
          <motion.span
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.45,
              delay: idx * delayStep,
              ease: EASE_SMOOTH,
            }}
            className="inline-block"
          >
            {ch}
          </motion.span>
        )
      )}
    </span>
  );
}
