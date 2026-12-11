import type { Metadata } from "next";
import Link from "next/link";
import { Check, NaraLogo } from "@/components/ui";
import { GoogleButton } from "@/components/auth/GoogleButton";
import Image from "next/image";
import { example } from "@/lib/landing/examples";

export const metadata: Metadata = {
  title: "Sign in · Nara",
};

const POINTS = [
  "Set up your brand once, in a short chat",
  "Get stories and visuals that fit your business",
  "Nothing is posted until you approve it",
];

export default function LoginPage() {
  return (
    <main className="grid min-h-dvh lg:grid-cols-2">
      {/* Form side */}
      <section className="flex flex-col px-5 py-6 sm:px-10 lg:px-16">
        <Link href="/" aria-label="Nara home" className="self-start">
          <NaraLogo />
        </Link>

        <div className="mx-auto flex w-full max-w-[400px] flex-1 flex-col justify-center py-12">
          <span className="self-start rounded-md border border-line bg-surface px-3 py-1.5 font-mono text-[13px] text-body">
            Welcome
          </span>
          <h1 className="mt-5 text-[34px] leading-[1.1] font-medium tracking-[-1px] sm:text-[40px]">
            Sign in to Nara
          </h1>
          <p className="mt-3 text-base leading-relaxed text-body">
            New here? Signing in creates your account. Then we&apos;ll get to know your business.
          </p>

          <div className="mt-8">
            <GoogleButton />
          </div>

          <ul className="mt-8 flex flex-col gap-3">
            {POINTS.map((p) => (
              <li key={p} className="flex items-center gap-2.5 text-[15px] text-body">
                <Check className="text-primary-500" />
                {p}
              </li>
            ))}
          </ul>

          <p className="mt-10 text-sm leading-relaxed text-muted">
            By continuing you agree to our{" "}
            <Link href="/terms" className="underline hover:text-navy">
              Terms
            </Link>{" "}
            and{" "}
            <Link href="/privacy" className="underline hover:text-navy">
              Privacy Policy
            </Link>
            . We never ask for your social media passwords.
          </p>
        </div>
      </section>

      {/* Visual side */}
      <section
        aria-hidden="true"
        className="relative m-2 hidden items-center justify-center overflow-hidden rounded-3xl lg:flex"
        style={{
          background:
            "radial-gradient(70% 60% at 90% 95%, var(--accent) 0%, transparent 60%), var(--gradient-brand)",
        }}
      >
        <div className="w-[330px] animate-float overflow-hidden rounded-3xl bg-white shadow-[0_40px_80px_-40px_rgba(0,0,0,0.6)]">
          <div className="relative aspect-[4/3]">
            <Image src={example("jewellery").image} alt="" fill sizes="330px" className="object-cover" style={{ objectPosition: "50% 30%" }} />
          </div>
          <p className="p-5 text-[15px] leading-relaxed font-semibold text-navy">{example("jewellery").after[0]}</p>
        </div>
        <p className="absolute bottom-10 left-10 max-w-[380px] text-[22px] leading-snug font-medium text-white">
          Your business has a story. Let&apos;s make people care about it.
        </p>
      </section>
    </main>
  );
}
