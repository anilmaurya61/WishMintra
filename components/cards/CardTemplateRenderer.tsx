import type { CSSProperties } from "react";
import type { GreetingCard } from "@/lib/cards/types";
import { cardFontStack, getCardTemplate, type CardDecoration } from "@/lib/cards/templates";
import { getOccasion } from "@/lib/cards/occasions";
import { formatDate, weekday } from "@/lib/wedding/format";

type Variant = "full" | "preview" | "card" | "thumb";

type Props = {
  card: GreetingCard;
  variant?: Variant;
};

const CONFETTI = [
  [8, 12, 0, "#e0603a"],
  [18, 26, 42, "#ffd166"],
  [29, 9, 15, "#7bdff2"],
  [38, 31, 68, "#f78fb3"],
  [48, 14, 24, "#9bdeac"],
  [58, 27, 80, "#e0603a"],
  [69, 10, 33, "#7bdff2"],
  [79, 24, 55, "#ffd166"],
  [90, 15, 12, "#f78fb3"],
  [94, 34, 72, "#9bdeac"],
  [12, 62, 48, "#ffd166"],
  [24, 76, 20, "#f78fb3"],
  [36, 58, 88, "#7bdff2"],
  [50, 74, 36, "#e0603a"],
  [64, 61, 64, "#9bdeac"],
  [76, 79, 8, "#ffd166"],
  [88, 66, 52, "#e0603a"],
  [16, 88, 30, "#7bdff2"],
  [44, 90, 70, "#f78fb3"],
  [72, 91, 44, "#9bdeac"],
];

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

function Diya() {
  return (
    <svg className="gc-diya" viewBox="0 0 240 70" aria-hidden focusable="false">
      {[20, 120, 220].map((x, index) => (
        <g key={x} transform={`translate(${x} 0)`}>
          <ellipse cx="0" cy="52" rx="24" ry="7" fill="currentColor" opacity="0.35" />
          <path d="M-18 46 Q0 62 18 46 Q0 52 -18 46 Z" fill="currentColor" />
          <ellipse cx="0" cy="46" rx="18" ry="4" fill="currentColor" opacity="0.6" />
          <path
            d="M0 42 C-7 34 -5 26 0 17 C5 26 7 34 0 42 Z"
            fill="var(--gc-accent)"
            opacity={index === 1 ? 1 : 0.8}
          />
        </g>
      ))}
    </svg>
  );
}

function Lancers() {
  return (
    <svg className="gc-laurel" viewBox="0 0 200 80" aria-hidden focusable="false">
      <path d="M100 62 C 68 54, 40 36, 22 8" fill="none" stroke="currentColor" strokeWidth="1.4" />
      <path d="M100 62 C 132 54, 160 36, 178 8" fill="none" stroke="currentColor" strokeWidth="1.4" />
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i}>
          <ellipse cx={88 - i * 14} cy={52 - i * 9} rx="9" ry="4" fill="currentColor" opacity="0.7" transform={`rotate(${-25 - i * 6} ${88 - i * 14} ${52 - i * 9})`} />
          <ellipse cx={112 + i * 14} cy={52 - i * 9} rx="9" ry="4" fill="currentColor" opacity="0.7" transform={`rotate(${25 + i * 6} ${112 + i * 14} ${52 - i * 9})`} />
        </g>
      ))}
    </svg>
  );
}

