import { Container } from "@/components/ui";

const ITEMS = [
  "Bakeries",
  "Fashion brands",
  "Salons & spas",
  "Restaurants",
  "Skincare",
  "Consultants",
  "Fitness coaches",
  "Real estate",
  "Event planners",
  "Online stores",
];

/** Reference used a client-logo marquee; Nara shows who it's for instead. */
export function AudienceStrip() {
  const row = [...ITEMS, ...ITEMS];
  return (
    <section className="pt-[34px] pb-[100px] sm:pb-[120px]">
      <Container className="flex flex-col items-start gap-6 md:flex-row md:items-center md:gap-12">
        <p className="max-w-[260px] shrink-0 text-lg leading-snug font-medium">
          Made for product businesses and service providers.
        </p>
        <div className="relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
          <ul className="flex w-max animate-marquee gap-10">
            {row.map((item, i) => (
              <li
                key={i}
                aria-hidden={i >= ITEMS.length}
                className="text-2xl font-medium tracking-[-0.5px] whitespace-nowrap text-muted sm:text-[28px]"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
