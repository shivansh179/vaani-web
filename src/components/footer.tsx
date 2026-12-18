import Link from "next/link";
import { Wordmark } from "@/components/nav";
import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto grid max-w-[1200px] gap-10 px-6 py-14 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <Wordmark />
          <p className="mt-4 max-w-[320px] text-[15px] leading-relaxed text-muted">
            Notes for the conversations that run India&apos;s businesses. Made in India.
          </p>
        </div>
        <div className="space-y-2.5 text-[15px]">
          <p className="text-[13px] uppercase tracking-[0.14em] text-muted">Product</p>
          <Link className="block text-ink-2 hover:text-ink" href="/#how">How it works</Link>
          <Link className="block text-ink-2 hover:text-ink" href="/#languages">Languages</Link>
          <Link className="block text-ink-2 hover:text-ink" href="/#pricing">Pricing</Link>
        </div>
        <div className="space-y-2.5 text-[15px]">
          <p className="text-[13px] uppercase tracking-[0.14em] text-muted">Company</p>
          <Link className="block text-ink-2 hover:text-ink" href="/privacy">Privacy policy</Link>
          <Link className="block text-ink-2 hover:text-ink" href="/terms">Terms of use</Link>
          <a className="block text-ink-2 hover:text-ink" href={`mailto:${site.email}`}>{site.email}</a>
        </div>
      </div>
      <div className="mx-auto flex max-w-[1200px] justify-between px-6 pb-10 text-[13px] text-muted">
        <span>© {2026} {site.name}</span>
        <span className="font-hindi">हर बातचीत, लिखी हुई।</span>
      </div>
    </footer>
  );
}
