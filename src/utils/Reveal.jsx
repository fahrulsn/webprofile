/* eslint-disable react/prop-types */
import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

export function Reveal({ children, delay = 0, width = "100%", className = "" }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.14 });
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return (
      <div className={className} style={{ width, height: "100%" }}>
        {children}
      </div>
    );
  }

  return (
    <div
      ref={ref}
      className={className}
      style={{
        position: "relative",
        width,
        height: "100%",
        overflow: "hidden",
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
        transition={{
          duration: 0.58,
          delay,
          ease: [0.22, 1, 0.36, 1],
        }}
        style={{ height: "100%" }}
      >
        {children}
      </motion.div>
      <motion.div
        initial={{ left: 0 }}
        animate={isInView ? { left: "100%" } : { left: 0 }}
        transition={{
          duration: 0.45,
          delay: Math.max(0, delay - 0.04),
          ease: "easeIn",
        }}
        style={{
          position: "absolute",
          top: 0,
          bottom: 0,
          left: 0,
          right: 0,
          background: "linear-gradient(90deg, var(--teal), var(--lime))",
          zIndex: 10,
          pointerEvents: "none",
        }}
      />
    </div>
  );
}
