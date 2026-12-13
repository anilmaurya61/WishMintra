"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { validateInvitation, validateStep } from "@/lib/wedding/validate";
import { encodeInvitation, HARD_LIMIT, SOFT_LIMIT } from "@/lib/wedding/serialize";
import { emptyInvitation, defaultMessage } from "@/lib/wedding/defaults";
import { WEDDING_TEMPLATES, getTemplate } from "@/lib/wedding/templates";
import { EVENT_LABELS, formatDate, formatTime } from "@/lib/wedding/format";
import { EVENT_KINDS, KEEPSAKE_FORMATS, type EventKind, type KeepsakeFormat, type WeddingEvent, type WeddingInvitation, type WeddingLanguage } from "@/lib/wedding/types";
import { buildIcs, icsFilename } from "@/lib/wedding/ics";
import { whatsappUrl } from "@/lib/wedding/share";
import { mapsDirectionsUrl } from "@/lib/wedding/maps";
import { WeddingInvitationPreview } from "./WeddingInvitationPreview";
import { KEEPSAKE_INFO, KeepsakeThumb } from "./CardKeepsake";

const STEP_TITLES = [
  "Couple information",
  "Wedding details",
  "Venue",
  "Personalization",
  "Design selection",
  "Card format",
  "Preview and generate",
];

const STEP_SHORT = ["Couple", "Details", "Venue", "Message", "Design", "Format", "Preview"];

const STEP_SUBS = [
  "Names of the bride and groom. Parents are optional.",
  "The main wedding, plus Haldi, Mehendi, Sangeet or Reception if you like.",
  "Where the celebration happens.",
  "Your message, in Hindi or English.",
  "Choose one of six wedding designs.",
  "How the printed card opens in your guest's hand.",
  "Check the invitation, then share the link.",
];

type FieldKey = "bride" | "groom" | "brideParents" | "groomParents" | "date" | "time" | "venueName" | "venueAddress" | "city" | "mapsUrl" | "message" | "familyMessage";

