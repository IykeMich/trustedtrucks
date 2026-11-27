import Image from "next/image";
import { getI18n } from "@/i18n/server";

// "Fixed window": the photo is pinned to the viewport and only shows through this section's box
// (clip-path clips fixed descendants), so the page scrolls over a still image. Works on iOS, unlike background-attachment: fixed.
export async function ScenicWindow() {
  const { t, photos } = await getI18n();
  const p = photos.mountainTruck;
  return (
    <section aria-label={t.scenic.label} className="relative h-svh [clip-path:inset(0)] lg:hidden">
      <div className="fixed inset-x-0 top-0 h-lvh">
        <Image
          src={p.src}
          alt={p.alt}
          fill
          sizes="100vw"
          placeholder="blur"
          className="object-cover [object-position:50%_72%] md:[object-position:50%_100%]"
        />
      </div>
    </section>
  );
}
