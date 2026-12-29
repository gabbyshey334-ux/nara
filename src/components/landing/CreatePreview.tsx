import Image from "next/image";
import { ScaledFrame } from "@/components/dashboard/DashboardPreview";
import { SocialIcon } from "@/components/icons/social";
import { Check } from "@/components/ui";
import { example } from "@/lib/landing/examples";

const EX = example("jewellery");

function Label({ children }: { children: React.ReactNode }) {
  return <p className="font-mono text-[11px] tracking-wide text-muted uppercase">{children}</p>;
}

function Chip({ on = false, children }: { on?: boolean; children: React.ReactNode }) {
  return (
    <span className={`inline-flex h-9 items-center gap-1.5 rounded-full px-3.5 text-[13px] font-medium ${on ? "bg-primary-500 text-white" : "bg-surface text-body ring-1 ring-line"}`}>
      {children}
    </span>
  );
}

/** The choices a user makes on the Create screen, shown with one of the founder's sample businesses. */
function Choices() {
  return (
    <div className="space-y-4">
      <div>
        <Label>What is it about?</Label>
        <div className="mt-2 flex flex-wrap gap-2">
          <Chip on>Coral bead set</Chip>
          <Chip>Bridal beads</Chip>
        </div>
      </div>
      <div>
        <Label>What should it do?</Label>
        <div className="mt-2 flex flex-wrap gap-2">
          <Chip on>Tell the product&apos;s story</Chip>
          <Chip>Promote</Chip>
        </div>
      </div>
      <div>
        <Label>Where will you post it?</Label>
        <div className="mt-2 flex flex-wrap gap-2">
          <Chip on>
            <SocialIcon platform="instagram" size={14} variant="mono" /> Instagram
          </Chip>
          <Chip>
            <SocialIcon platform="whatsapp" size={14} variant="mono" /> WhatsApp
          </Chip>
          <Chip>
            <SocialIcon platform="facebook" size={14} variant="mono" /> Facebook
          </Chip>
        </div>
      </div>
    </div>
  );
}

/** The generated story with its actions. */
function Result({ photo = true }: { photo?: boolean }) {
  return (
    <div className="rounded-2xl bg-card p-4 shadow-[0_24px_60px_-34px_rgb(var(--shadow-tint)/0.7)] ring-1 ring-primary-200">
      <div className="flex items-center justify-between gap-3">
        <p className="font-mono text-[11px] tracking-wide text-primary-600 uppercase">Your story</p>
        <p className="flex items-center gap-1 text-[12px] font-medium text-success">
          <Check className="size-3.5" /> Saved
        </p>
      </div>
      {photo && (
        <div className="relative mt-3 aspect-[16/9] overflow-hidden rounded-xl bg-ink">
          <Image src={EX.image} alt="" fill sizes="400px" className="object-cover" style={{ objectPosition: EX.focus }} />
        </div>
      )}
      <p className="mt-3 text-[15px] leading-relaxed font-semibold text-navy">{EX.after[0]}</p>
      <p className="mt-2 text-[14px] leading-relaxed text-body">{EX.after[1]}</p>
      <div className="mt-4 flex gap-2 text-[13px] font-medium">
        <span className="flex-1 rounded-lg bg-surface py-2 text-center text-navy ring-1 ring-line">Edit</span>
        <span className="flex-1 rounded-lg bg-surface py-2 text-center text-navy ring-1 ring-line">Copy</span>
        <span className="flex-1 rounded-lg bg-primary-500 py-2 text-center text-white">Save</span>
      </div>
    </div>
  );
}

/** Phone screen for the hero: choosing what to say, then the story Nara wrote. */
export function CreatePreviewMobile({ height = 880, frameClassName = "bg-card" }: { height?: number; frameClassName?: string }) {
  return (
    <ScaledFrame width={420} height={height} className={frameClassName}>
      <div className="h-full bg-card px-5 pt-14 pb-5 text-left">
        <p className="text-[22px] font-bold tracking-[-0.5px] text-navy">Create a story</p>
        <p className="mt-1 text-[13px] text-muted">{EX.business} · using your Brand Memory</p>
        <div className="mt-5">
          <Choices />
        </div>
        <div className="mt-5">
          <Result />
        </div>
      </div>
    </ScaledFrame>
  );
}

/** Wide panel for the Create Content feature section. */
export function CreatePanel() {
  return (
    <div aria-hidden="true" className="rounded-[28px] bg-surface p-3 ring-1 ring-line sm:p-4">
      <div className="grid grid-cols-[minmax(0,1fr)] gap-3 sm:grid-cols-2 sm:gap-4">
        <div className="rounded-2xl bg-card p-5 ring-1 ring-line">
          <p className="text-[17px] font-bold text-navy">Create a story</p>
          <p className="mt-1 mb-4 text-[13px] text-muted">{EX.business}</p>
          <Choices />
          <div className="mt-5 flex h-11 items-center justify-center rounded-xl bg-primary-500 text-[14px] font-medium text-white">Create story</div>
        </div>
        <Result photo={false} />
      </div>
    </div>
  );
}
