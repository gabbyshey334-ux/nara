import type { Metadata } from "next";
import Link from "next/link";
import { LegalContact, LegalPage, LegalSection } from "@/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Terms and conditions · Nara",
  description: "The terms that apply when you use Nara.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms and conditions"
      updated="23 December 2026"
      intro={<p>These terms apply when you use Nara. By creating an account, you agree to them.</p>}
    >
      <LegalSection title="What Nara is">
        <p>
          Nara is a business storytelling platform. It uses what you tell it about your business to write stories and create visual content
          that you can edit, save and share.
        </p>
      </LegalSection>

      <LegalSection title="Your account">
        <ul>
          <li>You must be at least 18 and able to act for the business you register.</li>
          <li>Give accurate information and keep your password private.</li>
          <li>You are responsible for what happens in your account. Tell us quickly if you think someone else has used it.</li>
        </ul>
      </LegalSection>

      <LegalSection title="Packages, credits and payments">
        <ul>
          <li>Nara is paid for through packages. Each package gives a number of credits for a set period.</li>
          <li>Prices are shown in naira before you pay. Payments are processed by Paystack.</li>
          <li>A credit is used only when Nara successfully creates content for you. A failed attempt does not use a credit.</li>
          <li>Editing, copying and saving content do not use credits.</li>
          <li>Unused credits expire when the package period ends.</li>
          <li>If we change prices or packages, the change applies to future purchases, not to a package you have already paid for.</li>
        </ul>
      </LegalSection>

      <LegalSection title="Refunds">
        <p>
          Because credits can be used as soon as they are bought, payments are generally not refunded once credits from that package have
          been used. If you were charged in error, charged twice, or did not receive the credits you paid for, contact us and we will put
          it right.
        </p>
      </LegalSection>

      <LegalSection title="Your content">
        <ul>
          <li>What you give Nara, such as your business details, photos and logos, remains yours.</li>
          <li>You may use the content Nara creates for you in your business, including commercially.</li>
          <li>You confirm that you have the right to use everything you upload.</li>
          <li>You allow Nara to store and process your content in order to provide the service to you.</li>
        </ul>
      </LegalSection>

      <LegalSection title="AI-generated content">
        <p>
          Content is created by artificial intelligence and may contain mistakes. Check every piece before you share it, especially
          prices, product claims and promises to customers. You are responsible for what you publish.
        </p>
      </LegalSection>

      <LegalSection title="Acceptable use">
        <p>Do not use Nara to:</p>
        <ul>
          <li>create content that is illegal, misleading, hateful or harmful;</li>
          <li>pretend to be another person or business;</li>
          <li>use material you do not have the right to use;</li>
          <li>disrupt the service, get around credit limits, or access other people&apos;s accounts.</li>
        </ul>
        <p>We may suspend or close an account that breaks these rules.</p>
      </LegalSection>

      <LegalSection title="Connected accounts and publishing">
        <p>
          When you connect a social media account, you do so through that platform&apos;s official sign-in, and that platform&apos;s own
          rules also apply. Publishing depends on those platforms, so Nara cannot promise that every post will be accepted by them.
        </p>
      </LegalSection>

      <LegalSection title="Availability">
        <p>
          We work to keep Nara available and reliable, but we cannot promise it will never be interrupted. Features may change as Nara
          improves.
        </p>
      </LegalSection>

      <LegalSection title="Liability">
        <p>
          Nara is provided as it is. As far as the law allows, Nara is not responsible for lost profit or indirect loss that comes from
          using the service, and our total responsibility to you is limited to what you paid us in the three months before the issue
          arose. Nothing in these terms removes rights you have by law.
        </p>
      </LegalSection>

      <LegalSection title="Ending your account">
        <p>You can stop using Nara at any time and ask us to delete your account. Unused credits are not paid out in cash.</p>
      </LegalSection>

      <LegalSection title="Privacy">
        <p>
          Our <Link href="/privacy">Privacy policy</Link> explains how we handle your information.
        </p>
      </LegalSection>

      <LegalSection title="Changes to these terms">
        <p>
          If we change these terms, we will update the date at the top of this page. If the change is significant, we will tell you
          before it takes effect.
        </p>
      </LegalSection>

      <LegalSection title="Governing law">
        <p>These terms are governed by the laws of the Federal Republic of Nigeria.</p>
      </LegalSection>

      <LegalContact about="these terms, your account or a payment" />
    </LegalPage>
  );
}
