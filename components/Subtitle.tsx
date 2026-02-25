"use client";

import { AnimatePresence, motion } from "framer-motion";

type SubtitleProps = {
  text: string;
};

export default function Subtitle({ text }: SubtitleProps) {
  const lines = text.split("\n");

  return (
    <div className="pointer-events-none fixed bottom-6 left-6 z-40 max-w-[70vw] text-left md:bottom-10 md:left-12 md:max-w-[40vw]">
      <AnimatePresence mode="wait">
        <motion.div
          key={text}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="space-y-1 text-xs uppercase tracking-[0.3em] text-paper/80 md:text-sm"
        >
          {lines.map((line, index) => (
            <p key={`${line}-${index}`}>{line}</p>
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
