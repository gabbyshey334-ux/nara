"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useSession } from "@/components/app/AppShell";
import { StatusBadge } from "@/components/app/StatusBadge";
import { PostPreview } from "@/components/dashboard/PostPreview";
import { PLATFORMS, SUPPORTED_PLATFORMS, SocialIcon, platformFromLabel, type PlatformId } from "@/components/icons/social";
import { ApiError } from "@/lib/api/client";
import { approveContent, createStory, deleteStory, editStory, listContent, type ContentItem } from "@/lib/api/content";
import { getEntitlement, type Entitlement } from "@/lib/api/entitlement";

const GOALS = ["Drive orders", "Build trust", "Answer doubts", "Launch something", "Bring customers back", "Grow followers"];

const FORMATS: Record<PlatformId, string[]> = {
  instagram: ["Post", "Story", "Carousel caption"],
  facebook: ["Post", "Story"],
  tiktok: ["Video caption", "Video script"],
  linkedin: ["Post"],
  x: ["Post", "Thread"],
  whatsapp: ["Status", "Broadcast message"],
};

type Phase = { name: "form" } | { name: "working"; startedAt: number } | { name: "result"; item: ContentItem };

function errorText(e: unknown) {
  if (e instanceof ApiError) {
    if (e.status === 402 || /credit|unit|entitlement|pack/i.test(e.message)) return "You've used all your credits. Get a pack to keep creating.";
    return e.message;
  }
  return typeof navigator !== "undefined" && !navigator.onLine ? "You're offline. Reconnect and try again." : "Something went wrong. Nothing was charged. Please try again.";
}

