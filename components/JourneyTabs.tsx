"use client";

import { useEffect, useState } from "react";

export default function JourneyTabs({ names, initial, children }: { names: string[]; initial: number; children: React.ReactNode[] }) {
  const [i, setI] = useState(initial);
  useEffect(() => {
    const on = (e: Event) => {
      const n = names.indexOf((e as CustomEvent<string>).detail);
      if (n >= 0) setI(n);
    };
    window.addEventListener("show-tier", on);
    return () => window.removeEventListener("show-tier", on);
  }, [names]);
  return (
    <div id="journey">
      <div className="jtabs" role="tablist" aria-label="Choose a package to see its plan">
        {names.map((n, k) => (
          <button key={n} type="button" role="tab" aria-selected={i === k} className={i === k ? "on" : ""} onClick={() => setI(k)}>
            {n}
          </button>
        ))}
      </div>
      {children.map((c, k) => (
        <div key={k} role="tabpanel" hidden={i !== k}>{c}</div>
      ))}
    </div>
  );
}
