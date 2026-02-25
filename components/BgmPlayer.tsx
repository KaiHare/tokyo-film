"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";

const AUDIO_SRC = "/audio/bgm.m4a";

export default function BgmPlayer() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [blocked, setBlocked] = useState(false);

  const tryPlay = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.55;

    try {
      await audio.play();
      setBlocked(false);
    } catch {
      setBlocked(true);
    }
  }, []);

  useEffect(() => {
    tryPlay();
  }, [tryPlay]);

  useEffect(() => {
    if (!blocked) return;

    const handler = () => {
      tryPlay();
    };

    window.addEventListener("click", handler, { once: true });
    window.addEventListener("touchstart", handler, { once: true });

    return () => {
      window.removeEventListener("click", handler);
      window.removeEventListener("touchstart", handler);
    };
  }, [blocked, tryPlay]);

  return (
    <>
      <audio ref={audioRef} src={AUDIO_SRC} loop preload="auto" />
      <AnimatePresence>
        {blocked && (
          <motion.button
            type="button"
            onClick={tryPlay}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="fixed bottom-6 right-6 z-40 border border-paper/40 bg-black/60 px-4 py-2 text-[10px] uppercase tracking-[0.35em] text-paper/70 backdrop-blur md:bottom-10 md:right-12"
            aria-label="Enable sound"
          >
            Tap to enable sound
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
