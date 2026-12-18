import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/legal";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Terms of use" };

export default function Terms() {
  return (
    <LegalPage title="Terms of use" updated="18 December 2026">
      <h2>1. The service</h2>
      <p>
        Vaani records conversations you choose to record and creates transcripts, summaries and tasks from them using
        automatic speech recognition and AI. Results are produced automatically and can contain mistakes. Check anything
        important before you rely on it.
      </p>

      <h2>2. Your account</h2>
      <p>
        You sign in with your mobile number. Keep access to your phone secure; you are responsible for activity on your
        account. You must be 18 or older to use Vaani.
      </p>

      <h2>3. Recording responsibly</h2>
      <p>
        Only record conversations you are part of or have the right to record, and get consent from the people you record
        where the law requires it. Do not use Vaani for anything illegal, to harass anyone, or to record people secretly.
      </p>

      <h2>4. Your content</h2>
      <p>
        Your recordings, transcripts and notes belong to you. You give us permission to process them only to provide the
        service to you. See our <Link href="/privacy">privacy policy</Link>.
      </p>

      <h2>5. Plans and payment</h2>
      <p>
        The Free plan includes a monthly recording allowance. Pro is a yearly subscription with a larger allowance and
        extra features. Prices include GST. Allowances reset each calendar month. You can cancel renewal at any time;
        refunds follow the rules of the app store you paid through.
      </p>

      <h2>6. Availability</h2>
      <p>
        We work to keep Vaani running and your data safe, but we can&apos;t promise the service will always be available
        or error-free. During early access, features may change.
      </p>

      <h2>7. Liability</h2>
      <p>
        To the extent the law allows, Vaani is not liable for indirect losses or for decisions made from automatically
        generated notes. Our total liability is limited to the amount you paid us in the 12 months before the claim.
      </p>

      <h2>8. Ending use</h2>
      <p>You can delete your account at any time from the app. We may suspend accounts that break these terms.</p>

      <h2>9. Law</h2>
      <p>These terms are governed by the laws of India.</p>

      <h2>10. Contact</h2>
      <p>
        <a href={`mailto:${site.email}`}>{site.email}</a>
      </p>
    </LegalPage>
  );
}
