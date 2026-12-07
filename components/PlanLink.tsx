"use client";

export default function PlanLink({ tier }: { tier: string }) {
  return (
    <button
      type="button"
      className="plan-link"
      onClick={() => {
        window.dispatchEvent(new CustomEvent("show-tier", { detail: tier }));
        document.getElementById("journey")?.scrollIntoView({ behavior: "smooth" });
      }}
    >
      See the day-by-day plan and map ↓
    </button>
  );
}