export function CreateStory() {
  const { profile } = useSession();
  const router = useRouter();
  const params = useSearchParams();
  const draftId = params.get("draft");

  const myPlatforms = profile.platforms.map(platformFromLabel).filter((p): p is PlatformId => p !== null && SUPPORTED_PLATFORMS.includes(p));
  const platformChoices = myPlatforms.length ? [...myPlatforms, ...SUPPORTED_PLATFORMS.filter((p) => !myPlatforms.includes(p))] : SUPPORTED_PLATFORMS;

  const startProduct = profile.offerings.find((o) => o.name === params.get("product"))?.id ?? profile.offerings[0]?.id ?? "";
  const startPlatform = (SUPPORTED_PLATFORMS as string[]).includes(params.get("platform") ?? "") ? (params.get("platform") as PlatformId) : platformChoices[0];

  const [offeringId, setOfferingId] = useState(startProduct);
  const [goal, setGoal] = useState(GOALS.includes(params.get("goal") ?? "") ? params.get("goal")! : GOALS[0]);
  const [platform, setPlatform] = useState<PlatformId>(startPlatform);
  const [format, setFormat] = useState(FORMATS[startPlatform][0]);
  const [notes, setNotes] = useState("");
  const [phase, setPhase] = useState<Phase>(draftId ? { name: "working", startedAt: 0 } : { name: "form" });
  const [error, setError] = useState<string | null>(null);
  const [ent, setEnt] = useState<Entitlement | null>(null);
  const abort = useRef<AbortController | null>(null);

  useEffect(() => {
    getEntitlement().then(setEnt).catch(() => {});
  }, []);

  // Opening a saved story to edit it (?draft=id).
  useEffect(() => {
    if (!draftId) return;
    listContent({ limit: 200 })
      .then((items) => {
        const item = items.find((c) => c.id === draftId);
        if (item) setPhase({ name: "result", item });
        else {
          setError("We couldn't find that story. It may have been deleted.");
          setPhase({ name: "form" });
        }
      })
      .catch((e) => {
        setError(errorText(e));
        setPhase({ name: "form" });
      });
  }, [draftId]);

  const credits = ent?.status === "active" ? (ent.units.remaining ?? 0) : 0;
  const canCreate = ent === null || (ent.status === "active" && credits > 0);
  const product = profile.offerings.find((o) => o.id === offeringId);

  async function generate() {
    if (!product) return;
    setError(null);
    const ctrl = new AbortController();
    abort.current = ctrl;
    setPhase({ name: "working", startedAt: Date.now() });
    try {
      const item = await createStory({ offeringId, productName: product.name, platform, format, goal, notes }, ctrl.signal);
      setPhase({ name: "result", item });
      getEntitlement().then(setEnt).catch(() => {});
    } catch (e) {
      if (ctrl.signal.aborted) {
        setError("Stopped. If Nara had already finished, the story will still be in History.");
      } else {
        setError(errorText(e));
      }
      setPhase({ name: "form" });
    }
  }

  if (phase.name === "working") {
    return <Working draft={!!draftId} onCancel={draftId ? undefined : () => abort.current?.abort()} />;
  }

  if (phase.name === "result") {
    return (
      <StoryEditor
        key={phase.item.id}
        item={phase.item}
        businessName={profile.businessName}
        isNew={!draftId}
        credits={ent?.status === "active" ? credits : null}
        onAnother={() => {
          setError(null);
          setPhase({ name: "form" });
          if (draftId) router.replace("/create");
        }}
        onDeleted={() => router.push("/history")}
      />
    );
  }

  return (
    <div className="mx-auto max-w-[720px]">
      <h1 className="text-[30px] leading-tight font-bold tracking-[-1px] text-navy sm:text-[40px]">Create a story</h1>
      <p className="mt-3 text-base leading-relaxed text-body">
        Pick what to talk about and where it&apos;s going. Nara uses your Brand Memory to write it in your voice.
      </p>

      {ent && !canCreate && (
        <div className="mt-6 flex flex-col gap-3 rounded-2xl bg-accent-soft p-5 ring-1 ring-accent sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[15px] text-navy">
            {ent.status === "active" ? "You've used all your story credits for this pack." : "You need a pack to create stories."}
          </p>
          <Link href="/billing" className="inline-flex h-10 shrink-0 items-center justify-center rounded-lg bg-primary-500 px-4 text-sm font-medium text-white hover:bg-primary-600">
            Choose a pack
          </Link>
        </div>
      )}

      <div className="mt-6 space-y-6 rounded-2xl bg-card p-5 ring-1 ring-line sm:p-7">
        <Field label="What is it about?" hint={profile.offerings.length ? undefined : "Add a product or service in your Brand Memory first."}>
          {profile.offerings.length ? (
            <div className="flex flex-wrap gap-2">
              {profile.offerings.map((o) => (
                <Chip key={o.id} on={offeringId === o.id} onClick={() => setOfferingId(o.id)}>
                  {o.name}
                </Chip>
              ))}
            </div>
          ) : (
            <Link href="/brand-memory" className="inline-flex h-10 items-center rounded-lg px-4 text-sm font-medium text-primary-600 ring-1 ring-line hover:bg-surface">
              Add products or services
            </Link>
          )}
        </Field>

        <Field label="What should it do?">
          <div className="flex flex-wrap gap-2">
            {GOALS.map((g) => (
              <Chip key={g} on={goal === g} onClick={() => setGoal(g)}>
                {g}
              </Chip>
            ))}
          </div>
        </Field>

        <Field label="Where will you post it?">
          <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
            {platformChoices.map((p) => (
              <button
                key={p}
                type="button"
                aria-pressed={platform === p}
                onClick={() => {
                  setPlatform(p);
                  setFormat(FORMATS[p][0]);
                }}
                className={`flex flex-col items-center gap-1.5 rounded-xl px-2 py-3 text-[12px] font-medium transition-colors ${platform === p ? "bg-ink text-white" : "bg-surface text-body ring-1 ring-line hover:ring-primary-200"}`}
              >
                <SocialIcon platform={p} size={22} variant={platform === p ? "mono" : "brand"} />
                {PLATFORMS[p].short}
              </button>
            ))}
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {FORMATS[platform].map((f) => (
              <Chip key={f} small on={format === f} onClick={() => setFormat(f)}>
                {f}
              </Chip>
            ))}
          </div>
        </Field>

        <Field label="Anything Nara should know?" optional>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value.slice(0, 300))}
            rows={3}
            placeholder="e.g. 10% off this weekend, mention free delivery in Lekki"
            className="w-full resize-none rounded-xl border border-line px-4 py-3 text-[15px] text-navy outline-none placeholder:text-muted focus:border-primary-400"
          />
          <p className="mt-1 text-right text-[12px] text-muted">{notes.length}/300</p>
        </Field>

        <p className="rounded-xl bg-surface px-4 py-3 text-[13px] text-body">
          Adding your own logo and product photos is coming soon. For now Nara designs the visual from your Brand Memory.
        </p>

        {error && (
          <p role="alert" className="rounded-xl bg-primary-50 px-4 py-3 text-[14px] text-primary-700">
            {error}
          </p>
        )}

        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[13px] text-muted">
            {ent?.status === "active" ? `Uses 1 credit, only if it works. ${credits} left.` : "Uses 1 credit, only if it works."}
          </p>
          <button
            type="button"
            onClick={generate}
            disabled={!product || !canCreate}
            className="h-12 rounded-xl bg-primary-500 px-6 text-base font-medium text-white hover:bg-primary-600 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Write my story
          </button>
        </div>
      </div>
    </div>
  );
}

