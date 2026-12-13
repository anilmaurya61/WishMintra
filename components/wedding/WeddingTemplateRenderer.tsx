"use client";

import type { CSSProperties, ReactNode } from "react";
import type { WeddingInvitation } from "@/lib/wedding/types";
import { getTemplate, templateFontStack } from "@/lib/wedding/templates";
import { eventLabel, formatDate, formatTime, weekday } from "@/lib/wedding/format";
import { strings } from "@/lib/wedding/i18n";
import { WeddingCountdown } from "./WeddingCountdown";

type Variant = "full" | "preview" | "card" | "thumb";

type Props = {
  invitation: WeddingInvitation;
  variant?: Variant;
  children?: ReactNode;
};

function Flower({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 100 100" aria-hidden focusable="false">
      {[0, 60, 120, 180, 240, 300].map((angle) => (
        <ellipse
          key={angle}
          cx="50"
          cy="30"
          rx="13"
          ry="20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
          transform={`rotate(${angle} 50 50)`}
        />
      ))}
      <circle cx="50" cy="50" r="4.5" fill="currentColor" opacity="0.8" />
    </svg>
  );
}

function Decor({ decoration }: { decoration: string }) {
  if (decoration === "minimal") return null;

  return (
    <div className="wi-decor" data-decoration={decoration} aria-hidden>
      {decoration === "ornament" || decoration === "palace" || decoration === "mandap" ? (
        <>
          <span className="wi-corner tl" />
          <span className="wi-corner tr" />
          <span className="wi-corner bl" />
          <span className="wi-corner br" />
          <span className="wi-motif">✦</span>
        </>
      ) : null}
      {decoration === "mandap" || decoration === "palace" ? <span className="wi-arch" /> : null}
      {decoration === "palace" ? <span className="wi-jaali" /> : null}
      {decoration === "floral" ? (
        <>
          <Flower className="wi-flower f1" />
          <Flower className="wi-flower f2" />
        </>
      ) : null}
      {decoration === "grid" ? <span className="wi-grid-lines" /> : null}
    </div>
  );
}

export function WeddingTemplateRenderer({ invitation, variant = "full", children }: Props) {
  const template = getTemplate(invitation.template);
  const s = strings(invitation.language);
  const style = {
    ...template.vars,
    "--wi-font": templateFontStack(template.font),
    "--wi-radius": template.radius,
    "--wi-body": templateFontStack(template.font),
  } as CSSProperties;

  return (
    <article className="wi" data-template={template.id} data-decoration={template.decoration} data-variant={variant} style={style}>
      <Decor decoration={template.decoration} />
      <div className="wi-inner">
        <p className="wi-kicker">{s.together}</p>
        <h2 className="wi-names">
          <span>{invitation.bride}</span>
          <span className="wi-amp">{s.weds}</span>
          <span>{invitation.groom}</span>
        </h2>

        {invitation.brideParents || invitation.groomParents ? (
          <div className="wi-parents">
            {invitation.brideParents ? <span>{invitation.brideParents}</span> : null}
            {invitation.groomParents ? <span>{invitation.groomParents}</span> : null}
          </div>
        ) : null}

        <div className="wi-rule" aria-hidden>
          <span />
        </div>

        <p className="wi-date">
          {weekday(invitation.date, invitation.language)}, {formatDate(invitation.date, invitation.language)}
        </p>
        <p className="wi-time">{formatTime(invitation.time, invitation.language)}</p>

        <div className="wi-venue">
          <p className="wi-venue__name">{invitation.venue.name}</p>
          <p className="wi-venue__addr">
            {invitation.venue.address}
            {invitation.venue.address && invitation.venue.city ? ", " : ""}
            {invitation.venue.city}
          </p>
        </div>

        {invitation.events.length > 0 && variant !== "thumb" && variant !== "card" ? (
          <ul className="wi-events">
            {invitation.events.map((event) => (
              <li className="wi-event" key={`${event.kind}-${event.date}-${event.time}`}>
                <span className="wi-event__name">{eventLabel(event.kind, invitation.language)}</span>
                <span className="wi-event__when">
                  {formatDate(event.date, invitation.language)}
                  <br />
                  {formatTime(event.time, invitation.language)}
                </span>
              </li>
            ))}
          </ul>
        ) : null}

        {invitation.message ? <p className="wi-message">{invitation.message}</p> : null}
        {invitation.familyMessage ? <p className="wi-family">{invitation.familyMessage}</p> : null}

        {variant === "full" || variant === "preview" ? (
          <WeddingCountdown date={invitation.date} time={invitation.time} language={invitation.language} />
        ) : null}

        {children}
      </div>
    </article>
  );
}
