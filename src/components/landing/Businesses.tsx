import { Container, SectionHeading } from "@/components/ui";
import { Reveal } from "@/components/Reveal";

/* Revision brief section 4: five audiences, each with its own examples. */
type Group = { title: string; body: string; items: string[]; icon: React.ReactNode };

const stroke = { fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round", strokeLinejoin: "round" } as const;

const GROUPS: Group[] = [
  {
    title: "Product sellers",
    body: "Turn product details into stories that show customers what is special.",
    items: ["Fashion and Ankara brands", "Jewellery and accessories", "Bakeries and food businesses", "Skincare and beauty brands", "Retail businesses", "FMCG products"],
    icon: (
      <>
        <path d="M6 8h12l1 12H5L6 8Z" />
        <path d="M9 8V7a3 3 0 0 1 6 0v1" />
      </>
    ),
  },
  {
    title: "Service providers",
    body: "Explain services and expertise in language customers understand.",
    items: ["Consultants", "Logistics companies", "Salons and barbers", "Healthcare providers", "Real estate businesses", "Agencies and professional services"],
    icon: (
      <>
        <rect x="3.5" y="8" width="17" height="11" rx="2" />
        <path d="M9 8V6.5A1.5 1.5 0 0 1 10.5 5h3A1.5 1.5 0 0 1 15 6.5V8M3.5 13h17" />
      </>
    ),
  },
  {
    title: "Startup founders",
    body: "Explain a new idea clearly and build awareness around it.",
    items: ["Early-stage founders", "Technology startups", "Founders introducing new products", "Entrepreneurs building brand awareness", "Startups explaining their products and services"],
    icon: (
      <>
        <path d="M12 3c3 2.2 4.5 5.2 4.5 9l-2 3h-5l-2-3C7.5 8.2 9 5.2 12 3Z" />
        <circle cx="12" cy="10" r="1.6" />
        <path d="M10 18c0 1.5.7 2.5 2 3 1.3-.5 2-1.5 2-3" />
      </>
    ),
  },
  {
    title: "FMCG brands",
    body: "Support product education and consistent brand communication.",
    items: ["Food and beverage brands", "Household products", "Personal care products", "Consumer goods manufacturers and distributors"],
    icon: (
      <>
        <path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z" />
        <path d="m4 7.5 8 4.5 8-4.5M12 12v9" />
      </>
    ),
  },
  {
    title: "Corporate organisations",
    body: "Support campaigns, customer education and customer communication.",
    items: ["Financial institutions", "Telecommunications companies", "Established companies", "NGOs and development organisations", "Customer education and business development programmes"],
    icon: (
      <>
        <path d="M5 21V5.5A1.5 1.5 0 0 1 6.5 4h7A1.5 1.5 0 0 1 15 5.5V21M15 10h3.5A1.5 1.5 0 0 1 20 11.5V21M3 21h18" />
        <path d="M8.5 8h3M8.5 12h3M8.5 16h3" />
      </>
    ),
  },
];

export function Businesses() {
  return (
    <section aria-labelledby="businesses-title" className="pb-[90px] sm:pb-[130px]">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Who Nara is for"
            title={<span id="businesses-title">Built for businesses and organisations of different sizes.</span>}
            subtitle="From a founder building a new idea to a growing consumer brand or an established organisation, every business has something worth communicating."
          />
          <p className="mx-auto mt-4 max-w-[640px] text-center text-base leading-relaxed text-body">
            Nara helps you turn what you know into meaningful stories and content that people can understand, connect
            with and remember.
          </p>
        </Reveal>

        {/* Stacked on phones, two across on tablets, three then two on desktop. */}
        <div className="mt-12 grid grid-cols-[minmax(0,1fr)] gap-4 sm:mt-16 md:grid-cols-2 lg:grid-cols-6">
          {GROUPS.map((g, gi) => (
            <Reveal key={g.title} delay={gi * 80} className={gi < 3 ? "lg:col-span-2" : "lg:col-span-3"}>
              <article className="lift relative h-full overflow-hidden rounded-[24px] bg-surface p-6 ring-1 ring-line sm:p-7">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-24 -right-24 size-56 rounded-full opacity-60 blur-3xl"
                  style={{ background: gi % 2 === 0 ? "var(--accent)" : "var(--primary-200)" }}
                />
                <span className="relative grid size-12 place-items-center rounded-2xl bg-primary-500 text-white shadow-[0_10px_24px_-10px_rgba(59,130,246,0.9)]">
                  <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" {...stroke}>
                    {g.icon}
                  </svg>
                </span>
                <h3 className="relative mt-5 text-[22px] font-bold tracking-[-0.5px] text-navy">{g.title}</h3>
                <p className="relative mt-1.5 text-[15px] leading-relaxed text-body">{g.body}</p>
                <ul className="relative mt-5 flex flex-wrap gap-2">
                  {g.items.map((it) => (
                    <li key={it} className="rounded-full bg-card px-3 py-1.5 text-[13px] font-medium text-navy ring-1 ring-line">
                      {it}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
