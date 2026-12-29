import { ButtonLink, Check, Container, Eyebrow } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { CreatePanel } from "./CreatePreview";

export function FeatureCreate() {
  return (
    <section id="features" aria-labelledby="create-title" className="scroll-mt-24 py-[90px] sm:py-[130px]">
      <Container>
        <div className="grid grid-cols-[minmax(0,1fr)] items-center gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
          <Reveal>
            <Eyebrow>Create content</Eyebrow>
            <h2 id="create-title" className="mt-4 text-[32px] leading-[1.12] font-bold tracking-[-1px] text-balance text-navy sm:text-[46px]">
              Say what you want to achieve. Get a story written for your business.
            </h2>
            <p className="mt-5 max-w-[480px] text-[17px] leading-relaxed text-body">
              No more staring at a blank caption box. Choose the product, what the post should do and where it is going.
              Nara writes it using what it already knows about your brand.
            </p>
            <ul className="mt-7 space-y-3">
              {["A hook, a story and a call to action", "Written for the platform you choose", "Edit, copy or save every result"].map((p) => (
                <li key={p} className="flex items-center gap-2.5 text-[15px] font-medium text-navy">
                  <Check className="text-primary-500" />
                  {p}
                </li>
              ))}
            </ul>
            <ButtonLink href="/signup" className="mt-8">
              Create your first story
            </ButtonLink>
          </Reveal>
          <Reveal delay={120}>
            <CreatePanel />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
