"use client";

import { useState } from "react";

export default function HotelToggle({ children }: { children: React.ReactNode }) {
  const [on, setOn] = useState(true);
  return (
    <div className="hotel-wrap" data-hotel={on ? "on" : "off"}>
      <div className="hotel-toggle">
        <span className={on ? "" : "active"}>Without hotel</span>
        <button type="button" role="switch" aria-checked={on} aria-label="Include hotel in prices" onClick={() => setOn(!on)}><i /></button>
        <span className={on ? "active" : ""}>All-inclusive with hotel</span>
      </div>
      {children}
    </div>
  );
}
