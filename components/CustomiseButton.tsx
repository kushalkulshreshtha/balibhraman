"use client";
import type { StayLevel } from "@/lib/pricing";

export default function CustomiseButton({ slugs, stay }: { slugs: string[]; stay: StayLevel }) {
  return (
    <button
      type="button"
      className="btn btn-ghost"
      onClick={() => {
        window.dispatchEvent(new CustomEvent("load-trip", { detail: { slugs, stay } }));
        document.getElementById("builder")?.scrollIntoView({ behavior: "smooth" });
      }}
    >
      Customise
    </button>
  );
}