function Field({ label, hint, optional, children }: { label: string; hint?: string; optional?: boolean; children: React.ReactNode }) {
  return (
    <fieldset>
      <legend className="mb-2.5 text-[15px] font-semibold text-navy">
        {label} {optional && <span className="font-normal text-muted">(optional)</span>}
      </legend>
      {hint && <p className="mb-2 text-[13px] text-body">{hint}</p>}
      {children}
    </fieldset>
  );
}

function Chip({ on, onClick, small, children }: { on: boolean; onClick: () => void; small?: boolean; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      className={`rounded-full font-medium transition-colors ${small ? "h-8 px-3 text-[13px]" : "h-10 px-4 text-[14px]"} ${on ? "bg-primary-500 text-white" : "bg-surface text-body ring-1 ring-line hover:ring-primary-200"}`}
    >
      {children}
    </button>
  );
}

const STEPS = ["Reading your Brand Memory", "Finding the story angle", "Writing in your voice", "Designing the visual"];

function Working({ draft, onCancel }: { draft: boolean; onCancel?: () => void }) {
  const [step, setStep] = useState(0);
  useEffect(() => {
    if (draft) return;
    const t = setInterval(() => setStep((s) => Math.min(s + 1, STEPS.length - 1)), 2200);
    return () => clearInterval(t);
  }, [draft]);

  return (
    <div className="mx-auto max-w-[480px] rounded-2xl bg-card p-8 text-center ring-1 ring-line" role="status" aria-live="polite">
      <span className="mx-auto block size-10 animate-spin rounded-full border-[3px] border-line border-t-primary-500" aria-hidden="true" />
      {draft ? (
        <p className="mt-5 text-[16px] font-medium text-navy">Opening your story…</p>
      ) : (
        <>
          <p className="mt-5 text-[18px] font-bold text-navy">Nara is writing your story</p>
          <ul className="mx-auto mt-5 max-w-[280px] space-y-2 text-left text-[14px]">
            {STEPS.map((s, i) => (
              <li key={s} className={`flex items-center gap-2.5 ${i <= step ? "text-navy" : "text-muted"}`}>
                <span className={`grid size-5 place-items-center rounded-full text-[11px] ${i < step ? "bg-success text-white" : i === step ? "bg-primary-500 text-white" : "bg-surface-2"}`}>
                  {i < step ? "✓" : ""}
                </span>
                {s}
              </li>
            ))}
          </ul>
          <p className="mt-5 text-[13px] text-muted">Usually under 30 seconds. You can keep this tab open.</p>
          {onCancel && (
            <button type="button" onClick={onCancel} className="mt-4 h-10 rounded-lg px-4 text-sm font-medium text-navy ring-1 ring-line hover:bg-surface">
              Cancel
            </button>
          )}
        </>
      )}
    </div>
  );
}

