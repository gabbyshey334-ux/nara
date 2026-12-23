import Link from "next/link";
import { Container, NaraLogo } from "@/components/ui";
import { SUPPORT_EMAIL } from "@/lib/site";

const COLUMNS = [
  {
    title: "Product",
    links: [
      ["Examples", "/#examples"],
      ["How it works", "/#how-it-works"],
      ["Features", "/#features"],
      ["Pricing", "/#pricing"],
      ["FAQ", "/#faq"],
    ],
  },
  {
    title: "Account",
    links: [
      ["Log in", "/login"],
      ["Create with Nara", "/signup"],
    ],
  },
  {
    title: "Legal",
    links: [
      ["Privacy policy", "/privacy"],
      ["Terms and conditions", "/terms"],
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-line pt-16 pb-10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-[340px] left-1/2 -z-10 size-[700px] -translate-x-1/2 rounded-full opacity-60 blur-3xl"
        style={{ background: "radial-gradient(circle, var(--primary-400) 0%, var(--primary-100) 45%, transparent 70%)" }}
      />
      <Container>
        <div className="flex flex-col justify-between gap-12 md:flex-row">
          <div className="max-w-[360px]">
            <NaraLogo />
            <p className="mt-4 text-base leading-relaxed text-body">
              Nara helps businesses turn what they know into stories and visuals that make customers care. Where narratives flow.
            </p>
            <p className="mt-4 text-body">
              Contact:{" "}
              <a href={`mailto:${SUPPORT_EMAIL}`} className="font-medium text-navy hover:underline">
                {SUPPORT_EMAIL}
              </a>
            </p>
          </div>
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 md:gap-16">
            {COLUMNS.map((c) => (
              <div key={c.title}>
                <h3 className="text-sm font-medium text-navy">{c.title}</h3>
                <ul className="mt-4 flex flex-col gap-2.5">
                  {c.links.map(([label, href]) => (
                    <li key={label}>
                      <Link href={href} className="text-body hover:text-navy">
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-16 flex flex-col justify-between gap-4 border-t border-line pt-6 text-sm text-body sm:flex-row">
          <p>© 2026 Nara. All rights reserved.</p>
          <p>Payments secured by Paystack</p>
        </div>
      </Container>
    </footer>
  );
}
