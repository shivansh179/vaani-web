import { Footer } from "@/components/footer";
import { Nav } from "@/components/nav";

export function LegalPage({ title, updated, children }: { title: string; updated: string; children: React.ReactNode }) {
  return (
    <>
      <Nav />
      <main className="mx-auto max-w-[760px] px-6 pb-28 pt-[140px]">
        <p className="text-[13px] uppercase tracking-[0.16em] text-muted">Last updated {updated}</p>
        <h1 className="mt-4 font-serif text-[48px] leading-[1.05] tracking-[-0.02em] md:text-[60px]">{title}</h1>
        <div className="mt-12 space-y-5 text-[17px] leading-relaxed text-ink-2 [&_h2]:mt-12 [&_h2]:font-serif [&_h2]:text-[28px] [&_h2]:text-ink [&_li]:ml-5 [&_li]:list-disc [&_li]:pl-1 [&_ul]:space-y-2 [&_a]:text-brand [&_a]:underline [&_a]:underline-offset-4 [&_strong]:text-ink">
          {children}
        </div>
      </main>
      <Footer />
    </>
  );
}
