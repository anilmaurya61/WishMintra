"use client";

import { useEffect, useState } from "react";

/** Short opening seal. CSS also turns it off for reduced-motion users. */
export function OpeningVeil({ monogram }: { monogram: string }) {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    if (window.sessionStorage.getItem("wi-veil") === "1") {
      setHidden(true);
      return;
    }
    window.sessionStorage.setItem("wi-veil", "1");
    const id = window.setTimeout(() => setHidden(true), 3000);
    return () => window.clearTimeout(id);
  }, []);

  if (hidden) return null;

  return (
    <div className="veil" aria-hidden>
      <span className="veil__seal">{monogram}</span>
    </div>
  );
}
