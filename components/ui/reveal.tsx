"use client";

import { motion, type HTMLMotionProps } from "motion/react";

type RevealProps = Omit<HTMLMotionProps<"div">, "initial" | "whileInView" | "viewport" | "transition"> & {
  delay?: number;
  /** Distance in px the element travels while fading in. */
  y?: number;
  x?: number;
  duration?: number;
};

/** Fades and slides its children in the first time they scroll into view. */
export function Reveal({ delay = 0, y = 28, x = 0, duration = 0.7, children, ...props }: RevealProps) {
  return (
    <motion.div
      data-reveal=""
      initial={{ opacity: 0, y, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
      {...props}
    >
      {children}
    </motion.div>
  );
}
