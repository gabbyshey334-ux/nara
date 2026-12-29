"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useSession } from "@/components/app/AppShell";
import { PLATFORMS, SUPPORTED_PLATFORMS, SocialIcon, type PlatformId } from "@/components/icons/social";
import { ApiError } from "@/lib/api/client";
import { PHOTO_MAX_BYTES, PHOTO_TYPES, listProductPhotos, uploadProductPhoto, type ProductPhoto } from "@/lib/api/assets";
import { createStory, editStory, type ContentItem } from "@/lib/api/content";
import { getEntitlement, type Entitlement } from "@/lib/api/entitlement";

const FORMAT: Record<string, string> = { instagram: "Post", facebook: "Post", whatsapp: "Status" };

type Phase = { name: "form" } | { name: "working"; step: "upload" | "write" } | { name: "result"; item: ContentItem; photo: ProductPhoto };

function errorText(e: unknown) {
  if (e instanceof ApiError) {
    if (e.status === 402 || /credit|unit|entitlement|pack/i.test(e.message)) return "You've used all your credits. Choose a plan to keep creating.";
    return e.message;
  }
  return typeof navigator !== "undefined" && !navigator.onLine ? "You're offline. Reconnect and try again." : "Something went wrong. Please try again.";
}

function Label({ children }: { children: React.ReactNode }) {
  return <p className="font-mono text-[11px] tracking-wide text-muted uppercase">{children}</p>;
}

function Chip({ on, onClick, children }: { on: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      className={`inline-flex min-h-10 items-center gap-1.5 rounded-full px-4 text-[14px] font-medium transition-[background-color,color,transform] duration-200 active:scale-[0.97] motion-reduce:transform-none ${on ? "bg-primary-500 text-white" : "bg-surface text-body ring-1 ring-line hover:text-navy"}`}
    >
      {children}
    </button>
  );
}

