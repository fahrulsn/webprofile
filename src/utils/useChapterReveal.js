import { useCallback, useState } from "react";
import { useReducedMotion } from "framer-motion";

export const useChapterReveal = () => {
  const prefersReducedMotion = useReducedMotion();
  const [revealed, setRevealed] = useState(Boolean(prefersReducedMotion));

  const onReachCenter = useCallback(() => {
    setRevealed(true);
  }, []);

  const onResetReveal = useCallback(() => {
    setRevealed(false);
  }, []);

  return {
    revealed: Boolean(prefersReducedMotion || revealed),
    onReachCenter,
    onResetReveal,
    prefersReducedMotion,
  };
};
