"use client";
import type { StayLevel } from "@/lib/pricing";

export default function CustomiseButton({ slugs, stay, tier }: { slugs: string[]; stay: StayLevel; tier?: string }) {
  return (
    <button
      type="button"
      className="btn btn-ghost"
      onClick={() => {
        window.dispatchEvent(new CustomEvent("load-trip", { detail: { slugs, stay } }));
        if (tier) window.dispatchEvent(new CustomEvent("show-tier", { detail: tier }));
        document.getElementById("builder")?.scrollIntoView({ behavior: "smooth" });
      }}
    >
      Customise
    </button>
  );
}
