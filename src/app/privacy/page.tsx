import type { Metadata } from "next";
import { LegalContact, LegalPage, LegalSection } from "@/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Privacy policy · Nara",
  description: "What information Nara collects, how it is used, and the choices you have.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy policy"
      updated="23 December 2026"
      intro={
        <p>
          Nara helps businesses turn what they know about their products and services into stories and visual content. This page explains
          what information we collect when you use Nara, why we collect it, and the choices you have.
        </p>
      }
    >
      <LegalSection title="Information we collect">
        <ul>
          <li>
            <strong>Account details:</strong> your name, email address and password, or your Google account name and email if you sign in
            with Google.
          </li>
          <li>
            <strong>Brand Memory:</strong> what you tell Nara about your business, such as its name, industry, products and services,
            customers, tone of voice and goals.
          </li>
          <li>
            <strong>Content:</strong> the stories and visuals Nara creates for you, your edits, and any logo, product photo or other file
            you upload.
          </li>
          <li>
            <strong>Payments:</strong> the package you bought, the amount, the date and the payment reference. Payments are handled by
            Paystack. Nara never sees or stores your card or bank details.
          </li>
          <li>
            <strong>Notifications:</strong> if you turn on notifications, a subscription identifier from your browser so that we can send
            them to that device.
          </li>
          <li>
            <strong>Technical information:</strong> basic details needed to run the service safely, such as the time of a request and the
            type of browser used.
          </li>
        </ul>
      </LegalSection>

      <LegalSection title="How we use it">
        <ul>
          <li>To create and manage your account and keep it secure.</li>
          <li>To write stories and create visuals that fit your business, using your Brand Memory.</li>
          <li>To keep track of your package, credits and payment history.</li>
          <li>To send emails you need, such as email verification and password reset, and notifications you have switched on.</li>
          <li>To fix problems and improve Nara.</li>
        </ul>
        <p>We do not sell your information.</p>
      </LegalSection>

      <LegalSection title="How AI is used">
        <p>
          Nara uses artificial intelligence to write and create content. To do that, the details needed for a request, such as your Brand
          Memory, the product you chose and any image you provide, are sent to the AI services Nara works with. AI can make mistakes, so
          please review everything before you share it.
        </p>
      </LegalSection>

      <LegalSection title="Who we share it with">
        <p>We share information only with the services needed to run Nara, and only what each one needs:</p>
        <ul>
          <li>Paystack, to process payments.</li>
          <li>AI services, to create your content.</li>
          <li>Hosting, storage and email providers that keep Nara running.</li>
          <li>Google, if you choose to sign in with Google.</li>
          <li>A social media platform, only when you connect your account through its official sign-in and ask Nara to publish for you.</li>
        </ul>
        <p>We may also share information when the law requires it.</p>
      </LegalSection>

      <LegalSection title="Social media accounts">
        <p>
          Nara never asks for your social media passwords. Accounts are connected only through each platform&apos;s official sign-in, and
          you can disconnect them at any time.
        </p>
      </LegalSection>

      <LegalSection title="Cookies and storage on your device">
        <p>
          Nara uses one essential cookie to keep you signed in. It also saves a few preferences on your device, such as your
          notification choices. Nara does not use advertising cookies.
        </p>
      </LegalSection>

      <LegalSection title="How long we keep it">
        <p>
          We keep your information for as long as you have an account. If you ask us to delete your account, we delete your information or
          make it anonymous, except records we must keep by law, such as payment records.
        </p>
      </LegalSection>

      <LegalSection title="Your rights">
        <p>
          Under the Nigeria Data Protection Act 2023 you can ask to see the information we hold about you, correct it, delete it, receive a
          copy of it, or withdraw your consent. You can update most of your details yourself in Settings and Brand Memory. You also have
          the right to complain to the Nigeria Data Protection Commission.
        </p>
      </LegalSection>

      <LegalSection title="Children">
        <p>Nara is made for businesses and is not intended for anyone under 18.</p>
      </LegalSection>

      <LegalSection title="Changes to this policy">
        <p>
          If we change this policy, we will update the date at the top of this page. If the change is significant, we will also tell you by
          email or inside Nara.
        </p>
      </LegalSection>

      <LegalContact about="your privacy or your information" />
    </LegalPage>
  );
}