export function WeddingInvitationForm() {
  const [step, setStep] = useState(1);
  const [draft, setDraft] = useState<WeddingInvitation>(emptyInvitation);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [origin, setOrigin] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setOrigin(window.location.origin);
  }, []);

  const slug = useMemo(() => encodeInvitation(draft), [draft]);
  const tooLong = slug.length > HARD_LIMIT;
  const longWarn = !tooLong && slug.length > SOFT_LIMIT;
  const url = origin ? `${origin}/invite/wedding/${slug}` : "";

  function update<K extends FieldKey>(key: K, value: string) {
    setDraft((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: "" }));
  }

  function updateVenue(key: "name" | "address" | "city" | "mapsUrl", value: string) {
    setDraft((prev) => ({ ...prev, venue: { ...prev.venue, [key]: value } }));
    setErrors((prev) => ({ ...prev, [key === "mapsUrl" ? "mapsUrl" : key === "name" ? "venueName" : key === "address" ? "venueAddress" : "city"]: "" }));
  }

  function setLanguage(language: WeddingLanguage) {
    setDraft((prev) => ({
      ...prev,
      language,
      message: !prev.message || prev.message === defaultMessage(prev.language) ? defaultMessage(language) : prev.message,
    }));
  }

  function addEvent(kind: EventKind) {
    if (draft.events.length >= 4) return;
    if (draft.events.some((event) => event.kind === kind)) return;
    const event: WeddingEvent = { kind, date: draft.date || "", time: "10:00" };
    setDraft((prev) => ({ ...prev, events: [...prev.events, event] }));
    setErrors((prev) => ({ ...prev, events: "" }));
  }

  function updateEvent(index: number, patch: Partial<WeddingEvent>) {
    setDraft((prev) => ({
      ...prev,
      events: prev.events.map((event, i) => (i === index ? { ...event, ...patch } : event)),
    }));
    setErrors((prev) => ({ ...prev, events: "" }));
  }

  function removeEvent(index: number) {
    setDraft((prev) => ({ ...prev, events: prev.events.filter((_, i) => i !== index) }));
  }

  function next() {
    const found = validateStep(step, draft);
    if (Object.keys(found).length > 0) {
      setErrors(found);
      return;
    }
    setErrors({});
    setStep((prev) => Math.min(7, prev + 1));
  }

  function back() {
    setErrors({});
    setStep((prev) => Math.max(1, prev - 1));
  }

  function goTo(target: number) {
    if (target < step) {
      setErrors({});
      setStep(target);
      return;
    }
    for (let i = step; i < target; i += 1) {
      const found = validateStep(i, draft);
      if (Object.keys(found).length > 0) {
        setErrors(found);
        setStep(i);
        return;
      }
    }
    setErrors({});
    setStep(target);
  }

  async function copyLink() {
    if (!url) return;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  }

  function downloadCalendar() {
    const blob = new Blob([buildIcs(draft)], { type: "text/calendar;charset=utf-8" });
    const href = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = href;
    link.download = icsFilename(draft);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(href);
  }

  function reset() {
    setDraft(emptyInvitation());
    setStep(1);
    setErrors({});
    setCopied(false);
  }

  const live = validateInvitation(draft);
  const meterLevel = tooLong ? "full" : longWarn ? "warn" : "ok";

  return (
    <div className="form-shell">
      <div className="form-card">
        <div className="steps" role="tablist" aria-label="Wedding invitation steps">
          {STEP_TITLES.map((title, index) => {
            const number = index + 1;
            const state = number === step ? "current" : number < step ? "done" : "todo";
            return (
              <button
                key={title}
                type="button"
                className="step-pill"
                data-state={state}
                onClick={() => goTo(number)}
                aria-current={state === "current" ? "step" : undefined}
              >
                <span className="step-pill__num">{number < step ? "✓" : number}</span>
                {STEP_SHORT[index]}
              </button>
            );
          })}
        </div>

        <h1 className="form-title">
          {step}. {STEP_TITLES[step - 1]}
        </h1>
        <p className="form-sub">{STEP_SUBS[step - 1]}</p>

        {step === 1 ? (
          <div>
            <div className="field__row field__row--2">
              <label className="field">
                <span className="field__label">Bride&apos;s name</span>
                <input
                  className="field__input"
                  value={draft.bride}
                  onChange={(event) => update("bride", event.target.value)}
                  aria-invalid={Boolean(errors.bride)}
                  placeholder="Aarohi"
                  maxLength={60}
                />
                {errors.bride ? <p className="field__error">{errors.bride}</p> : null}
              </label>
              <label className="field">
                <span className="field__label">Groom&apos;s name</span>
                <input
                  className="field__input"
                  value={draft.groom}
                  onChange={(event) => update("groom", event.target.value)}
                  aria-invalid={Boolean(errors.groom)}
                  placeholder="Rohan"
                  maxLength={60}
                />
                {errors.groom ? <p className="field__error">{errors.groom}</p> : null}
              </label>
            </div>
            <label className="field">
              <span className="field__label">
                Bride&apos;s parents <span className="field__optional">Optional</span>
              </span>
              <input
                className="field__input"
                value={draft.brideParents ?? ""}
                onChange={(event) => update("brideParents", event.target.value)}
                placeholder="Mr. Anil & Mrs. Sunita Sharma"
                maxLength={80}
              />
            </label>
            <label className="field">
              <span className="field__label">
                Groom&apos;s parents <span className="field__optional">Optional</span>
              </span>
              <input
                className="field__input"
                value={draft.groomParents ?? ""}
                onChange={(event) => update("groomParents", event.target.value)}
                placeholder="Mr. Vikram & Mrs. Kavita Mehta"
                maxLength={80}
              />
            </label>
          </div>
        ) : null}

        {step === 2 ? (
          <div>
            <div className="field__row field__row--2">
              <label className="field">
                <span className="field__label">Wedding date</span>
                <input
                  type="date"
                  className="field__input"
                  value={draft.date}
                  onChange={(event) => update("date", event.target.value)}
                  aria-invalid={Boolean(errors.date)}
                />
                {errors.date ? <p className="field__error">{errors.date}</p> : null}
              </label>
              <label className="field">
                <span className="field__label">Wedding time</span>
                <input
                  type="time"
                  className="field__input"
                  value={draft.time}
                  onChange={(event) => update("time", event.target.value)}
                  aria-invalid={Boolean(errors.time)}
                />
                {errors.time ? <p className="field__error">{errors.time}</p> : null}
              </label>
            </div>

            <div className="field">
              <span className="field__label">
                Additional events <span className="field__optional">Optional · up to 4</span>
              </span>
              <div className="chip-add">
                {EVENT_KINDS.map((kind) => (
                  <button
                    key={kind}
                    type="button"
                    onClick={() => addEvent(kind)}
                    disabled={draft.events.some((event) => event.kind === kind) || draft.events.length >= 4}
                  >
                    + {EVENT_LABELS[kind].en}
                  </button>
                ))}
              </div>
              <div className="event-list">
                {draft.events.map((event, index) => (
                  <div className="event-row" key={`${event.kind}-${index}`}>
                    <label className="field" style={{ margin: 0 }}>
                      <span className="field__label">{EVENT_LABELS[event.kind].en}</span>
                      <input
                        type="date"
                        className="field__input"
                        value={event.date}
                        onChange={(changeEvent) => updateEvent(index, { date: changeEvent.target.value })}
                      />
                    </label>
                    <label className="field" style={{ margin: 0 }}>
                      <span className="field__label">Time</span>
                      <input
                        type="time"
                        className="field__input"
                        value={event.time}
                        onChange={(changeEvent) => updateEvent(index, { time: changeEvent.target.value })}
                      />
                    </label>
                    <span />
                    <button type="button" className="btn btn--ghost btn--sm" onClick={() => removeEvent(index)}>
                      Remove
                    </button>
                  </div>
                ))}
              </div>
              {errors.events ? <p className="field__error">{errors.events}</p> : null}
            </div>
          </div>
        ) : null}

        {step === 3 ? (
          <div>
            <label className="field">
              <span className="field__label">Venue name</span>
              <input
                className="field__input"
                value={draft.venue.name}
                onChange={(event) => updateVenue("name", event.target.value)}
                aria-invalid={Boolean(errors.venueName)}
                placeholder="The Leela Palace"
                maxLength={90}
              />
              {errors.venueName ? <p className="field__error">{errors.venueName}</p> : null}
            </label>
            <label className="field">
              <span className="field__label">Full address</span>
              <textarea
                value={draft.venue.address}
                onChange={(event) => updateVenue("address", event.target.value)}
                aria-invalid={Boolean(errors.venueAddress)}
                placeholder="Diplomatic Enclave, Chanakyapuri"
                maxLength={180}
                style={{ minHeight: 78 }}
              />
              {errors.venueAddress ? <p className="field__error">{errors.venueAddress}</p> : null}
            </label>
            <label className="field">
              <span className="field__label">City</span>
              <input
                className="field__input"
                value={draft.venue.city}
                onChange={(event) => updateVenue("city", event.target.value)}
                aria-invalid={Boolean(errors.city)}
                placeholder="New Delhi"
                maxLength={60}
              />
              {errors.city ? <p className="field__error">{errors.city}</p> : null}
            </label>
            <label className="field">
              <span className="field__label">
                Google Maps link <span className="field__optional">Optional</span>
              </span>
              <input
                className="field__input"
                value={draft.venue.mapsUrl ?? ""}
                onChange={(event) => updateVenue("mapsUrl", event.target.value)}
                aria-invalid={Boolean(errors.mapsUrl)}
                placeholder="https://maps.app.goo.gl/..."
                inputMode="url"
              />
              <p className="field__hint">
                {errors.mapsUrl ?? "Leave empty and we will build a directions link from the venue and city."}
              </p>
            </label>
          </div>
        ) : null}

        {step === 4 ? (
          <div>
            <div className="field">
              <span className="field__label">Invitation language</span>
              <div className="lang-toggle" role="group" aria-label="Invitation language">
                <button type="button" data-active={draft.language === "en"} onClick={() => setLanguage("en")}>
                  English
                </button>
                <button type="button" data-active={draft.language === "hi"} onClick={() => setLanguage("hi")}>
                  हिंदी
                </button>
              </div>
            </div>
            <label className="field">
              <span className="field__label">
                Invitation message
                <span className="field__counter">
                  {draft.message.length}/240
                </span>
              </span>
              <textarea
                value={draft.message}
                onChange={(event) => update("message", event.target.value)}
                maxLength={240}
                lang={draft.language === "hi" ? "hi" : "en"}
              />
              <p className="field__hint">This line appears below the venue.</p>
            </label>
            <label className="field">
              <span className="field__label">
                Family message <span className="field__optional">Optional</span>
                <span className="field__counter">{(draft.familyMessage ?? "").length}/200</span>
              </span>
              <textarea
                value={draft.familyMessage ?? ""}
                onChange={(event) => update("familyMessage", event.target.value)}
                maxLength={200}
                placeholder="Your blessings mean more to us than any gift."
                style={{ minHeight: 78 }}
              />
            </label>
          </div>
        ) : null}

        {step === 5 ? (
          <div className="template-grid">
            {WEDDING_TEMPLATES.map((template) => (
              <button
                key={template.id}
                type="button"
                className="template-pick"
                data-active={draft.template === template.id}
                onClick={() => setDraft((prev) => ({ ...prev, template: template.id }))}
                aria-pressed={draft.template === template.id}
              >
                <WeddingInvitationPreview invitation={{ ...draft, template: template.id }} variant="thumb" />
                <span className="template-pick__name">{template.name}</span>
                <span className="template-pick__hi">{template.nameHi}</span>
              </button>
            ))}
          </div>
        ) : null}

        {step === 6 ? (
          <div>
            <div className="format-grid" role="radiogroup" aria-label="Card format">
              {KEEPSAKE_FORMATS.map((format) => (
                <button
                  key={format}
                  type="button"
                  role="radio"
                  className="format-pick"
                  data-active={draft.format === format}
                  aria-checked={draft.format === format}
                  onClick={() => setDraft((prev) => ({ ...prev, format: format as KeepsakeFormat }))}
                >
                  <KeepsakeThumb format={format} />
                  <span className="format-pick__name">{KEEPSAKE_INFO[format].name}</span>
                  <span className="format-pick__hi">{KEEPSAKE_INFO[format].hi}</span>
                  <span className="format-pick__blurb">{KEEPSAKE_INFO[format].blurb}</span>
                </button>
              ))}
            </div>
            <div className="format-note">
              <strong>Nothing extra to do.</strong> The format is stored in the same invitation link. Old links open as a
              gate-fold card.
            </div>
          </div>
        ) : null}

        {step === 7 ? (
          <div>
            {!live.ok ? (
              <div className="notice notice--error" style={{ marginBottom: "0.9rem" }}>
                Some details are still missing. Use the step buttons above to fix them.
              </div>
            ) : null}

            <div className="link-box">
              <strong style={{ fontSize: "0.9rem" }}>Your invitation link</strong>
              <code>{tooLong ? "Link is too long. Shorten the message or remove an event." : url || "Preparing link…"}</code>
              <div className="meter" data-level={meterLevel} aria-hidden>
                <span style={{ width: `${Math.min(100, (slug.length / HARD_LIMIT) * 100)}%` }} />
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.72rem", color: "#8a7f92" }}>
                <span>{slug.length} / {HARD_LIMIT} characters in the link</span>
                <span>
                  {tooLong ? "Too long" : longWarn ? "Getting long" : "Good"}
                </span>
              </div>
              {tooLong ? <p className="field__error">A link over {HARD_LIMIT} characters may break in chat apps.</p> : null}
            </div>

            <div className="action-grid" style={{ marginTop: "0.8rem" }}>
              <button type="button" className="btn btn--primary btn--sm" onClick={copyLink} disabled={!live.ok || tooLong}>
                {copied ? "✓ Link copied" : "Copy link"}
              </button>
              <a
                className="btn btn--ghost btn--sm"
                href={live.ok && url && !tooLong ? whatsappUrl(draft, url) : undefined}
                target="_blank"
                rel="noopener noreferrer"
                aria-disabled={!live.ok || tooLong}
                style={!live.ok || tooLong ? { pointerEvents: "none", opacity: 0.5 } : undefined}
              >
                WhatsApp
              </a>
              <button type="button" className="btn btn--ghost btn--sm" onClick={downloadCalendar} disabled={!live.ok}>
                Save .ics
              </button>
              <a
                className="btn btn--ghost btn--sm"
                href={live.ok ? mapsDirectionsUrl(draft) : undefined}
                target="_blank"
                rel="noopener noreferrer"
                style={!live.ok ? { pointerEvents: "none", opacity: 0.5 } : undefined}
              >
                Maps
              </a>
            </div>

            <div className="action-grid" style={{ marginTop: "0.6rem" }}>
              <Link
                href={`/invite/wedding/${slug}`}
                className="btn btn--gold btn--sm"
                aria-disabled={!live.ok || tooLong}
                style={!live.ok || tooLong ? { pointerEvents: "none", opacity: 0.5 } : undefined}
              >
                Open full invitation
              </Link>
              <button type="button" className="btn btn--ghost btn--sm" onClick={reset}>
                Create another
              </button>
            </div>

            <p className="field__hint" style={{ marginTop: "0.8rem" }}>
              The invitation lives in the link itself. No account is needed. Anyone with the link can open it, so share it
              only with your guests.
            </p>
            <p className="field__hint">
              Chosen design: <strong>{getTemplate(draft.template).name}</strong> · Card format:{" "}
              <strong>{KEEPSAKE_INFO[draft.format ?? "gate-fold"].name}</strong> · Date:{" "}
              {draft.date ? `${formatDate(draft.date, draft.language)} at ${formatTime(draft.time, draft.language)}` : "not set"}
            </p>
          </div>
        ) : null}

        <div className="form-nav">
          <button type="button" className="btn btn--ghost" onClick={back} disabled={step === 1}>
            Back
          </button>
          {step < 7 ? (
            <button type="button" className="btn btn--primary" onClick={next}>
              Continue
            </button>
          ) : (
            <Link href={`/invite/wedding/${slug}`} className="btn btn--primary" aria-disabled={!live.ok || tooLong}>
              Preview invitation
            </Link>
          )}
        </div>
      </div>

      <aside className="preview-sticky">
        <div className="preview-label">
          <span>Live preview</span>
          <span>{getTemplate(draft.template).name}</span>
        </div>
        <WeddingInvitationPreview invitation={draft} />
        <p className="field__hint" style={{ textAlign: "center" }}>
          Updates as you type.
        </p>
      </aside>
    </div>
  );
}
