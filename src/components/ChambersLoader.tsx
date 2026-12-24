"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

export function ChambersLoader() {
  const [visible, setVisible] = useState(true);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const timer = setTimeout(
      () => setVisible(false),
      prefersReducedMotion ? 150 : 900
    );
    return () => clearTimeout(timer);
  }, [prefersReducedMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0.15 : 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#090b0f] text-[#F3EEE5]"
        >
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="text-center"
          >
            <p className="font-mono text-[11px] tracking-[0.34em] text-[#C5A46D] uppercase">
              The Chambers
            </p>
            <div className="mx-auto my-3 h-px w-16 bg-[#C5A46D]/50" />
            <p className="font-serif text-xl tracking-[0.18em] text-[#F3EEE5]/90 uppercase">
              Aviral Srivastava
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
