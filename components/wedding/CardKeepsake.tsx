"use client";

import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import type { KeepsakeFormat, WeddingInvitation } from "@/lib/wedding/types";
import { DEFAULT_KEEPSAKE_FORMAT } from "@/lib/wedding/types";
import { getTemplate, templateFontStack } from "@/lib/wedding/templates";
import { eventLabel, formatDate, formatTime } from "@/lib/wedding/format";
import { WeddingTemplateRenderer } from "./WeddingTemplateRenderer";

export const KEEPSAKE_INFO: Record<KeepsakeFormat, { name: string; hi: string; blurb: string }> = {
  "gate-fold": {
    name: "Gate-fold card",
    hi: "द्वार कार्ड",
    blurb: "Twin cream doors with a gold seal swing open on a two-panel spread.",
  },
  scroll: {
    name: "Scroll card",
    hi: "पत्रिका",
    blurb: "A ribboned scroll unties and the paper unrolls from the top rod.",
  },
  box: {
    name: "Keepsake box",
    hi: "उपहार डिबिया",
    blurb: "An ornate box lifts its lid and slides out a standing card.",
  },
  envelope: {
    name: "Envelope & inserts",
    hi: "लिफाफा",
    blurb: "The flap opens, the main card slides out and event inserts fan open.",
  },
};

const SESSION_KEY = "wi-keepsake-opened";

function monogramFor(invitation: WeddingInvitation): string {
  return `${invitation.bride.charAt(0)}${invitation.groom.charAt(0)}`.toUpperCase();
}

/** Best-effort family name from the groom's parents, then the groom's name. */
function familyNameFor(invitation: WeddingInvitation): string {
  const source = invitation.groomParents?.trim() || invitation.groom.trim();
  const words = source.replace(/[.,]/g, " ").split(/\s+/).filter(Boolean);
  const last = words[words.length - 1] ?? "";
  if (!last || last.length < 2) return "";
  return `The ${last} Family`;
}

function isActivationKey(event: KeyboardEvent): boolean {
  return event.key === "Enter" || event.key === " " || event.key === "Spacebar";
}

function GateClosed({ initials, monogram }: { initials: [string, string]; monogram: string }) {
  return (
    <div className="kf-gate" aria-hidden>
      <span className="kf-gate__inside" />
      <span className="kf-gate__door kf-gate__door--l">
        <span className="kf-gate__border" />
        <span className="kf-gate__motif">✦</span>
        <span className="kf-gate__initials">{initials[0]}</span>
        <span className="kf-gate__spray" />
      </span>
      <span className="kf-gate__door kf-gate__door--r">
        <span className="kf-gate__border" />
        <span className="kf-gate__motif">✦</span>
        <span className="kf-gate__initials">{initials[1]}</span>
        <span className="kf-gate__spray" />
      </span>
      <span className="kf-gate__seal">{monogram}</span>
      <span className="kf-gate__tassel">
        <i />
        <i />
        <i />
      </span>
    </div>
  );
}

function ScrollClosed({ monogram }: { monogram: string }) {
  return (
    <div className="kf-scroll-closed" aria-hidden>
      <span className="kf-scroll-tube">
        <span className="kf-scroll-tube__shade" />
        <span className="kf-scroll-tube__ribbon" />
        <span className="kf-scroll-tube__seal">{monogram}</span>
      </span>
    </div>
  );
}

function BoxClosed() {
  return (
    <div className="kf-box-closed" aria-hidden>
      <span className="kf-box__lid">
        <span className="kf-box__ribbon kf-box__ribbon--lid" />
        <span className="kf-box__bow">❦</span>
      </span>
      <span className="kf-box__body">
        <span className="kf-box__ribbon" />
        <span className="kf-box__panel" />
      </span>
    </div>
  );
}

function EnvelopeClosed({ monogram, family }: { monogram: string; family: string }) {
  return (
    <div className="kf-env-closed" aria-hidden>
      <span className="kf-env__letter" />
      <span className="kf-env__back" />
      <span className="kf-env__front" />
      <span className="kf-env__flap" />
      <span className="kf-env__name">{family || "Wedding Invitation"}</span>
      <span className="kf-env__seal">{monogram}</span>
    </div>
  );
}

function ClosedObject({ format, invitation }: { format: KeepsakeFormat; invitation: WeddingInvitation }) {
  const monogram = monogramFor(invitation);
  const initials: [string, string] = [invitation.bride.charAt(0).toUpperCase(), invitation.groom.charAt(0).toUpperCase()];

  switch (format) {
    case "scroll":
      return <ScrollClosed monogram={monogram} />;
    case "box":
      return <BoxClosed />;
    case "envelope":
      return <EnvelopeClosed monogram={monogram} family={familyNameFor(invitation)} />;
    case "gate-fold":
    default:
      return <GateClosed initials={initials} monogram={monogram} />;
  }
}

