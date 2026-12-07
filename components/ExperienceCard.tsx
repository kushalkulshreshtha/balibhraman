import Link from "next/link";
import type { Experience } from "@/lib/experiences";
import { formatInr, toInr } from "@/lib/currency";
import SceneArt from "./SceneArt";

export default function ExperienceCard({ xp, rate }: { xp: Experience; rate: number }) {
  return (
    <Link href={`/experiences/${xp.slug}`} className="card">
      <SceneArt scene={xp.scene} className="art" title={xp.title} />
      <div className="body">
        <span className="tag">{xp.category}</span>
        <h3>{xp.title}</h3>
        <p className="hinglish" style={{ margin: 0, fontSize: ".92rem" }}>{xp.hinglish}</p>
        <p className="meta">⏱ {xp.duration}</p>
        <div className="price">
          <span>
            <span className="unit">from approx </span>
            <span className="inr">{formatInr(toInr(xp.priceIdr, rate))}</span>
          </span>
          <span className="unit">{xp.priceUnit}</span>
        </div>
      </div>
    </Link>
  );
}
