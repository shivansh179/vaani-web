"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

const PHRASES = [
  { text: "कल तक quotation भेज देना।", note: "Hindi and English in one sentence", hindi: true },
  { text: "Delivery 20 तारीख़ को final है।", note: "Dates and numbers, caught correctly", hindi: true },
  { text: "Let's close this by Friday.", note: "English stays in English", hindi: false },
  { text: "भाव थोड़ा कम करो, पूरा माल ले लेंगे।", note: "The way the market really talks", hindi: true },
];

/** Large rotating line showing the kind of speech Vaani writes down. */
export function PhraseCycle() {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setI((n) => (n + 1) % PHRASES.length), 3200);
    return () => clearInterval(id);
  }, []);
  const p = PHRASES[i];

  return (
    <div className="relative min-h-[190px] md:min-h-[220px]">
      <AnimatePresence mode="wait">
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 28, filter: "blur(4px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={{ opacity: 0, y: -20, filter: "blur(4px)" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <p
            className={`text-[40px] leading-[1.15] tracking-tight text-paper sm:text-[56px] md:text-[72px] ${
              p.hindi ? "font-hindi" : "font-serif"
            }`}
          >
            “{p.text}”
          </p>
          <p className="mt-5 text-[15px] text-paper/55">{p.note}</p>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
