"use client";

import { AnimatePresence, motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";

const ease = [0.22, 1, 0.36, 1] as const;

type Line = { who: string; tone: string; at: string; text: string; hindi?: boolean };

const LINES: Line[] = [
  { who: "Rahul", tone: "text-brand", at: "00:04", text: "सर, पाँच सौ brackets चाहिए, ₹240 per piece पे।", hindi: true },
  { who: "You", tone: "text-ink", at: "00:11", text: "Done. But we need 50% advance before we ship." },
  { who: "Rahul", tone: "text-brand", at: "00:17", text: "ठीक है, advance मैं कल तक भेज दूँगा।", hindi: true },
  { who: "Priya", tone: "text-saffron", at: "00:24", text: "Invoice मैं Monday तक raise कर दूँगी।", hindi: true },
];

const WORD_MS = 120;
const LINE_GAP_MS = 650;

/** A working miniature of the app: a live transcript that writes itself, then the notes Vaani produces. */
export function LiveTranscript() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-60px" });
  const [line, setLine] = useState(0); // lines fully or partly shown
  const [words, setWords] = useState(0); // words shown of the current line
  const [summary, setSummary] = useState(false);
  const [cycle, setCycle] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timers: ReturnType<typeof setTimeout>[] = [];
    if (reduce) {
      timers.push(setTimeout(() => { setLine(LINES.length); setSummary(true); }, 0));
      return () => timers.forEach(clearTimeout);
    }
    let t = 400;
    LINES.forEach((l, i) => {
      timers.push(setTimeout(() => { setLine(i + 1); setWords(0); }, t));
      const n = l.text.split(" ").length;
      for (let w = 1; w <= n; w++) timers.push(setTimeout(() => setWords(w), t + w * WORD_MS));
      t += n * WORD_MS + LINE_GAP_MS;
    });
    timers.push(setTimeout(() => setSummary(true), t + 300));
    timers.push(
      setTimeout(() => {
        setSummary(false);
        setLine(0);
        setWords(0);
        setCycle((c) => c + 1);
      }, t + 7500),
    );
    return () => timers.forEach(clearTimeout);
  }, [inView, cycle]);

  const elapsed = summary ? "00:31" : LINES[Math.max(0, line - 1)]?.at ?? "00:00";

  return (
    <div ref={ref} className="relative w-full max-w-[460px] pb-[150px]">
      <div className="rounded-[22px] border border-line bg-card shadow-[0_1px_0_rgba(22,21,15,0.04),0_30px_60px_-30px_rgba(22,21,15,0.25)]">
        {/* header */}
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <div>
            <p className="text-[13px] text-muted">Site visit · Andheri East</p>
            <p className="font-serif text-[19px] leading-tight">Bracket order — Rahul</p>
          </div>
          <div className="flex items-center gap-2 rounded-full border border-line px-3 py-1.5">
            {summary ? (
              <span className="h-2 w-2 rounded-full bg-[#2f7d4f]" />
            ) : (
              <span className="live-dot h-2 w-2 rounded-full bg-live" />
            )}
            <span className="font-mono text-[12px] tabular-nums text-ink-2">{summary ? "Done" : elapsed}</span>
          </div>
        </div>

        {/* waveform */}
        <div className="flex h-10 items-center gap-[3px] px-5" aria-hidden>
          {Array.from({ length: 46 }).map((_, i) => (
            <span
              key={i}
              className={`wave-bar w-[3px] rounded-full ${summary ? "bg-line" : "bg-ink/25"}`}
              style={{
                height: `${10 + ((i * 37) % 22)}px`,
                animationDelay: `${(i % 9) * 0.09}s`,
                animationPlayState: summary ? "paused" : "running",
              }}
            />
          ))}
        </div>

        {/* transcript */}
        <div className="min-h-[248px] space-y-4 px-5 pb-5 pt-1">
          {LINES.slice(0, line).map((l, i) => {
            const all = l.text.split(" ");
            const shown = i === line - 1 && !summary ? all.slice(0, words) : all;
            return (
              <motion.div
                key={`${cycle}-${i}`}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease }}
              >
                <div className="mb-0.5 flex items-baseline justify-between">
                  <span className={`text-[13px] font-semibold ${l.tone}`}>{l.who}</span>
                  <span className="font-mono text-[11px] text-muted">{l.at}</span>
                </div>
                <p className={`text-[16px] leading-snug text-ink ${l.hindi ? "font-hindi" : ""}`}>
                  {shown.join(" ")}
                  {i === line - 1 && !summary && shown.length < all.length && (
                    <span className="ml-0.5 inline-block h-[1em] w-[2px] translate-y-[2px] bg-ink/60" />
                  )}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* notes card */}
      <AnimatePresence>
        {summary && (
          <motion.div
            key={`s-${cycle}`}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12, transition: { duration: 0.35 } }}
            transition={{ duration: 0.7, ease }}
            className="absolute bottom-0 -left-4 right-4 rounded-[18px] border border-ink/10 bg-ink p-5 text-paper shadow-[0_30px_60px_-25px_rgba(22,21,15,0.6)] sm:-left-10 sm:right-10"
          >
            <p className="mb-3 text-[12px] uppercase tracking-[0.14em] text-paper/55">Notes · ready in 40 s</p>
            <ul className="space-y-1.5 text-[15px]">
              <li>500 brackets at ₹240 each</li>
              <li>50% advance before dispatch</li>
            </ul>
            <div className="mt-4 space-y-2 border-t border-paper/15 pt-3 text-[14px]">
              {[
                ["Rahul sends the advance", "Tomorrow"],
                ["Priya raises the invoice", "Monday"],
              ].map(([task, due]) => (
                <div key={task} className="flex items-center justify-between">
                  <span className="flex items-center gap-2.5">
                    <span className="h-3.5 w-3.5 rounded-[4px] border border-paper/40" />
                    {task}
                  </span>
                  <span className="font-mono text-[12px] text-paper/60">{due}</span>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