function OpenObject({ format, invitation }: { format: KeepsakeFormat; invitation: WeddingInvitation }) {
  if (format === "scroll") {
    return (
      <div className="kf-scroll">
        <span className="kf-rod kf-rod--top" aria-hidden>
          <i />
          <i />
        </span>
        <div className="kf-scroll-paper">
          <span className="kf-scroll-pattern" aria-hidden />
          <WeddingTemplateRenderer invitation={invitation} variant="full" />
        </div>
        <span className="kf-rod kf-rod--bottom" aria-hidden>
          <i />
          <i />
        </span>
      </div>
    );
  }

  if (format === "box") {
    return (
      <div className="kf-box-open">
        <span className="kf-box-open__glow" aria-hidden />
        <div className="kf-box-open__card">
          <WeddingTemplateRenderer invitation={invitation} variant="card" />
        </div>
        <span className="kf-box-open__stand" aria-hidden />
      </div>
    );
  }

  if (format === "envelope") {
    return (
      <div className="kf-env-open">
        <div className="kf-env-main">
          <WeddingTemplateRenderer invitation={invitation} variant="card" />
        </div>
        {invitation.events.length > 0 ? (
          <div className="kf-inserts">
            {invitation.events.map((event, index) => (
              <div className="kf-insert" key={`${event.kind}-${event.date}-${event.time}`} style={{ "--i": index } as CSSProperties}>
                <span className="kf-insert__kind">{eventLabel(event.kind, invitation.language)}</span>
                <span className="kf-insert__date">{formatDate(event.date, invitation.language)}</span>
                <span className="kf-insert__time">{formatTime(event.time, invitation.language)}</span>
                <span className="kf-insert__venue">{invitation.venue.name}</span>
              </div>
            ))}
          </div>
        ) : null}
      </div>
    );
  }

  return (
    <div className="kf-gate-spread">
      <span className="kf-gate-spread__edge" aria-hidden />
      <div className="kf-gate-spread__panel">
        <WeddingTemplateRenderer invitation={invitation} variant="full" />
      </div>
    </div>
  );
}

/** Tiny looping preview used by the "Card format" step. Pure CSS, no JS animation. */
export function KeepsakeThumb({ format }: { format: KeepsakeFormat }) {
  if (format === "scroll") {
    return (
      <span className="kf-thumb" data-format="scroll" aria-hidden>
        <span className="kf-thumb__rod" />
        <span className="kf-thumb__tube">
          <span className="kf-thumb__ribbon" />
          <span className="kf-thumb__seal" />
        </span>
        <span className="kf-thumb__paper" />
      </span>
    );
  }

  if (format === "box") {
    return (
      <span className="kf-thumb" data-format="box" aria-hidden>
        <span className="kf-thumb__lid" />
        <span className="kf-thumb__box" />
        <span className="kf-thumb__bow" />
      </span>
    );
  }

  if (format === "envelope") {
    return (
      <span className="kf-thumb" data-format="envelope" aria-hidden>
        <span className="kf-thumb__env" />
        <span className="kf-thumb__flap" />
        <span className="kf-thumb__letter" />
        <span className="kf-thumb__wax" />
      </span>
    );
  }

  return (
    <span className="kf-thumb" data-format="gate-fold" aria-hidden>
      <span className="kf-thumb__door kf-thumb__door--l" />
      <span className="kf-thumb__door kf-thumb__door--r" />
      <span className="kf-thumb__seal" />
    </span>
  );
}

export function CardKeepsake({ invitation }: { invitation: WeddingInvitation }) {
  const format = invitation.format ?? DEFAULT_KEEPSAKE_FORMAT;
  const template = getTemplate(invitation.template);
  const [open, setOpen] = useState(false);
  const [instant, setInstant] = useState(false);
  const [height, setHeight] = useState<number>();
  const closedRef = useRef<HTMLDivElement>(null);
  const openRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let seen = false;
    try {
      seen = window.sessionStorage.getItem(SESSION_KEY) === "1";
    } catch {
      seen = false;
    }
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (seen || reduced) {
      setInstant(true);
      setOpen(true);
    }
  }, []);

  useEffect(() => {
    const el = open ? openRef.current : closedRef.current;
    if (!el) return;
    const measure = () => setHeight(el.offsetHeight);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, [open, format]);

  function reveal(skip = false) {
    if (open) return;
    if (skip) setInstant(true);
    setOpen(true);
    try {
      window.sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      /* private mode: the card still opens, it just may animate again */
    }
  }

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (isActivationKey(event)) {
      event.preventDefault();
      reveal();
    }
  }

  const style = {
    ...template.vars,
    "--wi-font": templateFontStack(template.font),
    "--kf-accent": template.vars["--wi-accent"],
  } as CSSProperties;

  return (
    <section
      className="kf"
      data-format={format}
      data-open={open ? "true" : "false"}
      data-instant={instant ? "true" : "false"}
      style={style}
      aria-label="Keepsake wedding invitation"
    >
      {!open ? (
        <div className="kf-toolbar">
          <span className="kf-toolbar__label">Keepsake card</span>
          <button
            type="button"
            className="kf-skip"
            onClick={(event) => {
              event.stopPropagation();
              reveal(true);
            }}
          >
            Skip intro →
          </button>
        </div>
      ) : null}

      <div
        className="kf-stage"
        style={{ height: height ? `${height}px` : undefined }}
        onClick={() => {
          if (!open) reveal();
          else setInstant(true);
        }}
      >
        <div
          ref={closedRef}
          className="kf-object"
          role={open ? undefined : "button"}
          tabIndex={open ? -1 : 0}
          aria-label={open ? undefined : "Open the invitation card"}
          aria-hidden={open || undefined}
          onKeyDown={onKeyDown}
        >
          <ClosedObject format={format} invitation={invitation} />
          <span className="kf-cue">
            <span className="kf-cue__dot" aria-hidden />
            Tap to open
          </span>
        </div>

        <div ref={openRef} className="kf-open" aria-hidden={!open}>
          <OpenObject format={format} invitation={invitation} />
        </div>
      </div>
    </section>
  );
}
