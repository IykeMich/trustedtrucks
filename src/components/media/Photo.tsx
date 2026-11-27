import Image from "next/image";
import type { Photo as PhotoData } from "@/content/media";

// Reusable media component (PRD §5): local optimised source, alt text, attribution, reserved aspect ratio.
// `fill` mode is for full-bleed backgrounds; the parent must be positioned and sized.
export function Photo({
  photo,
  sizes,
  className = "",
  fill = false,
  preload = false,
  position,
}: {
  photo: PhotoData;
  sizes: string;
  className?: string;
  fill?: boolean;
  preload?: boolean;
  position?: string;
}) {
  return (
    <Image
      src={photo.src}
      alt={photo.alt}
      sizes={sizes}
      fill={fill}
      preload={preload}
      placeholder="blur"
      className={`object-cover ${className}`}
      style={position ? { objectPosition: position } : undefined}
    />
  );
}

// `label` is the translated word "Photo".
export function Credit({ photo, label, className = "" }: { photo: PhotoData; label: string; className?: string }) {
  return (
    <p className={`text-[0.72rem] leading-snug ${className}`}>
      {photo.caption}. {label}:{" "}
      <a href={photo.source} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
        {photo.author}
      </a>
      ,{" "}
      <a href={photo.licenceUrl} target="_blank" rel="noopener noreferrer license" className="underline underline-offset-2">
        {photo.licence}
      </a>
    </p>
  );
}
