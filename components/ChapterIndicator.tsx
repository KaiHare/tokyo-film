"use client";

import { AnimatePresence, motion } from "framer-motion";

type ChapterIndicatorProps = {
  label: string;
};

export default function ChapterIndicator({ label }: ChapterIndicatorProps) {
  return (
    <div className="pointer-events-none fixed right-6 top-6 z-40 text-right md:right-12 md:top-10">
      <AnimatePresence mode="wait">
        <motion.p
          key={label}
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 6 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="text-[10px] uppercase tracking-[0.32em] text-paper/60 md:text-xs"
        >
          {label}
        </motion.p>
      </AnimatePresence>
    </div>
  );
}
