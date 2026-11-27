import type { StaticImageData } from "next/image";
import brenner from "@/assets/photos/brenner-europabruecke.jpg";
import borderQueue from "@/assets/photos/border-queue-hrebenne.jpg";
import rotterdamSunset from "@/assets/photos/rotterdam-terminal-sunset.jpg";
import cab from "@/assets/photos/actros-cab.jpg";
import timber from "@/assets/photos/e4-timber-truck.jpg";
import stacks from "@/assets/photos/rotterdam-container-stacks.jpg";
import hxSunrise from "@/assets/photos/hx-motorway-sunrise.jpg";
import hxHub from "@/assets/photos/hx-truck-hub.jpg";
import hxWarehouse from "@/assets/photos/hx-warehouse-loading.jpg";
import hxEurope from "@/assets/photos/hx-europe-network.jpg";
import driverCab from "@/assets/photos/wit-driver-cab.jpg";
import mountainTruck from "@/assets/photos/pexels-mountain-truck.jpg";

// Asset register (PRD §5). Wikimedia Commons photos: licence read from the Commons API
// on 27 Nov 2026, downloaded at 1920px so next/image can serve resized AVIF/WebP locally.
// CC BY-SA requires attribution + licence link wherever shown; we render credits inline and on /credits.
// Alt text, captions, authors and licence labels are translated: see `photos` in src/i18n/dictionaries/en.ts.
export type Photo = {
  src: StaticImageData;
  alt: string;
  caption: string;
  author: string;
  licence: string;
  licenceUrl: string;
  source: string;
  placement: string;
};
type PhotoFile = Pick<Photo, "src" | "licenceUrl" | "source">;
export type PhotoText = Omit<Photo, keyof PhotoFile>;

const BYSA4 = "https://creativecommons.org/licenses/by-sa/4.0/";
// HelioTrax images: AI-generated media published on heliotrax.com, used at the client's request for the demo.
// Reuse permission NOT confirmed: clear with HelioTrax or replace before any public launch.
const HX = "https://www.heliotrax.com/hubfs/AI-Generated%20Media/Images/";
const HX_PAGE = "https://www.heliotrax.com/road-freight-services";

const files = {
  brenner: { src: brenner, licenceUrl: BYSA4, source: "https://commons.wikimedia.org/wiki/File:Europabr%C3%BCcke_(Brenner_Autobahn_A13).jpg" },
  borderQueue: { src: borderQueue, licenceUrl: BYSA4, source: "https://commons.wikimedia.org/wiki/File:2024-01_Truck_Queue_on_E372_near_the_Polish_border_point_Hrebenne.jpg" },
  rotterdamSunset: { src: rotterdamSunset, licenceUrl: "https://creativecommons.org/licenses/by-sa/3.0/", source: "https://commons.wikimedia.org/wiki/File:RCT_Sunset.jpg" },
  cab: { src: cab, licenceUrl: BYSA4, source: "https://commons.wikimedia.org/wiki/File:Mercedes-benz_actros_5_cabin_digital_mirror_double_steering_wheel.jpg" },
  timber: { src: timber, licenceUrl: BYSA4, source: "https://commons.wikimedia.org/wiki/File:E4_21_Kropp,_2019_(01).jpg" },
  stacks: { src: stacks, licenceUrl: BYSA4, source: "https://commons.wikimedia.org/wiki/File:Shipping_container_stacks_-_Port_of_Rotterdam_-_2017_-_1.jpg" },
  hxSunrise: { src: hxSunrise, licenceUrl: HX_PAGE, source: `${HX}Cinematic%20European%20Freight%20at%20Sunrise.png` },
  hxHub: { src: hxHub, licenceUrl: HX_PAGE, source: `${HX}Modern%20Articulated%20Truck%20in%20European%20Logistics%20Hub.png` },
  hxWarehouse: { src: hxWarehouse, licenceUrl: HX_PAGE, source: `${HX}Modern%20Freight%20Consolidation%20in%20Steel%20and%20Blue%20Warehouse.png` },
  hxEurope: { src: hxEurope, licenceUrl: HX_PAGE, source: `${HX}European%20Freight%20Network%20Visualization.png` },
  // Shown mirrored in the hero so the driver sits clear of the copy. Original 1200×628 (soft on very wide screens).
  driverCab: {
    src: driverCab,
    licenceUrl: "https://www.womenintrucking.org/blog/unlocking-the-secrets-to-driver-happiness",
    source: "https://www.womenintrucking.org/hubfs/Happy-female-truck-driver-cab-1200x628.jpg",
  },
  // Pexels licence: free to use, attribution not required. Photographer name not captured (pexels.com page returns 403 to scripts).
  mountainTruck: { src: mountainTruck, licenceUrl: "https://www.pexels.com/license/", source: "https://www.pexels.com/photo/scenic-mountain-drive-with-white-truck-31780877/" },
} satisfies Record<string, PhotoFile>;

export type PhotoKey = keyof typeof files;

/** Joins each photo file with its text in the current language. */
export function localPhotos(text: Record<PhotoKey, PhotoText>) {
  return Object.fromEntries(Object.entries(files).map(([k, f]) => [k, { ...f, ...text[k as PhotoKey] }])) as Record<PhotoKey, Photo>;
}