function StoryEditor({
  item: initial,
  businessName,
  isNew,
  credits,
  onAnother,
  onDeleted,
}: {
  item: ContentItem;
  businessName: string;
  isNew: boolean;
  credits: number | null;
  onAnother: () => void;
  onDeleted: () => void;
}) {
  const [item, setItem] = useState(initial);
  const [hook, setHook] = useState(initial.hook);
  const [body, setBody] = useState(initial.body);
  const [cta, setCta] = useState(initial.cta);
  const [busy, setBusy] = useState<null | "save" | "approve" | "delete">(null);
  const [note, setNote] = useState<{ text: string; error?: boolean } | null>(null);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const dirty = hook !== item.hook || body !== item.body || cta !== item.cta;
  const caption = [hook, body, cta].filter(Boolean).join("\n\n");

  async function act(kind: "save" | "approve" | "delete", fn: () => Promise<void>) {
    setBusy(kind);
    setNote(null);
    try {
      await fn();
    } catch (e) {
      setNote({ text: errorText(e), error: true });
    } finally {
      setBusy(null);
    }
  }

  const save = () =>
    act("save", async () => {
      const updated = await editStory(item.id, { hook, body, cta });
      setItem(updated);
      setNote({ text: "Changes saved. Editing is always free." });
    });

  const approve = () =>
    act("approve", async () => {
      if (dirty) await editStory(item.id, { hook, body, cta });
      const updated = await approveContent(item.id);
      setItem(updated);
      setNote({ text: "Approved. Copy the caption and post it on " + PLATFORMS[item.platform].name + "." });
    });

  async function copy() {
    try {
      await navigator.clipboard.writeText(caption);
      setNote({ text: "Caption copied." });
    } catch {
      setNote({ text: "Couldn't copy. Select the text and copy it yourself.", error: true });
    }
  }

  return (
    <div className="mx-auto max-w-[1000px]">
      <div className="flex flex-wrap items-center gap-3">
        <h1 className="text-[28px] leading-tight font-bold tracking-[-1px] text-navy sm:text-[34px]">{isNew ? "Your story is ready" : "Edit story"}</h1>
        <StatusBadge status={item.status} />
      </div>
      <p className="mt-2 text-[15px] text-body">
        {item.productName} · {PLATFORMS[item.platform].name}{PLATFORMS[item.platform].name.endsWith(item.format) ? "" : ` ${item.format.toLowerCase()}`} · {item.objective}
      </p>
      {item.angle && (
        <p className="mt-3 inline-block rounded-xl bg-surface px-4 py-2 text-[14px] text-navy">
          <span className="font-semibold">Angle:</span> {item.angle}
        </p>
      )}

      <div className="mt-6 grid gap-6 lg:grid-cols-[340px_1fr]">
        <div className="lg:sticky lg:top-6 lg:self-start">
          <PostPreview item={{ ...item, hook, body, cta }} businessName={businessName} />
        </div>

        <div className="rounded-2xl bg-card p-5 ring-1 ring-line sm:p-6">
          <TextBox label="Hook" value={hook} onChange={setHook} rows={2} />
          <TextBox label="Story" value={body} onChange={setBody} rows={9} />
          <TextBox label="Call to action" value={cta} onChange={setCta} rows={2} />

          {note && (
            <p role={note.error ? "alert" : "status"} className={`mt-4 rounded-xl px-4 py-3 text-[14px] ${note.error ? "bg-primary-50 text-primary-700" : "bg-success-50 text-success"}`}>
              {note.text}
            </p>
          )}

          <div className="mt-5 grid gap-2 sm:grid-cols-2">
            {item.status === "ready_for_approval" && (
              <button type="button" onClick={approve} disabled={busy !== null} className="h-11 rounded-xl bg-primary-500 px-4 text-[15px] font-medium text-white hover:bg-primary-600 disabled:opacity-50 sm:col-span-2">
                {busy === "approve" ? "Approving…" : "Approve"}
              </button>
            )}
            <button type="button" onClick={save} disabled={!dirty || busy !== null} className="h-11 rounded-xl px-4 text-[14px] font-medium text-navy ring-1 ring-line hover:bg-surface disabled:opacity-50">
              {busy === "save" ? "Saving…" : "Save changes"}
            </button>
            <button type="button" onClick={copy} className="h-11 rounded-xl px-4 text-[14px] font-medium text-navy ring-1 ring-line hover:bg-surface">
              Copy caption
            </button>
          </div>

          <div className="mt-5 flex flex-col gap-3 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
            <button type="button" onClick={onAnother} className="text-left text-[14px] font-medium text-primary-600 hover:underline">
              Make another version{credits !== null ? ` (1 credit, ${credits} left)` : " (1 credit)"}
            </button>
            {confirmDelete ? (
              <span className="flex items-center gap-2 text-[13px]">
                <span className="text-body">Delete this story?</span>
                <button
                  type="button"
                  disabled={busy !== null}
                  onClick={() =>
                    act("delete", async () => {
                      await deleteStory(item.id);
                      onDeleted();
                    })
                  }
                  className="h-9 rounded-lg bg-danger px-3 font-medium text-white disabled:opacity-50"
                >
                  {busy === "delete" ? "Deleting…" : "Delete"}
                </button>
                <button type="button" onClick={() => setConfirmDelete(false)} className="h-9 rounded-lg px-3 font-medium text-navy ring-1 ring-line">
                  Keep
                </button>
              </span>
            ) : (
              <button type="button" onClick={() => setConfirmDelete(true)} className="text-left text-[14px] text-muted hover:text-danger">
                Delete story
              </button>
            )}
          </div>
        </div>
      </div>

      <Link href="/history" className="mt-6 inline-block text-sm font-medium text-primary-600 hover:underline">
        See all your stories →
      </Link>
    </div>
  );
}

function TextBox({ label, value, onChange, rows }: { label: string; value: string; onChange: (v: string) => void; rows: number }) {
  return (
    <label className="mb-4 block">
      <span className="mb-1.5 block text-[13px] font-semibold text-navy">{label}</span>
      <textarea
        value={value}
        rows={rows}
        onChange={(e) => onChange(e.target.value)}
        className="w-full resize-y rounded-xl border border-line px-4 py-3 text-[15px] leading-relaxed text-navy outline-none focus:border-primary-400"
      />
    </label>
  );
}
