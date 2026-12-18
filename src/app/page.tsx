import { Faq } from "@/components/faq";
import { Footer } from "@/components/footer";
import { LiveTranscript } from "@/components/live-transcript";
import { Nav } from "@/components/nav";
import { PhraseCycle } from "@/components/phrase-cycle";
import { LineReveal, Reveal } from "@/components/reveal";
import { mailto, site } from "@/lib/site";

function Label({ children }: { children: React.ReactNode }) {
  return <p className="mb-5 text-[13px] uppercase tracking-[0.16em] text-muted">{children}</p>;
}

const PLACES = [
  ["The shop counter", "Orders, rates and udhaar agreed in passing."],
  ["The site visit", "Measurements, changes and who signs off."],
  ["The client meeting", "What was promised, by whom, by when."],
  ["The family business meeting", "Decisions that otherwise live in one person's head."],
  ["The doctor's cabin", "Instructions you'll want to remember exactly."],
];

const STEPS = [
  {
    n: "01",
    title: "Put the phone down and talk",
    body: "Tap record and carry on. Vaani keeps going with the screen off, through bad network, for as long as the meeting runs.",
  },
  {
    n: "02",
    title: "Vaani works out who said what",
    body: "It separates the voices in the room and writes down every word in the language it was spoken — Hindi in Hindi, English in English.",
  },
  {
    n: "03",
    title: "You get notes you can act on",
    body: "A short summary, the decisions, and a to-do list with dates. Send it on WhatsApp before you've left the building.",
  },
];

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        {/* Hero */}
        <section className="grain relative overflow-hidden pt-[120px] md:pt-[132px]">
          <div className="mx-auto grid max-w-[1200px] items-center gap-16 px-6 pb-28 md:grid-cols-[1.08fr_0.92fr] md:pb-36">
            <div>
              <Reveal delay={0.05}>
                <p className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-line bg-card px-3.5 py-1.5 text-[13px] text-ink-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-saffron" />
                  Early access · India
                </p>
              </Reveal>
              <h1 className="font-serif text-[52px] font-normal leading-[1.02] tracking-[-0.025em] sm:text-[64px] lg:text-[74px]">
                <LineReveal
                  lines={[
                    "Every conversation,",
                    <span key="b">written down.</span>,
                    <em key="c" className="text-muted">In the language it happened.</em>,
                  ]}
                />
              </h1>
              <Reveal delay={0.45}>
                <p className="mt-8 max-w-[520px] text-[19px] leading-relaxed text-ink-2">
                  Vaani listens to your meetings, site visits and client calls, and hands you the transcript, the
                  decisions and the to-do list. Built for Hindi, English and everything in between.
                </p>
              </Reveal>
              <Reveal delay={0.55}>
                <div className="mt-10 flex flex-wrap items-center gap-4">
                  <a
                    href={mailto("Vaani early access")}
                    className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-[16px] font-medium text-paper transition-transform duration-300 hover:-translate-y-0.5"
                  >
                    Request early access
                    <span className="transition-transform duration-300 group-hover:translate-x-0.5">→</span>
                  </a>
                  <a href="#how" className="px-2 py-3.5 text-[16px] text-ink-2 underline decoration-line underline-offset-[6px] hover:decoration-ink">
                    See how it works
                  </a>
                </div>
              </Reveal>
            </div>
            <Reveal delay={0.35} y={30} className="flex justify-center md:justify-end">
              <LiveTranscript />
            </Reveal>
          </div>
        </section>

        {/* Places */}
        <section className="border-t border-line bg-card">
          <div className="mx-auto grid max-w-[1200px] gap-14 px-6 py-24 md:grid-cols-[0.8fr_1.2fr] md:py-32">
            <Reveal>
              <Label>Where it&apos;s used</Label>
              <h2 className="font-serif text-[40px] leading-[1.08] tracking-[-0.02em] md:text-[52px]">
                For the conversations that don&apos;t happen on Zoom.
              </h2>
              <p className="mt-6 max-w-[420px] text-[17px] leading-relaxed text-ink-2">
                Most of India&apos;s business is agreed face to face. Meeting tools never hear it. Vaani does.
              </p>
            </Reveal>
            <ol className="border-t border-line">
              {PLACES.map(([place, note], i) => (
                <Reveal key={place} delay={i * 0.06}>
                  <li className="group flex items-baseline gap-6 border-b border-line py-6 transition-colors">
                    <span className="font-mono text-[12px] text-muted">{String(i + 1).padStart(2, "0")}</span>
                    <span className="flex-1">
                      <span className="block font-serif text-[28px] leading-tight transition-transform duration-500 ease-out group-hover:translate-x-2 md:text-[34px]">
                        {place}
                      </span>
                      <span className="mt-1 block text-[15px] text-muted">{note}</span>
                    </span>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        {/* How it works */}
        <section id="how" className="border-t border-line">
          <div className="mx-auto max-w-[1200px] px-6 py-24 md:py-32">
            <Reveal className="max-w-[720px]">
              <Label>How it works</Label>
              <h2 className="font-serif text-[40px] leading-[1.08] tracking-[-0.02em] md:text-[52px]">
                You talk. Vaani takes the notes.
              </h2>
            </Reveal>
            <div className="mt-16 grid gap-px overflow-hidden rounded-[22px] border border-line bg-line md:grid-cols-3">
              {STEPS.map((s, i) => (
                <Reveal key={s.n} delay={i * 0.1} className="bg-paper p-8 md:p-10">
                  <p className="font-mono text-[13px] text-muted">{s.n}</p>
                  <h3 className="mt-10 font-serif text-[27px] leading-tight">{s.title}</h3>
                  <p className="mt-4 text-[16px] leading-relaxed text-ink-2">{s.body}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Languages */}
        <section id="languages" className="bg-ink text-paper">
          <div className="mx-auto max-w-[1200px] px-6 py-24 md:py-32">
            <div className="grid gap-12 md:grid-cols-[1fr_1.4fr]">
              <Reveal>
                <p className="mb-5 text-[13px] uppercase tracking-[0.16em] text-paper/50">Languages</p>
                <h2 className="font-serif text-[40px] leading-[1.08] tracking-[-0.02em] md:text-[52px]">
                  It understands how India actually speaks.
                </h2>
                <p className="mt-6 max-w-[400px] text-[17px] leading-relaxed text-paper/70">
                  People switch languages mid-sentence, mix in English numbers and Hindi verbs, and change accent
                  from one city to the next. Vaani is built and tuned for exactly that.
                </p>
              </Reveal>
              <Reveal delay={0.1} className="md:pt-14">
                <PhraseCycle />
              </Reveal>
            </div>
            <Reveal delay={0.15}>
              <div className="mt-20 grid gap-px overflow-hidden rounded-[18px] border border-paper/15 bg-paper/15 sm:grid-cols-3">
                {[
                  ["Hindi", "हिन्दी", "Available"],
                  ["English", "English", "Available"],
                  ["Hinglish", "Hinglish", "Available"],
                ].map(([name, native, status]) => (
                  <div key={name} className="bg-ink p-6">
                    <p className="font-hindi text-[30px]">{native}</p>
                    <p className="mt-2 flex items-center gap-2 text-[14px] text-paper/60">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#5fbf86]" /> {status}
                    </p>
                  </div>
                ))}
              </div>
              <p className="mt-6 text-[15px] text-paper/55">
                Coming next: <span className="text-paper/80">मराठी · বাংলা · தமிழ் · తెలుగు · ગુજરાતી · ಕನ್ನಡ</span>
              </p>
            </Reveal>
          </div>
        </section>

        {/* Output */}
        <section className="border-b border-line">
          <div className="mx-auto grid max-w-[1200px] items-start gap-16 px-6 py-24 md:grid-cols-2 md:py-32">
            <Reveal className="md:sticky md:top-28">
              <Label>What you get</Label>
              <h2 className="font-serif text-[40px] leading-[1.08] tracking-[-0.02em] md:text-[52px]">
                The notes you meant to take.
              </h2>
              <p className="mt-6 max-w-[440px] text-[17px] leading-relaxed text-ink-2">
                About a minute after you stop, every conversation becomes a page you can trust: what was said, what
                was decided, and who is doing what next.
              </p>
              <ul className="mt-10 space-y-4 text-[16px] text-ink-2">
                {[
                  "Full transcript, with every speaker named",
                  "Decisions and numbers pulled out for you",
                  "Tasks with owners and due dates",
                  "One tap to share on WhatsApp",
                  "Ask questions across past conversations",
                ].map((t) => (
                  <li key={t} className="flex gap-3">
                    <span className="mt-[9px] h-px w-4 shrink-0 bg-ink" />
                    {t}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.1}>
              <article className="rounded-[22px] border border-line bg-card p-7 md:p-9">
                <div className="flex items-center justify-between border-b border-line pb-5">
                  <div>
                    <p className="text-[13px] text-muted">Tue, 16 Dec · 32 min · Hinglish</p>
                    <h3 className="mt-1 font-serif text-[26px] leading-tight">Client call — Mehta Traders</h3>
                  </div>
                  <span className="rounded-full bg-brand-soft px-3 py-1 text-[13px] font-medium text-brand">Sales</span>
                </div>
                <div className="space-y-7 pt-6">
                  <div>
                    <p className="mb-3 text-[12px] uppercase tracking-[0.14em] text-muted">Summary</p>
                    <ul className="space-y-2 text-[16px] leading-relaxed">
                      <li>Rahul agreed to ₹1,20,000 for 50 units, delivered by 20 Dec.</li>
                      <li>Invoice in Mehta Traders&apos; name; Priya to share GST details.</li>
                      <li>2% discount if paid within 7 days.</li>
                    </ul>
                  </div>
                  <div>
                    <p className="mb-3 text-[12px] uppercase tracking-[0.14em] text-muted">Decided</p>
                    <p className="text-[16px]">Price locked at ₹2,400 per unit. No change to delivery date.</p>
                  </div>
                  <div>
                    <p className="mb-3 text-[12px] uppercase tracking-[0.14em] text-muted">To do</p>
                    <div className="divide-y divide-line rounded-[14px] border border-line">
                      {[
                        ["Send revised quotation", "You", "Tomorrow, 11 am"],
                        ["Share GST details", "Priya", "Thu"],
                        ["Confirm delivery address", "Rahul", "Mon"],
                      ].map(([t, who, due]) => (
                        <div key={t} className="flex items-center justify-between gap-4 px-4 py-3.5 text-[15px]">
                          <span className="flex items-center gap-3">
                            <span className="h-4 w-4 rounded-[5px] border border-ink/30" />
                            {t}
                          </span>
                          <span className="text-right text-[13px] text-muted">
                            {who} · {due}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="flex gap-3 pt-1">
                    <span className="rounded-full bg-[#1f6f47] px-4 py-2 text-[14px] font-medium text-white">Share on WhatsApp</span>
                    <span className="rounded-full border border-line px-4 py-2 text-[14px] text-ink-2">Open transcript</span>
                  </div>
                </div>
              </article>
            </Reveal>
          </div>
        </section>

        {/* Privacy */}
        <section id="privacy" className="bg-card">
          <div className="mx-auto max-w-[1200px] px-6 py-24 md:py-32">
            <Reveal className="max-w-[760px]">
              <Label>Privacy</Label>
              <h2 className="font-serif text-[40px] leading-[1.08] tracking-[-0.02em] md:text-[52px]">
                What&apos;s said in the room stays yours.
              </h2>
            </Reveal>
            <div className="mt-16 grid gap-12 md:grid-cols-3">
              {[
                ["Audio is deleted", "Recordings are removed from our servers the moment the transcript is ready."],
                ["Never trained on", "Your conversations are not used to train AI models unless you choose to allow it."],
                ["Consent, built in", "A one-tap notice lets everyone know they're being recorded, before you begin."],
              ].map(([t, b], i) => (
                <Reveal key={t} delay={i * 0.08} className="border-t border-ink pt-6">
                  <h3 className="font-serif text-[26px]">{t}</h3>
                  <p className="mt-3 text-[16px] leading-relaxed text-ink-2">{b}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="border-t border-line">
          <div className="mx-auto max-w-[1200px] px-6 py-24 md:py-32">
            <Reveal className="mx-auto max-w-[640px] text-center">
              <Label>Pricing</Label>
              <h2 className="font-serif text-[40px] leading-[1.08] tracking-[-0.02em] md:text-[52px]">
                Less than ₹6 a day.
              </h2>
            </Reveal>
            <div className="mx-auto mt-16 grid max-w-[880px] gap-6 md:grid-cols-2">
              <Reveal className="rounded-[22px] border border-line bg-card p-9">
                <p className="text-[15px] text-muted">Free</p>
                <p className="mt-3 font-serif text-[56px] leading-none">₹0</p>
                <p className="mt-2 text-[15px] text-muted">Forever</p>
                <ul className="mt-8 space-y-3 border-t border-line pt-6 text-[16px] text-ink-2">
                  <li>{site.plans.free.hours} hours of recording a month</li>
                  <li>Transcript, summary and tasks</li>
                  <li>Share on WhatsApp</li>
                </ul>
              </Reveal>
              <Reveal delay={0.08} className="rounded-[22px] bg-ink p-9 text-paper">
                <p className="text-[15px] text-paper/60">Pro</p>
                <p className="mt-3 font-serif text-[56px] leading-none">{site.plans.pro.price}</p>
                <p className="mt-2 text-[15px] text-paper/60">
                  {site.plans.pro.period} incl. GST · {site.plans.pro.monthly}
                </p>
                <ul className="mt-8 space-y-3 border-t border-paper/15 pt-6 text-[16px] text-paper/85">
                  <li>{site.plans.pro.hours} hours of recording a month</li>
                  <li>Ask questions across all your conversations</li>
                  <li>Everything in Free</li>
                </ul>
              </Reveal>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="border-t border-line bg-card">
          <div className="mx-auto grid max-w-[1200px] gap-14 px-6 py-24 md:grid-cols-[0.7fr_1.3fr] md:py-32">
            <Reveal>
              <Label>Questions</Label>
              <h2 className="font-serif text-[40px] leading-[1.08] tracking-[-0.02em] md:text-[52px]">Good to know</h2>
            </Reveal>
            <Reveal delay={0.08}>
              <Faq />
            </Reveal>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-ink text-paper">
          <div className="mx-auto max-w-[1200px] px-6 py-28 text-center md:py-36">
            <Reveal>
              <h2 className="mx-auto max-w-[900px] font-serif text-[46px] leading-[1.05] tracking-[-0.02em] md:text-[72px]">
                Stop taking notes. <em className="text-paper/55">Start listening.</em>
              </h2>
              <p className="mx-auto mt-6 max-w-[480px] text-[17px] text-paper/65">
                Vaani is opening to early users across India. Tell us a little about your work and we&apos;ll get you in.
              </p>
              <a
                href={mailto("Vaani early access")}
                className="mt-10 inline-flex items-center gap-2 rounded-full bg-paper px-7 py-4 text-[16px] font-medium text-ink transition-transform duration-300 hover:-translate-y-0.5"
              >
                Request early access →
              </a>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