function Decor({ decoration }: { decoration: CardDecoration }) {
  if (decoration === "minimal") return null;

  return (
    <div className="gc-decor" data-decoration={decoration} aria-hidden>
      {decoration === "confetti" ? (
        <div className="gc-confetti">
          {CONFETTI.map(([left, top, rotate, color], index) => (
            <span key={index} style={{ left: `${left}%`, top: `${top}%`, transform: `rotate(${rotate}deg)`, background: color }} />
          ))}
        </div>
      ) : null}

      {decoration === "balloons" ? (
        <div className="gc-balloons">
          <span style={{ left: "6%", top: "12%", background: "#e0457b" }} />
          <span style={{ left: "18%", top: "4%", background: "#f5b64a" }} />
          <span style={{ left: "82%", top: "16%", background: "#4f9de0" }} />
          <span style={{ left: "91%", top: "6%", background: "#6fbf9a" }} />
        </div>
      ) : null}

      {decoration === "sun" ? (
        <div className="gc-sun">
          <span />
        </div>
      ) : null}

      {decoration === "florals" ? (
        <>
          <Flower className="gc-flower f1" />
          <Flower className="gc-flower f2" />
        </>
      ) : null}

      {decoration === "sparkle" ? (
        <div className="gc-sparkles">
          {[
            [10, 18, "1rem"],
            [24, 8, "0.6rem"],
            [82, 14, "0.8rem"],
            [91, 28, "1.15rem"],
            [12, 74, "0.7rem"],
            [88, 78, "0.9rem"],
            [44, 6, "0.5rem"],
            [70, 88, "0.6rem"],
          ].map(([left, top, size], index) => (
            <span key={index} style={{ left: `${left}%`, top: `${top}%`, fontSize: size as string }}>
              ✦
            </span>
          ))}
        </div>
      ) : null}

      {decoration === "clouds" ? (
        <div className="gc-clouds">
          <span style={{ left: "-6%", top: "10%", width: "46%", height: "18%" }} />
          <span style={{ right: "-8%", top: "24%", width: "52%", height: "20%" }} />
          <span style={{ left: "8%", bottom: "8%", width: "40%", height: "16%" }} />
        </div>
      ) : null}

      {decoration === "leaves" ? (
        <div className="gc-leaves">
          <svg viewBox="0 0 120 120" aria-hidden focusable="false">
            <path d="M6 116 C 26 70, 58 34, 114 8" fill="none" stroke="currentColor" strokeWidth="1.3" />
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <ellipse
                key={i}
                cx={22 + i * 15}
                cy={96 - i * 14}
                rx="12"
                ry="5"
                fill="currentColor"
                opacity="0.55"
                transform={`rotate(${-40 + i * 4} ${22 + i * 15} ${96 - i * 14})`}
              />
            ))}
          </svg>
          <svg viewBox="0 0 120 120" aria-hidden focusable="false">
            <path d="M114 116 C 94 70, 62 34, 6 8" fill="none" stroke="currentColor" strokeWidth="1.3" />
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <ellipse
                key={i}
                cx={98 - i * 15}
                cy={96 - i * 14}
                rx="12"
                ry="5"
                fill="currentColor"
                opacity="0.55"
                transform={`rotate(${40 - i * 4} ${98 - i * 15} ${96 - i * 14})`}
              />
            ))}
          </svg>
        </div>
      ) : null}

      {decoration === "diya" ? <Diya /> : null}

      {decoration === "rangoli" ? (
        <svg className="gc-rangoli" viewBox="0 0 200 200" aria-hidden focusable="false">
          <circle cx="100" cy="100" r="88" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.5" />
          <circle cx="100" cy="100" r="66" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="4 6" opacity="0.6" />
          <circle cx="100" cy="100" r="42" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.5" />
          {Array.from({ length: 12 }).map((_, i) => (
            <ellipse
              key={i}
              cx="100"
              cy="34"
              rx="7"
              ry="18"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              opacity="0.5"
              transform={`rotate(${i * 30} 100 100)`}
            />
          ))}
          <circle cx="100" cy="100" r="8" fill="currentColor" opacity="0.45" />
        </svg>
      ) : null}

      {decoration === "splash" ? (
        <div className="gc-splash">
          <span style={{ left: "-8%", top: "-10%", background: "#e0457b" }} />
          <span style={{ right: "-6%", top: "8%", background: "#f5b64a" }} />
          <span style={{ left: "4%", bottom: "-12%", background: "#4f9de0" }} />
          <span style={{ right: "2%", bottom: "-8%", background: "#6fbf9a" }} />
        </div>
      ) : null}

      {decoration === "laurel" ? <Lancers /> : null}

      {decoration === "burst" ? <div className="gc-burst" /> : null}
    </div>
  );
}

export function CardTemplateRenderer({ card, variant = "full" }: Props) {
  const template = getCardTemplate(card.template);
  const occasion = getOccasion(card.occasion);
  const language = card.language;
  const style = {
    ...template.vars,
    "--gc-font": cardFontStack(template.font),
    "--gc-radius": template.radius,
  } as CSSProperties;

  return (
    <article className="gc" data-template={template.id} data-decoration={template.decoration} data-variant={variant} style={style}>
      <Decor decoration={template.decoration} />
      <div className="gc-inner">
        <p className="gc-kicker">
          <span aria-hidden>{occasion.icon}</span>{" "}
          {language === "hi" ? occasion.nameHi : occasion.name}
        </p>
        <h2 className="gc-heading">{card.heading}</h2>
        <div className="gc-rule" aria-hidden>
          <span />
        </div>
        {card.to ? <p className="gc-to">{language === "hi" ? `प्रिय ${card.to},` : `Dear ${card.to},`}</p> : null}
        <p className="gc-message">{card.message}</p>

        {card.date || card.venue ? (
          <div className="gc-meta">
            {card.date ? (
              <p className="gc-meta__when">
                {weekday(card.date, language)}, {formatDate(card.date, language)}
              </p>
            ) : null}
            {card.venue ? <p className="gc-meta__where">{card.venue}</p> : null}
          </div>
        ) : null}

        {card.from ? <p className="gc-from">{language === "hi" ? `— ${card.from}` : `— ${card.from}`}</p> : null}
      </div>
    </article>
  );
}
