"use client";

import { useId, useState, type KeyboardEvent } from "react";
import type { Offering } from "@/lib/api/profile";
import type { Question } from "@/lib/onboarding/questions";

export type AnswerValue = string | string[] | Offering[] | null;

/** Whether a value counts as answered for this question. */
export function isAnswered(q: Question, value: AnswerValue): boolean {
  if (q.kind === "multi") return (value as string[]).length >= (q.min ?? 1);
  if (q.kind === "list") return (value as Offering[]).length > 0;
  return typeof value === "string" && value.trim().length > 0;
}

/** Human-readable answer for chat bubbles and the review screen. */
export function formatAnswer(q: Question, value: AnswerValue): string {
  if (q.kind === "multi") return (value as string[]).join(", ");
  if (q.kind === "list") return (value as Offering[]).map((o) => o.name).join(", ");
  if (q.kind === "single") {
    return q.options.find((o) => o.value === value)?.label ?? String(value ?? "");
  }
  return String(value ?? "");
}

const chip =
  "inline-flex min-h-11 items-center rounded-xl border px-4 text-[15px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-500";
const chipOff = "border-line bg-white text-navy hover:border-primary-400 hover:bg-primary-50";
const chipOn = "border-primary-500 bg-primary-500 text-white";

const field =
  "w-full rounded-xl border border-line bg-white px-4 text-base text-navy placeholder:text-muted focus:border-primary-400 focus:ring-4 focus:ring-primary-100 focus:outline-none";

