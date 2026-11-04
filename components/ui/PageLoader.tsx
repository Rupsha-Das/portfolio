"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { IDENTITY } from "@/lib/content";

/**
 * Opening title card — paper sheet, mono wordmark, red progress rule.
 * Lives ~1s, runs once per session, and is skipped entirely under
 * prefers-reduced-motion. Never blocks reading: it unmounts on its own.
 */
export function PageLoader() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShow(false);
      return;
    }
    if (sessionStorage.getItem("loader-seen") === "1") {
      setShow(false);
      return;
    }
    sessionStorage.setItem("loader-seen", "1");
    document.body.style.overflow = "hidden";
    const t = window.setTimeout(() => {
      setShow(false);
      document.body.style.overflow = "";
    }, 1050);
    return () => {
      window.clearTimeout(t);
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <AnimatePresence>
      {show ? (
        <motion.div
          className="loader"
          role="status"
          aria-label="Loading portfolio"
          exit={{ y: "-100%" }}
          transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
        >
          <p className="stamp">
            {IDENTITY.name} — portfolio
          </p>
          <p className="display text-[clamp(2rem,9vw,5rem)] leading-none">
            Portfolio<span className="text-red">.</span>
          </p>
          <div className="loader-bar" aria-hidden>
            <span />
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
