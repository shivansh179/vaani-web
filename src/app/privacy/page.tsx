import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/legal";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Privacy policy" };

export default function Privacy() {
  return (
    <LegalPage title="Privacy policy" updated="18 December 2026">
      <p>
        Vaani (&quot;we&quot;, &quot;us&quot;) makes an app that records conversations and turns them into transcripts,
        summaries and tasks. This policy explains what we collect, why, and the choices you have. It is written to meet
        India&apos;s Digital Personal Data Protection Act, 2023.
      </p>

      <h2>What we collect</h2>
      <ul>
        <li><strong>Account details:</strong> your mobile number (to sign you in with a one-time code), your name and your settings.</li>
        <li><strong>Recordings:</strong> the audio you choose to record in the app.</li>
        <li><strong>Conversation content:</strong> transcripts, summaries, decisions, tasks, speaker names and your edits.</li>
        <li><strong>Basic technical data:</strong> app version and error reports, to keep the service working.</li>
      </ul>
      <p>We do not collect your contacts, location or messages, and we do not show ads.</p>

      <h2>How we use it</h2>
      <ul>
        <li>To transcribe recordings, tell speakers apart, and create summaries, tasks and answers to your questions.</li>
        <li>To keep your account secure and the service running.</li>
        <li>
          To improve our speech recognition, <strong>only if you turn this on</strong>. We never use your conversations to
          train models without your explicit permission, and you can withdraw it at any time.
        </li>
      </ul>

      <h2>Audio is deleted after transcription</h2>
      <p>
        Audio uploaded to our servers is deleted as soon as the transcript has been made. A copy stays on your phone so
        you can play it back, and is removed from the phone automatically after 7 days. Transcripts and summaries are kept
        until you delete them.
      </p>

      <h2>Who processes your data</h2>
      <p>
        To turn speech into text and tell speakers apart, the audio is sent to our speech-to-text provider, Sarvam AI. If
        that service is unavailable, this runs on servers we operate instead. To write summaries, pull out tasks and answer questions, the transcript
        text (not the audio) is sent to our AI provider, Anthropic, under terms that do not allow it to train its models on
        your data. We use trusted providers for hosting and for sending sign-in codes by SMS. We do not sell your data.
      </p>

      <h2>Recording other people</h2>
      <p>
        You are responsible for getting consent from the people you record where the law requires it. The app includes a
        ready-made notice you can share before you start.
      </p>

      <h2>Your rights</h2>
      <ul>
        <li>See, correct or delete any conversation in the app.</li>
        <li>Delete your account and all its data from Profile → Delete my account.</li>
        <li>Withdraw consent for optional uses at any time.</li>
        <li>Raise any concern with our grievance officer (below).</li>
      </ul>

      <h2>Security</h2>
      <p>Data is encrypted in transit. Access to production systems is limited to the people who need it to run the service.</p>

      <h2>Children</h2>
      <p>Vaani is not meant for anyone under 18.</p>

      <h2>Contact and grievance officer</h2>
      <p>
        Email <a href={`mailto:${site.email}`}>{site.email}</a>. We reply within 7 days. See also our{" "}
        <Link href="/terms">terms of use</Link>.
      </p>
    </LegalPage>
  );
}
