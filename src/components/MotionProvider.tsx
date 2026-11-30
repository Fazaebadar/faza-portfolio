"use client";

import { MotionConfig } from "framer-motion";

/**
 * Forces animations ON for every device. Many Windows laptops have
 * "Animation effects" turned off, which makes browsers report
 * prefers-reduced-motion — that was hiding all animations on laptops.
 */
export default function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="never">{children}</MotionConfig>;
}
