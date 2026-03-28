"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface AnimatedSectionProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  id?: string;
  staggerChildren?: boolean;
}

export default function AnimatedSection({ children, className = "", delay = 0, id, staggerChildren = false }: AnimatedSectionProps) {
  return (
    <motion.section
      id={id}
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-10%" }}
      variants={{
        hidden: { opacity: 0, y: 50 },
        visible: { 
          opacity: 1, 
          y: 0, 
          transition: { 
            duration: 0.8, 
            delay: delay, 
            ease: [0.16, 1, 0.3, 1], // Cinematic easing
            when: "beforeChildren",
            staggerChildren: staggerChildren ? 0.2 : 0,
            delayChildren: delay + 0.1
          } 
        }
      }}
    >
      {children}
    </motion.section>
  );
}