export function Showcase() {
  const { profile } = useSession();
  const [ent, setEnt] = useState<Entitlement | null>(null);
  const [library, setLibrary] = useState<ProductPhoto[]>([]);
  const [file, setFile] = useState<{ file: File; url: string } | null>(null);
  const [picked, setPicked] = useState<ProductPhoto | null>(null);
  const [offeringId, setOfferingId] = useState(profile.offerings[0]?.id ?? "");
  const [platform, setPlatform] = useState<PlatformId>("instagram");
  const [notes, setNotes] = useState("");
  const [phase, setPhase] = useState<Phase>({ name: "form" });
  const [error, setError] = useState<string | null>(null);
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    getEntitlement().then(setEnt).catch(() => {});
    listProductPhotos().then(setLibrary).catch(() => {});
  }, []);

  const credits = ent?.status === "active" ? (ent.units.remaining ?? 0) : 0;
  const canCreate = ent === null || (ent.status === "active" && credits > 0);
  const product = profile.offerings.find((o) => o.id === offeringId);
  const previewUrl = file?.url ?? picked?.url ?? null;

  function choose(f: File | undefined) {
    if (!f) return;
    setError(null);
    if (!PHOTO_TYPES.includes(f.type)) return setError("Please choose a JPG, PNG or WebP photo.");
    if (f.size > PHOTO_MAX_BYTES) return setError("That photo is larger than 8 MB. Please choose a smaller one.");
    if (file) URL.revokeObjectURL(file.url);
    setPicked(null);
    setFile({ file: f, url: URL.createObjectURL(f) });
  }

  async function generate() {
    if (!product || (!file && !picked)) return;
    setError(null);
    let photo = picked;
    try {
      if (file) {
        setPhase({ name: "working", step: "upload" });
        const saved = await uploadProductPhoto(file.file);
        // Keep showing the local copy: it is the same file and is already loaded.
        photo = { ...saved, url: file.url };
        setLibrary((l) => [saved, ...l]);
      }
      setPhase({ name: "working", step: "write" });
      const item = await createStory({
        offeringId,
        productName: product.name,
        platform,
        format: FORMAT[platform] ?? "Post",
        goal: "Showcase this product",
        notes: `Written to go with a photo of ${product.name}.${notes.trim() ? ` ${notes.trim()}` : ""}`,
      });
      setPhase({ name: "result", item, photo: photo! });
      getEntitlement().then(setEnt).catch(() => {});
    } catch (e) {
      setError(errorText(e));
      setPhase({ name: "form" });
    }
  }

  if (phase.name === "working") {
    return (
      <div className="mx-auto grid max-w-[560px] place-items-center py-20 text-center" role="status" aria-live="polite">
        <span aria-hidden="true" className="size-12 animate-spin rounded-full border-[3px] border-primary-100 border-t-primary-500 motion-reduce:animate-none" />
        <p className="mt-6 text-[20px] font-medium text-navy">{phase.step === "upload" ? "Saving your photo…" : "Nara is writing around your product…"}</p>
        <p className="mt-2 text-[15px] text-body">Usually under 30 seconds. Keep this tab open.</p>
      </div>
    );
  }

  if (phase.name === "result") {
    return (
      <Result
        key={phase.item.id}
        item={phase.item}
        photo={phase.photo}
        onAnother={() => {
          setFile(null);
          setPicked(null);
          setNotes("");
          setPhase({ name: "form" });
        }}
      />
    );
  }

  return (
    <div className="mx-auto max-w-[760px]">
      <h1 className="text-[30px] leading-tight font-bold tracking-[-1px] text-navy sm:text-[40px]">Nara Showcase</h1>
      <p className="mt-3 max-w-[580px] text-base leading-relaxed text-body">
        Upload a photo of something you sell and Nara writes the story and caption to go with it. Your photo is never
        changed: same product, packaging, logo and labels.
      </p>

      {error && (
        <p role="alert" className="mt-5 rounded-xl bg-danger-50 px-4 py-3 text-[14px] text-danger">
          {error}
        </p>
      )}

      {profile.offerings.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-dashed border-line p-8 text-center">
          <p className="font-medium text-navy">Add a product or service first</p>
          <p className="mx-auto mt-1 max-w-[360px] text-sm text-body">Nara needs to know what is in the photo. Add what you sell to your Brand Memory.</p>
          <Link href="/brand-memory" className="mt-5 inline-flex h-11 items-center rounded-xl bg-primary-500 px-5 text-sm font-medium text-white hover:bg-primary-600">
            Open Brand Memory
          </Link>
        </div>
      ) : (
        <div className="mt-8 flex flex-col gap-4">
          <section className="rounded-2xl border border-line bg-card p-5 sm:p-6">
            <Label>1 · Your product photo</Label>
            <input ref={input} type="file" accept={PHOTO_TYPES.join(",")} className="sr-only" aria-label="Product photo" onChange={(e) => choose(e.target.files?.[0])} />
            {previewUrl ? (
              <div className="mt-3 flex flex-col gap-4 sm:flex-row sm:items-center">
                {/* eslint-disable-next-line @next/next/no-img-element -- the user's own upload, shown as it is */}
                <img src={previewUrl} alt="Your product photo" className="aspect-square w-full rounded-xl object-cover ring-1 ring-line sm:w-44" />
                <div>
                  <p className="text-[15px] font-medium text-navy">{file?.file.name ?? picked?.name}</p>
                  <button type="button" onClick={() => input.current?.click()} className="mt-3 h-10 rounded-lg px-4 text-sm font-medium text-primary-600 ring-1 ring-line hover:bg-surface">
                    Choose a different photo
                  </button>
                </div>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => input.current?.click()}
                className="mt-3 grid w-full place-items-center rounded-xl border border-dashed border-line bg-surface px-4 py-10 text-center transition-colors hover:border-primary-400"
              >
                <svg width="28" height="28" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="text-primary-500">
                  <path d="M12 16V5M7 10l5-5 5 5M5 19h14" />
                </svg>
                <span className="mt-3 text-[15px] font-medium text-navy">Upload a photo</span>
                <span className="mt-1 text-[13px] text-muted">JPG, PNG or WebP, up to 8 MB</span>
              </button>
            )}
            {library.length > 0 && (
              <div className="mt-5">
                <p className="text-[13px] text-muted">Or use one you uploaded before</p>
                <ul className="mt-2 flex gap-2 overflow-x-auto pb-1">
                  {library.slice(0, 12).map((p) => (
                    <li key={p.id} className="shrink-0">
                      <button
                        type="button"
                        aria-pressed={picked?.id === p.id}
                        aria-label={`Use ${p.name}`}
                        onClick={() => {
                          setFile(null);
                          setPicked(p);
                        }}
                        className={`block size-16 overflow-hidden rounded-lg ring-2 transition-shadow ${picked?.id === p.id ? "ring-primary-500" : "ring-transparent hover:ring-line"}`}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element -- served by the backend behind the session */}
                        <img src={p.url} alt="" loading="lazy" className="size-full object-cover" />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </section>

          <section className="rounded-2xl border border-line bg-card p-5 sm:p-6">
            <Label>2 · What is in the photo?</Label>
            <div className="mt-3 flex flex-wrap gap-2">
              {profile.offerings.map((o) => (
                <Chip key={o.id} on={offeringId === o.id} onClick={() => setOfferingId(o.id)}>
                  {o.name}
                </Chip>
              ))}
            </div>
            <p className="mt-3 text-[13px] text-muted">
              Nara writes from this product and your Brand Memory. It does not read the photo itself yet, so pick the product that matches.
            </p>
          </section>

          <section className="rounded-2xl border border-line bg-card p-5 sm:p-6">
            <Label>3 · Where will you post it?</Label>
            <div className="mt-3 flex flex-wrap gap-2">
              {SUPPORTED_PLATFORMS.map((p) => (
                <Chip key={p} on={platform === p} onClick={() => setPlatform(p)}>
                  <SocialIcon platform={p} size={15} variant="mono" /> {PLATFORMS[p].name}
                </Chip>
              ))}
            </div>
            <label className="mt-5 block">
              <Label>Anything Nara should mention? (optional)</Label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={2}
                maxLength={300}
                placeholder="e.g. new colours this week, free delivery in Ibadan"
                className="mt-2 w-full rounded-xl border border-line bg-card px-4 py-3 text-[15px] text-navy placeholder:text-muted focus:border-primary-500 focus:outline-none"
              />
            </label>
          </section>

          {canCreate ? (
            <div>
              <button
                type="button"
                onClick={generate}
                disabled={!previewUrl || !product}
                className="h-12 w-full rounded-xl bg-primary-500 px-6 text-base font-medium text-white transition-[background-color,transform] hover:bg-primary-600 active:scale-[0.99] disabled:opacity-50 motion-reduce:transform-none sm:w-auto"
              >
                Write my showcase
              </button>
              <p className="mt-2 text-[13px] text-muted">
                {!previewUrl ? "Add a photo to continue. " : ""}Uses 1 credit{ent?.status === "active" ? ` · ${credits} left` : ""}. Uploading a photo is free.
              </p>
            </div>
          ) : (
            <div className="rounded-2xl border border-line bg-surface p-5">
              <p className="font-medium text-navy">{ent?.status === "active" ? "You've used all your credits" : "You need a plan to create"}</p>
              <p className="mt-1 text-sm text-body">Start your free trial or choose a plan, then come back to showcase your product.</p>
              <Link href="/billing" className="mt-4 inline-flex h-11 items-center rounded-xl bg-primary-500 px-5 text-sm font-medium text-white hover:bg-primary-600">
                See My Plan
              </Link>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function Field({ label, value, onChange, rows }: { label: string; value: string; onChange: (v: string) => void; rows: number }) {
  return (
    <label className="mt-4 block first:mt-0">
      <Label>{label}</Label>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={rows}
        className="mt-2 w-full rounded-xl border border-line bg-card px-4 py-3 text-[15px] leading-relaxed text-navy focus:border-primary-500 focus:outline-none"
      />
    </label>
  );
}

function Result({ item: initial, photo, onAnother }: { item: ContentItem; photo: ProductPhoto; onAnother: () => void }) {
  const [item, setItem] = useState(initial);
  const [hook, setHook] = useState(initial.hook);
  const [body, setBody] = useState(initial.body);
  const [cta, setCta] = useState(initial.cta);
  const [saving, setSaving] = useState(false);
  const [note, setNote] = useState<{ text: string; error?: boolean } | null>(null);

  const dirty = hook !== item.hook || body !== item.body || cta !== item.cta;
  const caption = [hook, body, cta].filter(Boolean).join("\n\n");

  async function save() {
    setSaving(true);
    setNote(null);
    try {
      setItem(await editStory(item.id, { hook, body, cta }));
      setNote({ text: "Changes saved. Editing is always free." });
    } catch (e) {
      setNote({ text: errorText(e), error: true });
    } finally {
      setSaving(false);
    }
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(caption);
      setNote({ text: "Caption copied." });
    } catch {
      setNote({ text: "Couldn't copy. Select the text and copy it yourself.", error: true });
    }
  }

  return (
    <div className="mx-auto max-w-[1000px] animate-[fadeIn_.35s_ease]">
      <h1 className="text-[28px] leading-tight font-bold tracking-[-1px] text-navy sm:text-[34px]">Your showcase is ready</h1>
      <p className="mt-2 text-[15px] text-body">
        {item.productName} · {PLATFORMS[item.platform].name}. Saved to your{" "}
        <Link href="/history" className="font-medium text-primary-600 hover:underline">
          Content History
        </Link>
        .
      </p>

      <div className="mt-6 grid gap-6 lg:grid-cols-[340px_1fr]">
        <div className="lg:sticky lg:top-6 lg:self-start">
          <div className="overflow-hidden rounded-2xl bg-card ring-1 ring-line">
            {/* eslint-disable-next-line @next/next/no-img-element -- the user's own photo, unchanged */}
            <img src={photo.url} alt={`Your photo of ${item.productName}`} className="aspect-square w-full object-cover" />
            <p className="line-clamp-4 px-4 py-3 text-[13px] leading-relaxed whitespace-pre-line text-body">{caption}</p>
          </div>
          <a
            href={photo.url}
            download={photo.name}
            className="mt-3 flex h-11 items-center justify-center rounded-xl text-[14px] font-medium text-navy ring-1 ring-line hover:bg-surface"
          >
            Download photo
          </a>
          <p className="mt-2 text-center text-[12px] text-muted">Your original photo, exactly as you uploaded it.</p>
        </div>

        <div className="rounded-2xl bg-card p-5 ring-1 ring-line sm:p-6">
          <Field label="Hook" value={hook} onChange={setHook} rows={2} />
          <Field label="Story" value={body} onChange={setBody} rows={9} />
          <Field label="Call to action" value={cta} onChange={setCta} rows={2} />

          {note && (
            <p role={note.error ? "alert" : "status"} className={`mt-4 rounded-xl px-4 py-3 text-[14px] ${note.error ? "bg-danger-50 text-danger" : "bg-success-50 text-success"}`}>
              {note.text}
            </p>
          )}

          <div className="mt-5 grid gap-2 sm:grid-cols-3">
            <button type="button" onClick={copy} className="h-11 rounded-xl bg-primary-500 px-4 text-[15px] font-medium text-white hover:bg-primary-600">
              Copy caption
            </button>
            <button type="button" onClick={save} disabled={!dirty || saving} className="h-11 rounded-xl px-4 text-[14px] font-medium text-navy ring-1 ring-line hover:bg-surface disabled:opacity-50">
              {saving ? "Saving…" : "Save changes"}
            </button>
            <button type="button" onClick={onAnother} className="h-11 rounded-xl px-4 text-[14px] font-medium text-navy ring-1 ring-line hover:bg-surface">
              Showcase another
            </button>
          </div>
          <p className="mt-4 text-[13px] leading-relaxed text-muted">
            Post it yourself for now: download the photo, copy the caption and share them on {PLATFORMS[item.platform].name}.
          </p>
        </div>
      </div>
    </div>
  );
}
