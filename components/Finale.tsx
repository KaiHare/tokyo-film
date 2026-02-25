"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

type FinaleProps = {
  subtitle: string;
  text: string;
  letterTitle: string;
  letterBody: string[];
  letterSign: string;
  chapterLabel: string;
  onEnter: (subtitle: string, chapterLabel: string) => void;
};

export default function Finale({
  subtitle,
  text,
  letterTitle,
  letterBody,
  letterSign,
  chapterLabel,
  onEnter
}: FinaleProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            onEnter(subtitle, chapterLabel);
          }
        });
      },
      { threshold: 0.6 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [onEnter, subtitle]);

  return (
    <section
      ref={ref}
      className="relative flex min-h-screen w-full items-center justify-center bg-ink px-6 text-center"
    >
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 8 }}
        transition={{ duration: 1.0, ease: "easeOut" }}
        className="space-y-8"
      >
        <p className="text-3xl uppercase tracking-[0.3em] text-paper md:text-5xl">
          {text}
        </p>
        <motion.button
          type="button"
          onClick={() => setOpen(true)}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.98 }}
          className="border border-paper/60 px-6 py-3 text-xs uppercase tracking-[0.35em] text-paper/80 transition hover:border-paper hover:text-paper"
        >
          Open Letter
        </motion.button>
      </motion.div>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="max-w-lg rounded-none border border-paper/20 bg-black/80 p-8 text-sm tracking-[0.08em] text-paper/85 backdrop-blur md:p-10"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="space-y-4 text-center">
                {letterTitle ? (
                  <p className="text-xs text-paper/50">{letterTitle}</p>
                ) : null}
                {letterBody.map((line, index) => (
                  <p key={`${line}-${index}`}>{line}</p>
                ))}
              </div>
              <div className="mt-10 text-right">
                <p className="text-paper/60 whitespace-pre-line">{letterSign}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
