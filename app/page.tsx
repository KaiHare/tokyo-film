"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useState } from "react";

const lines = [
  "A quiet trailer for tonight.",
  "02.28 - Tokyo With You",
  "Press play to begin."
];

export default function HomePage() {
  const router = useRouter();
  const [leaving, setLeaving] = useState(false);

  const handlePlay = () => {
    if (leaving) return;
    setLeaving(true);
    setTimeout(() => {
      router.push("/film");
    }, 550);
  };

  return (
    <motion.main
      className="flex min-h-screen flex-col items-center justify-center gap-8 bg-ink px-6 text-center"
      initial={{ opacity: 1 }}
      animate={{ opacity: leaving ? 0 : 1 }}
      transition={{ duration: 0.55, ease: "easeInOut" }}
    >
      <motion.div
        className="space-y-3"
        initial="hidden"
        animate="show"
        variants={{
          hidden: {},
          show: {
            transition: {
              staggerChildren: 0.35
            }
          }
        }}
      >
        {lines.map((line, index) => (
          <motion.p
            key={line}
            variants={{
              hidden: { opacity: 0, y: 10 },
              show: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.9, ease: "easeOut" }
              }
            }}
            className={
              index === 1
                ? "text-2xl uppercase tracking-[0.22em] text-paper md:text-4xl"
                : "text-xs uppercase tracking-[0.35em] text-paper/70 md:text-sm"
            }
          >
            {line}
          </motion.p>
        ))}
      </motion.div>

      <motion.button
        type="button"
        onClick={handlePlay}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.98 }}
        className="mt-8 border border-paper/60 px-8 py-3 text-xs uppercase tracking-[0.4em] text-paper/90 transition hover:border-paper hover:text-paper"
      >
        Play
      </motion.button>
    </motion.main>
  );
}
