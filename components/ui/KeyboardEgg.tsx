"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

/** Type "rupsha" anywhere on the page. Nobody has to know. */
export default function KeyboardEgg() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    let buf = "";
    const onKey = (e: KeyboardEvent) => {
      buf = (buf + e.key.toLowerCase()).slice(-6);
      if (buf === "rupsha") {
        setShow(true);
        window.setTimeout(() => setShow(false), 3400);
        buf = "";
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <AnimatePresence>
      {show ? (
        <motion.div
          initial={{ y: 90, opacity: 0, rotate: -2 }}
          animate={{ y: 0, opacity: 1, rotate: 0 }}
          exit={{ y: 50, opacity: 0 }}
          className="fixed bottom-6 left-1/2 z-[95] max-w-[calc(100vw-2rem)] -translate-x-1/2 border-2 border-red bg-ink px-6 py-4 shadow-[8px_8px_0_var(--red)]"
          role="status"
        >
          <p className="display text-sm text-paper sm:text-base">
            You typed my name. We&apos;re best friends now.
          </p>
          <p className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-grey">
            Cheat code acknowledged ↗
          </p>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
