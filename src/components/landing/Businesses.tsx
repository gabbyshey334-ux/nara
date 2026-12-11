import { Container, SectionHeading } from "@/components/ui";
import { Reveal } from "@/components/Reveal";

const GROUPS = [
  {
    title: "Product sellers",
    body: "Show why it's worth buying, not just that it's available.",
    items: ["Fashion and Ankara", "Jewellery and accessories", "Bakeries and food", "Skincare and beauty", "Perfumes", "Home and décor", "Gadgets and phones", "Fabrics and textiles"],
  },
  {
    title: "Service providers",
    body: "Explain what you do, how it works and why people trust you.",
    items: ["Salons and barbers", "Tailors and designers", "Real estate", "Event planners", "Caterers", "Cleaning services", "Tutors and coaches", "Clinics and wellness"],
  },
];

export function Businesses() {
  return (
    <section aria-labelledby="businesses-title" className="pb-[90px] sm:pb-[130px]">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Who Nara is for"
            title={<span id="businesses-title">Made for different kinds of businesses</span>}
            subtitle="Whether you sell something people can hold or a service they book, your business has something worth explaining."
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-[minmax(0,1fr)] gap-4 sm:mt-16 md:grid-cols-2">
          {GROUPS.map((g, gi) => (
            <Reveal key={g.title} delay={gi * 100}>
              <div className="relative h-full overflow-hidden rounded-[28px] bg-surface p-6 ring-1 ring-line sm:p-8">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-24 -right-24 size-64 rounded-full opacity-70 blur-3xl"
                  style={{ background: gi === 0 ? "var(--accent)" : "var(--primary-200)" }}
                />
                <h3 className="relative text-[24px] font-bold tracking-[-0.5px] text-navy">{g.title}</h3>
                <p className="relative mt-1.5 text-[15px] text-body">{g.body}</p>
                <ul className="relative mt-6 flex flex-wrap gap-2">
                  {g.items.map((it) => (
                    <li key={it} className="rounded-full bg-white px-3.5 py-2 text-[14px] font-medium text-navy ring-1 ring-line">
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
