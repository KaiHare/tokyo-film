"use client";

import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import type { Shot } from "../data/film";

type ShotProps = {
  shot: Shot;
  chapterLabel: string;
  onEnter: (subtitle: string, chapterLabel: string) => void;
};

export default function Shot({ shot, chapterLabel, onEnter }: ShotProps) {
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
            onEnter(shot.subtitle, chapterLabel);
          }
        });
      },
      { threshold: 0.55 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [chapterLabel, onEnter, shot.subtitle]);

  return (
    <section
      id={shot.id}
      ref={ref}
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-ink"
    >
      {shot.type === "image" && shot.image ? (
        <>
          <motion.img
            src={shot.image}
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
            initial={{ opacity: 0 }}
            animate={{ opacity: isVisible ? 1 : 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-black/10 to-black/70" />
        </>
      ) : (
        <motion.div
          className="flex h-full w-full items-center justify-center bg-ink px-6 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: isVisible ? 1 : 0 }}
          transition={{ duration: 1.1, ease: "easeOut" }}
        >
          {shot.text && (
            <div className="space-y-3">
              {shot.text.split("\n").map((line, index) => (
                <p
                  key={`${line}-${index}`}
                  className="text-2xl uppercase tracking-[0.2em] text-paper md:text-4xl"
                >
                  {line}
                </p>
              ))}
            </div>
          )}
        </motion.div>
      )}
    </section>
  );
}
