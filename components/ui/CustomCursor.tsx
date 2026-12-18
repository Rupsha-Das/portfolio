"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

/**
 * Editorial pointer: a small red dot that swells into a labelled badge
 * over anything interactive (data-cursor="VIEW" etc.). Fine pointers
 * only — touch devices keep the native cursor.
 */
const CURSOR_PALETTES = {
  light: { accent: "#f32632", solid: "#080808", text: "#f2f1ed" },
  dark: { accent: "#ff4d57", solid: "#f2f1ed", text: "#131315" },
  anime: { accent: "#ff2e88", solid: "#2a1259", text: "#fff2f8" },
} as const;

type CursorTheme = keyof typeof CURSOR_PALETTES;

export default function CustomCursor() {
  const [theme, setTheme] = useState<CursorTheme>("light");
  const palette = CURSOR_PALETTES[theme];
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 550, damping: 45, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 550, damping: 45, mass: 0.4 });
  const [label, setLabel] = useState<string | null>(null);
  const [interactive, setInteractive] = useState(false);
  const [active, setActive] = useState(false);
  const [down, setDown] = useState(false);

  useEffect(() => {
    const sync = () => {
      const t = document.documentElement.dataset.theme;
      setTheme(t === "dark" || t === "anime" ? t : "light");
    };
    sync();
    const obs = new MutationObserver(sync);
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = requestAnimationFrame(() => setActive(true));
    document.documentElement.classList.add("custom-cursor-active");

    let raf = 0;
    const move = (e: MouseEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        x.set(e.clientX);
        y.set(e.clientY);
        const t = (e.target as HTMLElement)?.closest?.("[data-cursor]") as HTMLElement | null;
        if (t) {
          setLabel(t.dataset.cursor || "");
          setInteractive(true);
        } else {
          const link = (e.target as HTMLElement)?.closest?.("a,button,[role=button]");
          setLabel(null);
          setInteractive(Boolean(link));
        }
      });
    };
    const dn = () => setDown(true);
    const up = () => setDown(false);
    window.addEventListener("mousemove", move, { passive: true });
    window.addEventListener("mousedown", dn);
    window.addEventListener("mouseup", up);
    return () => {
      cancelAnimationFrame(id);
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mousedown", dn);
      window.removeEventListener("mouseup", up);
      document.documentElement.classList.remove("custom-cursor-active");
    };
  }, [x, y]);

  if (!active) return null;

  const withLabel = Boolean(label);

  return (
    <motion.div
      aria-hidden
      className="custom-cursor-el pointer-events-none fixed left-0 top-0 z-[99]"
      style={{ x: sx, y: sy }}
    >
      <motion.div
        className="flex items-center justify-center font-mono font-bold uppercase"
        animate={{
          width: withLabel ? 104 : interactive ? 40 : 12,
          height: withLabel ? 104 : interactive ? 40 : 12,
          backgroundColor: withLabel ? palette.solid : palette.accent,
          scale: down ? 0.82 : 1,
          rotate: withLabel ? -6 : 0,
          borderRadius: withLabel ? 0 : 999,
        }}
        transition={{ type: "spring", stiffness: 400, damping: 28 }}
        style={{
          translateX: "-50%",
          translateY: "-50%",
          border: interactive && !withLabel ? `2px solid ${palette.accent}` : "none",
          color: palette.text,
        }}
      >
        {label ? (
          <span className="px-2 text-center text-[10px] leading-tight tracking-[0.14em]">
            {label}
          </span>
        ) : null}
        {interactive && !withLabel ? (
          <motion.span
            className="absolute inset-[-7px] border border-dashed"
            style={{ borderColor: palette.accent }}
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 7, ease: "linear" }}
          />
        ) : null}
      </motion.div>
    </motion.div>
  );
}
