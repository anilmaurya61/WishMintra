"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { encodeCard, CARD_HARD_LIMIT, CARD_SOFT_LIMIT } from "@/lib/cards/serialize";
import { CARD_LIMITS, validateCard, validateCardStep } from "@/lib/cards/validate";
import { emptyCard, getOccasion, OCCASIONS } from "@/lib/cards/occasions";
import { firstTemplateFor, templatesForOccasion } from "@/lib/cards/templates";
import type { CardLanguage, CardOccasion, CardTemplateId, GreetingCard } from "@/lib/cards/types";
import { CardActions } from "./CardActions";
import { CardPreview } from "./CardPreview";

const STEP_SHORT = ["Occasion", "Message", "Design", "Share"];
const STEP_TITLES = [
  "What are you celebrating?",
  "Write the message",
  "Pick a design",
  "Your card is ready",
];
const STEP_SUBS = [
  "Choose an occasion. Each one has its own set of designs and wording.",
  "Add names and your words. Hindi and English are both supported.",
  "Choose a card design, then add a date or place if it helps.",
  "Check the card and share the link. No account is needed.",
];

type FieldKey = "to" | "from" | "heading" | "message" | "date" | "venue";

export function CardForm({ initialOccasion }: { initialOccasion: CardOccasion }) {
  const [step, setStep] = useState(1);
  const [draft, setDraft] = useState<GreetingCard>(() =>
    emptyCard(initialOccasion, firstTemplateFor(initialOccasion)),
  );
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [origin, setOrigin] = useState("");

  useEffect(() => {
    setOrigin(window.location.origin);
  }, []);

  const prepared = useMemo(() => validateCard(draft).value, [draft]);
  const slug = useMemo(() => encodeCard(prepared), [prepared]);
  const tooLong = slug.length > CARD_HARD_LIMIT;
  const longWarn = !tooLong && slug.length > CARD_SOFT_LIMIT;
  const path = `/card/${slug}`;
  const url = origin ? `${origin}${path}` : path;
  const meta = getOccasion(draft.occasion);
  const templates = templatesForOccasion(draft.occasion);

  function update<K extends FieldKey>(key: K, value: string) {
    setDraft((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: "" }));
  }

  function chooseOccasion(occasion: CardOccasion) {
    setDraft((prev) => {
      const prevMeta = getOccasion(prev.occasion);
      const nextMeta = getOccasion(occasion);
      const headingTouched = prev.heading !== prevMeta.heading[prev.language] && prev.heading !== "";
      const messageTouched = prev.message !== prevMeta.message[prev.language] && prev.message !== "";
      return {
        ...prev,
        occasion,
        template: firstTemplateFor(occasion),
        heading: headingTouched ? prev.heading : nextMeta.heading[prev.language],
        message: messageTouched ? prev.message : nextMeta.message[prev.language],
      };
    });
    setErrors({});
  }

  function chooseTemplate(template: CardTemplateId) {
    setDraft((prev) => ({ ...prev, template }));
  }

  function setLanguage(language: CardLanguage) {
    setDraft((prev) => {
      const prevMeta = getOccasion(prev.occasion);
      const headingTouched = prev.heading !== prevMeta.heading[prev.language] && prev.heading !== "";
      const messageTouched = prev.message !== prevMeta.message[prev.language] && prev.message !== "";
      return {
        ...prev,
        language,
        heading: headingTouched ? prev.heading : prevMeta.heading[language],
        message: messageTouched ? prev.message : prevMeta.message[language],
      };
    });
  }

  function next() {
    const found = validateCardStep(step, draft);
    if (Object.keys(found).length > 0) {
      setErrors(found);
      return;
    }
    setErrors({});
    setStep((prev) => Math.min(4, prev + 1));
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
      const found = validateCardStep(i, draft);
      if (Object.keys(found).length > 0) {
        setErrors(found);
        setStep(i);
        return;
      }
    }
    setErrors({});
    setStep(target);
  }

  return (
    <div className="form-shell">
      <div className="form-card">
        <div className="steps" aria-label="Progress">
          {STEP_SHORT.map((label, index) => {
            const number = index + 1;
            const state = number === step ? "current" : number < step ? "done" : "todo";
            return (
              <button
                key={label}
                type="button"
                className="step-pill"
                data-state={state}
                onClick={() => goTo(number)}
                aria-current={state === "current" ? "step" : undefined}
              >
                <span className="step-pill__num">{number < step ? "✓" : number}</span>
                {label}
              </button>
            );
          })}
        </div>

        <h2 className="form-title">{STEP_TITLES[step - 1]}</h2>
        <p className="form-sub">{STEP_SUBS[step - 1]}</p>

        {step === 1 ? (
          <div>
            <div className="occasion-grid">
              {OCCASIONS.map((occasion) => (
                <button
                  key={occasion.id}
                  type="button"
                  className="occasion-pick"
                  data-active={draft.occasion === occasion.id}
                  onClick={() => chooseOccasion(occasion.id)}
                  aria-pressed={draft.occasion === occasion.id}
                >
                  <span className="occasion-pick__icon" aria-hidden>
                    {occasion.icon}
                  </span>
                  <span className="occasion-pick__name">{occasion.name}</span>
                  <span className="occasion-pick__hi">{occasion.nameHi}</span>
                  <span className="occasion-pick__count">{occasion.templates} designs</span>
                </button>
              ))}
            </div>
            <p className="field__hint" style={{ marginTop: "0.9rem" }}>
              {meta.blurb} You can change the occasion at any time; your message stays as you wrote it.
            </p>
          </div>
        ) : null}

        {step === 2 ? (
          <div>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "0.8rem", flexWrap: "wrap", marginBottom: "1rem" }}>
              <span style={{ fontSize: "0.84rem", fontWeight: 600 }}>Card language</span>
              <div className="lang-toggle">
                <button type="button" data-active={draft.language === "en"} onClick={() => setLanguage("en")}>
                  English
                </button>
                <button type="button" data-active={draft.language === "hi"} onClick={() => setLanguage("hi")}>
                  हिंदी
                </button>
              </div>
            </div>

            <div className="field__row field__row--2">
              <label className="field">
                <span className="field__label">
                  To <span className="field__optional">optional</span>
                </span>
                <input
                  className="field__input"
                  value={draft.to}
                  maxLength={CARD_LIMITS.to}
                  placeholder={draft.language === "hi" ? "जैसे मीरा" : "e.g. Meera"}
                  onChange={(event) => update("to", event.target.value)}
                />
              </label>
              <label className="field">
                <span className="field__label">
                  From <span className="field__optional">optional</span>
                </span>
                <input
                  className="field__input"
                  value={draft.from}
                  maxLength={CARD_LIMITS.from}
                  placeholder={draft.language === "hi" ? "जैसे अनन्या" : "e.g. Ananya"}
                  onChange={(event) => update("from", event.target.value)}
                />
              </label>
            </div>

            <label className="field">
              <span className="field__label">
                Headline
                <span className="field__counter">
                  {draft.heading.length}/{CARD_LIMITS.heading}
                </span>
              </span>
              <input
                className="field__input"
                value={draft.heading}
                maxLength={CARD_LIMITS.heading}
                onChange={(event) => update("heading", event.target.value)}
              />
            </label>

            <label className="field">
              <span className="field__label">
                Message
                <span className="field__counter">
                  {draft.message.length}/{CARD_LIMITS.message}
                </span>
              </span>
              <textarea
                value={draft.message}
                maxLength={CARD_LIMITS.message}
                onChange={(event) => update("message", event.target.value)}
              />
              <span className="field__hint">
                A short, personal message works best. The whole card travels inside the link, so keep it under{" "}
                {CARD_LIMITS.message} characters.
              </span>
            </label>
          </div>
        ) : null}

        {step === 3 ? (
          <div>
            <div className="template-grid">
              {templates.map((template) => (
                <button
                  key={template.id}
                  type="button"
                  className="template-pick"
                  data-active={draft.template === template.id}
                  onClick={() => chooseTemplate(template.id)}
                  aria-pressed={draft.template === template.id}
                >
                  <CardPreview card={{ ...prepared, template: template.id }} variant="thumb" />
                  <span className="template-pick__name">{template.name}</span>
                  <span className="template-pick__hi">{template.nameHi}</span>
                </button>
              ))}
            </div>
            <p className="field__hint" style={{ marginTop: "0.7rem" }}>
              {templates.length} designs for {meta.name.toLowerCase()}. Pick one now; you can change it later.
            </p>

            <div className="field__row field__row--2" style={{ marginTop: "1.2rem" }}>
              <label className="field">
                <span className="field__label">
                  {meta.hasDetails ? "Date" : "Event date"} <span className="field__optional">optional</span>
                </span>
                <input
                  className="field__input"
                  type="date"
                  value={draft.date}
                  onChange={(event) => update("date", event.target.value)}
                  aria-invalid={Boolean(errors.date)}
                />
                {errors.date ? <span className="field__error">{errors.date}</span> : null}
              </label>
              <label className="field">
                <span className="field__label">
                  {meta.hasDetails ? "Venue" : "Place"} <span className="field__optional">optional</span>
                </span>
                <input
                  className="field__input"
                  value={draft.venue}
                  maxLength={CARD_LIMITS.venue}
                  placeholder={meta.hasDetails ? "e.g. Our home, Pune" : "Shown on the card if you add it"}
                  onChange={(event) => update("venue", event.target.value)}
                />
              </label>
            </div>
          </div>
        ) : null}

        {step === 4 ? (
          <div style={{ display: "grid", gap: "1rem" }}>
            {tooLong ? (
              <div className="notice notice--error">
                This card link is {slug.length} characters, over the {CARD_HARD_LIMIT}-character limit. Shorten the message
                or remove the date and place, then try again.
              </div>
            ) : null}
            {longWarn ? (
              <div className="notice">
                This link is getting long ({slug.length} characters). It still works, but very old browsers or chat apps may
                cut it. A shorter message travels better.
              </div>
            ) : null}

            <div className="link-box">
              <span className="preview-label">
                Shareable card link <span>{slug.length} chars</span>
              </span>
              <code>{url}</code>
              <div className="meter" data-level={tooLong ? "full" : longWarn ? "warn" : "ok"}>
                <span style={{ width: `${Math.min(100, (slug.length / CARD_SOFT_LIMIT) * 100)}%` }} />
              </div>
            </div>

            <CardActions card={prepared} url={url} />

            <p className="field__hint">
              Anyone with this link can open the card. It is not private, and the card is stored in the link rather than on a
              server.
            </p>

            <div className="action-grid">
              <Link href="/cards" className="act" style={{ borderColor: "var(--line)", background: "#fff", color: "var(--ink)" }}>
                Browse all occasions
              </Link>
              <button
                type="button"
                className="act"
                style={{ borderColor: "var(--line)", background: "#fff", color: "var(--ink)" }}
                onClick={() => {
                  setDraft(emptyCard(draft.occasion, firstTemplateFor(draft.occasion)));
                  setErrors({});
                  setStep(1);
                }}
              >
                Start a new card
              </button>
            </div>
          </div>
        ) : null}

        <div className="form-nav">
          <button type="button" className="btn btn--ghost" onClick={back} disabled={step === 1}>
            Back
          </button>
          {step < 4 ? (
            <button type="button" className="btn btn--primary" onClick={next}>
              Next
            </button>
          ) : (
            <button type="button" className="btn btn--ghost" onClick={() => window.open(url, "_blank", "noopener")}>
              Preview card page
            </button>
          )}
        </div>
      </div>

      <aside className="preview-sticky">
        <span className="preview-label">Live preview</span>
        <CardPreview card={prepared} />
        <p className="field__hint" style={{ margin: 0 }}>
          {meta.name} · {templates.find((template) => template.id === draft.template)?.name ?? "Design"}
        </p>
      </aside>
    </div>
  );
}
