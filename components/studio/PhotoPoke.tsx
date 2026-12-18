"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  booEmojiForPoke,
  chatForPoke,
  isVanishPoke,
  PHOTO_HIDDEN_MS,
  POKE_THROTTLE_MS,
} from "./portrait-config";
import { TornEdge } from "@/components/ui/TornEdge";

type Side = "left" | "right";
type PhotoDialogue = { id: number; text: string; side: Side };
const WELCOME: PhotoDialogue = { id: 0, text: "Hi, I’m Rupsha!", side: "left" };

/** Real-photo version of the portrait's existing tap-to-chat interaction. */
export function PhotoPoke() {
  const reduce = useReducedMotion();
  const [dialogue, setDialogue] = useState<PhotoDialogue>(WELCOME);
  const [photoHidden, setPhotoHidden] = useState(false);
  const pokeCount = useRef(0);
  const lastPokeAt = useRef(0);

  useEffect(() => {
    if (dialogue.id === 0) return;
    const timeout = window.setTimeout(() => setDialogue(WELCOME), 6000);
    return () => window.clearTimeout(timeout);
  }, [dialogue]);

  useEffect(() => {
    if (!photoHidden) return;
    const timeout = window.setTimeout(() => setPhotoHidden(false), PHOTO_HIDDEN_MS);
    return () => window.clearTimeout(timeout);
  }, [photoHidden]);

  const poke = () => {
    const now = performance.now();
    if (lastPokeAt.current > 0 && now - lastPokeAt.current < POKE_THROTTLE_MS) return;
    lastPokeAt.current = now;

    const id = pokeCount.current + 1;
    pokeCount.current = id;
    setDialogue({
      id,
      text: chatForPoke(id),
      side: id % 2 === 1 ? "right" : "left",
    });
    if (isVanishPoke(id)) setPhotoHidden(true);
  };

  const side = dialogue.side;

  return (
    <div className="portrait-stage">
      <aside className={`portrait-callout portrait-callout--${side}`}>
        <motion.p
          key={dialogue.id}
          aria-live={dialogue.id ? "polite" : undefined}
          className="portrait-callout-text"
          initial={{ opacity: 0, y: 8, rotate: side === "left" ? -3 : 3 }}
          animate={{ opacity: 1, y: 0, rotate: side === "left" ? -3 : 3 }}
          transition={{ duration: 0.28 }}
        >
          {dialogue.text}
        </motion.p>
        <svg viewBox="0 0 100 70" fill="none" aria-hidden className="portrait-callout-arrow">
          {side === "left" ? (
            <>
              <path d="M3 7C35 12 59 31 94 59" />
              <path d="m80 57 15 4-2-15" />
            </>
          ) : (
            <>
              <path d="M97 7C65 12 41 31 6 59" />
              <path d="m20 57-15 4 2-15" />
            </>
          )}
        </svg>
      </aside>

      <figure className="portrait-frag">
        <TornEdge side="top" seed={17} fill="#080808" />
        <button
          type="button"
          onClick={poke}
          aria-label={photoHidden ? "Rupsha has vanished — an emoji stand-in is saying boo" : "Tap Rupsha’s photo to chat"}
          disabled={photoHidden}
          data-cursor="SAY HI"
          className="portrait-photo-button"
        >
          <motion.img
            src="/art/portrait-on-black.png"
            alt="Rupsha Das smiling and holding a glass"
            width={1136}
            height={1384}
            loading="lazy"
            decoding="async"
            animate={photoHidden
              ? { opacity: 0, y: -8, scale: 0.96, filter: "blur(10px) brightness(0)" }
              : { opacity: 1, y: 0, scale: 1, filter: "blur(0px) brightness(1)" }}
            transition={{ duration: photoHidden ? 0.35 : 0.55, ease: [0.22, 1, 0.36, 1] }}
          />
        </button>
        {photoHidden && (
          <motion.div
            key={dialogue.id}
            aria-hidden="true"
            className="portrait-boo"
            initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.6, rotate: -6 }}
            animate={{ opacity: 1, scale: 1, rotate: -3 }}
            transition={reduce ? { duration: 0.01 } : { type: "spring", stiffness: 260, damping: 16 }}
          >
            <span className="portrait-boo-emoji">{booEmojiForPoke(dialogue.id)}</span>
            <span className="portrait-boo-word">BOO!</span>
          </motion.div>
        )}
      </figure>
    </div>
  );
}
