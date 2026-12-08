"use client";

import { useEffect, useState } from "react";

const TYPE_MS = 70;
const DELETE_MS = 40;
const HOLD_MS = 1600;
const GAP_MS = 300;

/**
 * Types a word, holds, deletes it, then types the next — looping forever.
 * The server render (and reduced-motion users) see the first word in full, so there's
 * no layout shift and search engines index real text. The full list is exposed to
 * screen readers separately by the parent, so this element is aria-hidden.
 */
export function Typewriter({ words, className = "" }: { words: string[]; className?: string }) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState(words[0] ?? "");
  const [deleting, setDeleting] = useState(false);
  const [animate, setAnimate] = useState(false);

  // Only animate on the client, and never for users who prefer reduced motion.
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setAnimate(!mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!animate || words.length < 2) return;
    const word = words[index];
    let delay: number;
    let next: () => void;

    if (!deleting && text === word) {
      delay = HOLD_MS;
      next = () => setDeleting(true);
    } else if (deleting && text === "") {
      delay = GAP_MS;
      next = () => {
        setDeleting(false);
        setIndex((i) => (i + 1) % words.length);
      };
    } else if (deleting) {
      delay = DELETE_MS;
      next = () => setText((t) => t.slice(0, -1));
    } else {
      delay = TYPE_MS;
      next = () => setText(word.slice(0, text.length + 1));
    }

    const id = window.setTimeout(next, delay);
    return () => window.clearTimeout(id);
  }, [animate, deleting, index, text, words]);

  return (
    <span aria-hidden="true" className={className}>
      {text}
      <span className="ml-[0.04em] inline-block w-[0.06em] animate-pulse bg-current align-[-0.08em]" style={{ height: "0.9em" }} />
    </span>
  );
}