export function AnswerInput({
  question: q,
  value,
  onChange,
  onSubmit,
  submitLabel = "Continue",
  autoFocus = true,
}: {
  question: Question;
  value: AnswerValue;
  onChange: (v: AnswerValue) => void;
  onSubmit: () => void;
  submitLabel?: string;
  autoFocus?: boolean;
}) {
  const id = useId();
  const [otherOpen, setOtherOpen] = useState(
    q.kind === "single" && !!q.allowOther && typeof value === "string" && value !== "" && !q.options.some((o) => o.value === value),
  );
  const [listDraft, setListDraft] = useState("");
  const answered = isAnswered(q, value);

  const submitOnEnter = (e: KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey && answered) {
      e.preventDefault();
      onSubmit();
    }
  };

  const SubmitButton = (
    <button
      type="button"
      onClick={onSubmit}
      disabled={!answered}
      className="h-12 shrink-0 rounded-xl bg-primary-500 px-5 text-base font-medium text-white transition-colors hover:bg-primary-600 disabled:cursor-not-allowed disabled:bg-line disabled:text-muted"
    >
      {submitLabel}
    </button>
  );

  if (q.kind === "text") {
    return (
      <div className="flex gap-2">
        <label htmlFor={id} className="sr-only">{q.label}</label>
        <input
          id={id}
          autoFocus={autoFocus}
          value={(value as string) ?? ""}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={submitOnEnter}
          placeholder={q.placeholder}
          maxLength={80}
          className={`${field} h-12`}
        />
        {SubmitButton}
      </div>
    );
  }

  if (q.kind === "textarea") {
    const text = (value as string) ?? "";
    return (
      <div className="flex flex-col gap-2">
        <label htmlFor={id} className="sr-only">{q.label}</label>
        <textarea
          id={id}
          autoFocus={autoFocus}
          value={text}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={submitOnEnter}
          placeholder={q.placeholder}
          rows={3}
          maxLength={600}
          className={`${field} resize-none py-3 leading-relaxed`}
        />
        <div className="flex items-center justify-between gap-3">
          <span className="text-xs text-muted">
            <span className="hidden sm:inline">Enter to send · Shift+Enter for a new line · </span>
            {text.length}/600
          </span>
          {SubmitButton}
        </div>
      </div>
    );
  }

  if (q.kind === "single") {
    const pick = (v: string) => {
      setOtherOpen(false);
      onChange(v);
    };
    return (
      <div className="flex flex-col gap-3">
        <div role="radiogroup" aria-label={q.label} className="flex flex-wrap gap-2">
          {q.options.map((o) => (
            <button
              key={o.value}
              type="button"
              role="radio"
              aria-checked={value === o.value}
              onClick={() => pick(o.value)}
              className={`${chip} ${value === o.value ? chipOn : chipOff}`}
            >
              {o.label}
            </button>
          ))}
          {q.allowOther && (
            <button
              type="button"
              role="radio"
              aria-checked={otherOpen}
              onClick={() => {
                setOtherOpen(true);
                onChange("");
              }}
              className={`${chip} ${otherOpen ? chipOn : chipOff}`}
            >
              Something else
            </button>
          )}
        </div>
        {otherOpen && (
          <input
            autoFocus
            value={(value as string) ?? ""}
            onChange={(e) => onChange(e.target.value)}
            onKeyDown={submitOnEnter}
            placeholder="Type your category"
            maxLength={60}
            aria-label="Your category"
            className={`${field} h-12`}
          />
        )}
        <div className="flex justify-end">{SubmitButton}</div>
      </div>
    );
  }

  if (q.kind === "multi") {
    const selected = (value as string[]) ?? [];
    const atMax = q.max !== undefined && selected.length >= q.max;
    const toggle = (o: string) =>
      onChange(selected.includes(o) ? selected.filter((s) => s !== o) : atMax ? selected : [...selected, o]);
    return (
      <div className="flex flex-col gap-3">
        <div role="group" aria-label={q.label} className="flex flex-wrap gap-2">
          {q.options.map((o) => {
            const on = selected.includes(o);
            return (
              <button
                key={o}
                type="button"
                aria-pressed={on}
                disabled={!on && atMax}
                onClick={() => toggle(o)}
                className={`${chip} ${on ? chipOn : chipOff} disabled:cursor-not-allowed disabled:opacity-40`}
              >
                {on && <span aria-hidden="true" className="mr-1.5">✓</span>}
                {o}
              </button>
            );
          })}
        </div>
        <div className="flex items-center justify-between gap-3">
          <span className="text-xs text-muted">
            {q.max ? `${selected.length} of ${q.max} selected` : `${selected.length} selected`}
          </span>
          {SubmitButton}
        </div>
      </div>
    );
  }

  // list
  const items = (value as Offering[]) ?? [];
  const add = () => {
    const name = listDraft.trim();
    if (!name || items.some((i) => i.name.toLowerCase() === name.toLowerCase())) return;
    onChange([...items, { id: crypto.randomUUID(), name, description: "" }]);
    setListDraft("");
  };
  return (
    <div className="flex flex-col gap-3">
      {items.length > 0 && (
        <ul className="flex flex-wrap gap-2" aria-label="Added items">
          {items.map((it) => (
            <li key={it.id} className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-primary-200 bg-primary-50 pr-1.5 pl-3.5 text-[15px] text-navy">
              {it.name}
              <button
                type="button"
                onClick={() => onChange(items.filter((i) => i.id !== it.id))}
                aria-label={`Remove ${it.name}`}
                className="grid size-7 place-items-center rounded-lg text-body hover:bg-primary-100"
              >
                ×
              </button>
            </li>
          ))}
        </ul>
      )}
      <div className="flex gap-2">
        <label htmlFor={id} className="sr-only">Add a product or service</label>
        <input
          id={id}
          autoFocus={autoFocus}
          value={listDraft}
          onChange={(e) => setListDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              add();
            }
          }}
          placeholder={q.placeholder}
          maxLength={80}
          className={`${field} h-12`}
        />
        <button
          type="button"
          onClick={add}
          disabled={!listDraft.trim()}
          className="h-12 shrink-0 rounded-xl border border-line bg-white px-4 text-base font-medium hover:bg-surface disabled:cursor-not-allowed disabled:text-muted"
        >
          Add
        </button>
      </div>
      <div className="flex items-center justify-between gap-3">
        <span className="text-xs text-muted">
          {items.length === 0 ? "Add at least one" : `${items.length} added`}
        </span>
        {SubmitButton}
      </div>
    </div>
  );
}
