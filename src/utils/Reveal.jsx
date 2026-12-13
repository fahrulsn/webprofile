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
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={
          isInView
            ? { opacity: 1, y: 0 }
            : { opacity: 0, y: 16 }
        }
        transition={{
          duration: 0.48,
          delay,
          ease: [0.22, 1, 0.36, 1],
        }}
        style={{ height: "100%" }}
      >
        {children}
      </motion.div>
    </div>
  );
}
