"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

const QA = [
  [
    "Which languages does Vaani understand?",
    "Hindi, English and Hinglish today, including conversations where people switch between them mid-sentence. Hindi is written in Hindi script and English in English. Marathi, Bengali, Tamil, Telugu, Gujarati and Kannada are next.",
  ],
  [
    "Does it work for in-person conversations, or only calls?",
    "In-person first. Put your phone on the table at a client meeting, a site visit or the shop counter. It also works for calls on speaker.",
  ],
  [
    "Is it legal to record a conversation?",
    "Laws differ, and the respectful thing is to ask. Vaani gives you a one-tap notice to share before you start, so everyone in the room knows.",
  ],
  [
    "What happens to my audio?",
    "It is deleted from our servers as soon as the transcript is ready. A copy stays on your phone for 7 days so you can play it back. Your conversations are never used to train models without your permission.",
  ],
  [
    "What if the network drops?",
    "Recording never depends on the network. Vaani keeps the audio on your phone and uploads it when you're back online.",
  ],
  [
    "Android or iPhone?",
    "Both. Early access starts on Android.",
  ],
] as const;

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="divide-y divide-line border-y border-line">
      {QA.map(([q, a], i) => {
        const isOpen = open === i;
        return (
          <div key={q}>
            <button
              onClick={() => setOpen(isOpen ? null : i)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-6 py-6 text-left"
            >
              <span className="font-serif text-[22px] leading-snug md:text-[24px]">{q}</span>
              <motion.span
                animate={{ rotate: isOpen ? 45 : 0 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-line text-[18px] text-ink-2"
                aria-hidden
              >
                +
              </motion.span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p className="max-w-[640px] pb-7 text-[17px] leading-relaxed text-ink-2">{a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
