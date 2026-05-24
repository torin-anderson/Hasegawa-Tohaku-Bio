"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface MistRevealProps {
  children: ReactNode;
  delay?: number;
}

export default function MistReveal({
  children,
  delay = 0,
}: MistRevealProps) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        filter: "blur(12px)",
        y: 40,
      }}
      whileInView={{
        opacity: 1,
        filter: "blur(0px)",
        y: 0,
      }}
      viewport={{
        once: true,
        amount: 0.3,
      }}
      transition={{
        duration: 1.4,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}