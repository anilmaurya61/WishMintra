"use client";

import { useEffect, useMemo, useState } from "react";
import type { WeddingLanguage } from "@/lib/wedding/types";
import { getCountdown, type Countdown } from "@/lib/wedding/countdown";
import { targetDateTime } from "@/lib/wedding/format";
import { strings } from "@/lib/wedding/i18n";
import { todayISO } from "@/lib/wedding/validate";

type Props = {
  date: string;
  time: string;
  language: WeddingLanguage;
};

export function WeddingCountdown({ date, time, language }: Props) {
  const target = useMemo(() => targetDateTime(date, time), [date, time]);
  const [state, setState] = useState<Countdown | null>(null);
  const s = strings(language);

  useEffect(() => {
    if (!target) return;
    const tick = () => setState(getCountdown(target));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [target]);

  if (!target) return null;

  if (state?.isPast) {
    return (
      <div className="wi-count">
        <p className="wi-count__today">{s.todayIsTheDay}</p>
      </div>
    );
  }

  const cells: Array<{ value: string; label: string }> = [
    { value: state ? String(state.days) : "--", label: s.days },
    { value: state ? String(state.hours).padStart(2, "0") : "--", label: s.hours },
    { value: state ? String(state.minutes).padStart(2, "0") : "--", label: s.minutes },
    { value: state ? String(state.seconds).padStart(2, "0") : "--", label: s.seconds },
  ];

  return (
    <div className="wi-count">
      <p className="wi-count__label">{s.countdown}</p>
      <div className="wi-count__grid" role="timer" aria-live="off">
        {cells.map((cell) => (
          <div className="wi-count__cell" key={cell.label}>
            <span className="wi-count__num">{cell.value}</span>
            <span className="wi-count__unit">{cell.label}</span>
          </div>
        ))}
      </div>
      <span hidden>{todayISO()}</span>
    </div>
  );
}
