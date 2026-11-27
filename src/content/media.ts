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

const BYSA4 = "https://creativecommons.org/licenses/by-sa/4.0/";
// HelioTrax images: AI-generated media published on heliotrax.com, used at the client's request for the demo.
// Reuse permission NOT confirmed: clear with HelioTrax or replace before any public launch.
const HX = "https://www.heliotrax.com/hubfs/AI-Generated%20Media/Images/";
const HX_PAGE = "https://www.heliotrax.com/road-freight-services";

export const photos = {
  brenner: {
    src: brenner,
    alt: "Lorries and cars crossing the Europabrücke viaduct on the Brenner motorway, with snow-capped Alps behind",
    caption: "Europabrücke, Brenner motorway A13, Austria",
    author: "Rolf Kranz",
    licence: "CC BY-SA 4.0",
    licenceUrl: BYSA4,
    source: "https://commons.wikimedia.org/wiki/File:Europabr%C3%BCcke_(Brenner_Autobahn_A13).jpg",
    placement: "Home · final call to action, workflow stage 6",
  },
  borderQueue: {
    src: borderQueue,
    alt: "A long line of articulated lorries queued along a two-lane road through bare winter woodland",
    caption: "Lorries queueing on the E372 near the Hrebenne border crossing, Poland, January 2024",
    author: "Paju",
    licence: "CC BY-SA 4.0",
    licenceUrl: BYSA4,
    source: "https://commons.wikimedia.org/wiki/File:2024-01_Truck_Queue_on_E372_near_the_Polish_border_point_Hrebenne.jpg",
    placement: "Home · problem spread",
  },
  rotterdamSunset: {
    src: rotterdamSunset,
    alt: "A container crane over stacked containers and a moored barge at Rotterdam Container Terminal at sunset",
    caption: "Rotterdam Container Terminal at dusk",
    author: "VileGecko",
    licence: "CC BY-SA 3.0",
    licenceUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
    source: "https://commons.wikimedia.org/wiki/File:RCT_Sunset.jpg",
    placement: "Home · intro chip, shippers panel",
  },
  cab: {
    src: cab,
    alt: "The empty driver’s cab of a modern heavy truck: steering wheel, dashboard screens and camera mirrors",
    caption: "Inside a long-haul cab, where much of European freight is actually managed",
    author: "KoeppiK",
    licence: "CC BY-SA 4.0",
    licenceUrl: BYSA4,
    source: "https://commons.wikimedia.org/wiki/File:Mercedes-benz_actros_5_cabin_digital_mirror_double_steering_wheel.jpg",
    placement: "Home · featured customer story",
  },
  timber: {
    src: timber,
    alt: "Seen from behind, a timber lorry on a Swedish motorway passes a sign for Stockholm, 557 kilometres",
    caption: "E4 near Kropp, Sweden",
    author: "Bahnfrend",
    licence: "CC BY-SA 4.0",
    licenceUrl: BYSA4,
    source: "https://commons.wikimedia.org/wiki/File:E4_21_Kropp,_2019_(01).jpg",
    placement: "Home · carriers panel, driver story",
  },
  stacks: {
    src: stacks,
    alt: "A long wall of stacked shipping containers in many colours beneath port cranes",
    caption: "Container stacks, Port of Rotterdam",
    author: "AgainErick",
    licence: "CC BY-SA 4.0",
    licenceUrl: BYSA4,
    source: "https://commons.wikimedia.org/wiki/File:Shipping_container_stacks_-_Port_of_Rotterdam_-_2017_-_1.jpg",
    placement: "Home · trust background",
  },
  hxSunrise: {
    src: hxSunrise,
    alt: "Lorries on a motorway at sunrise with port cranes on the horizon",
    caption: "Motorway freight at sunrise",
    author: "HelioTrax (AI-generated)",
    licence: "Used for demo · permission not confirmed",
    licenceUrl: HX_PAGE,
    source: `${HX}Cinematic%20European%20Freight%20at%20Sunrise.png`,
    placement: "Home · hero slide 1",
  },
  hxHub: {
    src: hxHub,
    alt: "A dark articulated tanker truck leaving a logistics hub at dusk",
    caption: "Articulated truck at a logistics hub",
    author: "HelioTrax (AI-generated)",
    licence: "Used for demo · permission not confirmed",
    licenceUrl: HX_PAGE,
    source: `${HX}Modern%20Articulated%20Truck%20in%20European%20Logistics%20Hub.png`,
    placement: "Home · hero slide 4, intro chip, FAQ, workflow stage 2",
  },
  hxWarehouse: {
    src: hxWarehouse,
    alt: "Warehouse staff in high-visibility vests loading pallets into a curtain-side trailer with a forklift",
    caption: "Loading at a consolidation warehouse",
    author: "HelioTrax (AI-generated)",
    licence: "Used for demo · permission not confirmed",
    licenceUrl: HX_PAGE,
    source: `${HX}Modern%20Freight%20Consolidation%20in%20Steel%20and%20Blue%20Warehouse.png`,
    placement: "Home · intro chip, forwarders panel, family story",
  },
  hxEurope: {
    src: hxEurope,
    alt: "A glowing relief map of Europe at night with illuminated freight routes and small trucks travelling between hubs",
    caption: "European freight network visualisation",
    author: "HelioTrax (AI-generated)",
    licence: "Used for demo · permission not confirmed",
    licenceUrl: HX_PAGE,
    source: `${HX}European%20Freight%20Network%20Visualization.png`,
    placement: "Home · hero slide 3",
  },
  // Shown mirrored in the hero so the driver sits clear of the copy. Original 1200×628 (soft on very wide screens).
  driverCab: {
    src: driverCab,
    alt: "A smiling woman truck driver in the driver’s seat of her cab, holding delivery paperwork",
    caption: "Truck driver with delivery paperwork",
    author: "Women In Trucking (blog image)",
    licence: "Used for demo · permission not confirmed",
    licenceUrl: "https://www.womenintrucking.org/blog/unlocking-the-secrets-to-driver-happiness",
    source: "https://www.womenintrucking.org/hubfs/Happy-female-truck-driver-cab-1200x628.jpg",
    placement: "Home · hero slide 2 (mirrored)",
  },
  // Pexels licence: free to use, attribution not required. Photographer name not captured (pexels.com page returns 403 to scripts).
  mountainTruck: {
    src: mountainTruck,
    alt: "A white truck with a box trailer on a winding road between pine forests and a mountain, under a bright blue sky",
    caption: "Truck on a mountain road",
    author: "Pexels contributor",
    licence: "Pexels License",
    licenceUrl: "https://www.pexels.com/license/",
    source: "https://www.pexels.com/photo/scenic-mountain-drive-with-white-truck-31780877/",
    placement: "Home · fixed-image window after testimonials",
  },
} satisfies Record<string, Photo>;
