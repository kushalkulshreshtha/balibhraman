import Image from "next/image";
import { photos, photoUrl, type PhotoKey } from "@/lib/photos";

export default function Photo({
  k, className, priority, sizes = "(max-width: 860px) 100vw, 33vw", alt,
}: { k: PhotoKey; className?: string; priority?: boolean; sizes?: string; alt?: string }) {
  const ph = photos[k];
  return (
    <Image
      src={photoUrl(ph, 1600)}
      alt={alt ?? ph.alt}
      fill
      sizes={sizes}
      priority={priority}
      className={className}
      style={{ objectFit: "cover" }}
    />
  );
}
