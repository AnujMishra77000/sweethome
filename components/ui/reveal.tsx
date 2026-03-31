"use client";

import { motion, type MotionProps } from "framer-motion";
import { PropsWithChildren } from "react";

import { cn } from "@/utils/cn";

interface RevealProps extends PropsWithChildren {
  className?: string;
  delay?: number;
  y?: number;
  once?: boolean;
  motionProps?: MotionProps;
}

export const Reveal = ({ className, children, delay = 0, y = 18, once = true, motionProps }: RevealProps) => {
  return (
    <motion.div
      className={cn(className)}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount: 0.18 }}
      transition={{ duration: 0.64, delay, ease: "easeOut" }}
      {...motionProps}
    >
      {children}
    </motion.div>
  );
};
