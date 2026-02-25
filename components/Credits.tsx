"use client";

import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

type CreditsProps = {
  items: string[];
  onEnter: (subtitle: string, chapterLabel: string) => void;
};

export default function Credits({ items, onEnter }: CreditsProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            onEnter("Credits", "Credits");
          }
        });
      },
      { threshold: 0.6 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [onEnter]);

  return (
    <section
      ref={ref}
      className="relative flex min-h-screen w-full items-center justify-center bg-ink px-6 text-center"
    >
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 8 }}
        transition={{ duration: 1.0, ease: "easeOut" }}
        className="space-y-4 text-sm uppercase tracking-[0.28em] text-paper/70 md:text-base"
      >
        <p className="text-xs text-paper/40">Credits</p>
        {items.map((item) => (
          <p key={item}>{item}</p>
        ))}
      </motion.div>
    </section>
  );
}
