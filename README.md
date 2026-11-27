# TrustedTrucks — redesign concept

An independent redesign concept for https://www.trustedtrucks.com, built from
`../TrustedTrucks_Redesign_PRD_and_Claude_GOD_Prompt.pdf`. It is **not** the official website and does not modify it.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
node scripts/build-map.mjs   # only if the map projection/corridors change
```

## Environment

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical base URL for metadata, sitemap and JSON-LD. Defaults to `http://localhost:3000`. |
| `NEXT_PUBLIC_ALLOW_INDEXING` | `true` to allow search indexing. **Default is noindex + `Disallow: /`**, so a concept can't compete with the official site. |
| `NEXT_PUBLIC_GTM_ID` | Google Tag Manager container. GTM loads only when set; no ID is invented. |

## Demo content (approval presentation)

Requested by the client for the approval demo. All of it lives in `src/content/demo.ts` and must be replaced with real material before production:

- the partner wordmarks
- the customer stories and featured quote
- the team members
- the outcome figures in the stories

Testimonial portraits are AI-generated faces of people who don't exist as is the team photo, so no real person is shown as a fictional customer or employee. The footer, partner grid, story carousel and team section each carry a small "demo" note.

## Content rules

- Every capability statement comes from trustedtrucks.com (fetched 27 Nov 2026). Sources are noted at the top of `src/content/*.ts`.
- Not used: simulator figures (e.g. "41,832 backhauls matched today"). They are synthetic data on the official site.
- Illustrative material is labelled where it appears: the corridors, the TT / 00241 record and "a familiar week". Testimonials, people and partners are demo content (see above).
- Join/Sign in point to `app.staging.trustedtrucks.com`, exactly as the live site does today.
- No FAQPage schema: Google restricts FAQ rich results to government/health sites.

## Design system

- **Official tokens** (from the live CSS/logo): ink `#16151b`, paper `#f4f2ed`, violet `#7850ce`, lavender `#cdb7f5`, amber `#ffad00`, Manrope.
- **Proposed tokens:** night `#110e18`, plum `#1e1630`, and violet-ink `#5a3aa6` for small text on paper.
- **Three voices:** Manrope for the brand, Newsreader for the human stories, IBM Plex Mono for the record (stage codes, IDs).
- **The amber dot** from the logo marks the single "where the load is" point throughout: workflow stage, map trucks, selected audience.

## Asset register

| Asset | Author / source | Licence | Placement |
| --- | --- | --- | --- |
| Europabrücke, Brenner A13 | Rolf Kranz, Wikimedia Commons | CC BY-SA 4.0 | Final CTA |
| Truck queue, E372 Hrebenne | Paju, Wikimedia Commons | CC BY-SA 4.0 | Problem |
| RCT Sunset, Rotterdam | VileGecko, Wikimedia Commons | CC BY-SA 3.0 | Audiences: shippers |
| Actros cab interior | KoeppiK, Wikimedia Commons | CC BY-SA 4.0 | Human stories |
| E4 timber truck, Kropp | Bahnfrend, Wikimedia Commons | CC BY-SA 4.0 | Audiences: carriers |
| Container stacks, Rotterdam | AgainErick, Wikimedia Commons | CC BY-SA 4.0 | Audiences: forwarders |
| Motorway at sunrise | HelioTrax, AI-generated (heliotrax.com) | **Permission not confirmed**, demo only | Hero slide 1 |
| Truck at logistics hub | HelioTrax, AI-generated | **Permission not confirmed**, demo only | Hero slide 4, intro, FAQ, workflow |
| Europe network visualisation | HelioTrax, AI-generated | **Permission not confirmed**, demo only | Hero slide 3 |
| Warehouse loading | HelioTrax, AI-generated | **Permission not confirmed**, demo only | Intro, forwarders, family story |
| Truck driver with paperwork | Women In Trucking blog ([post](https://www.womenintrucking.org/blog/unlocking-the-secrets-to-driver-happiness)) | **Permission not confirmed**, demo only (likely licensed stock) | Hero slide 2, mirrored |
| Truck on a mountain road | Pexels contributor ([photo page](https://www.pexels.com/photo/scenic-mountain-drive-with-white-truck-31780877/)) | Pexels License (free, no attribution required); confirm photographer name before launch | Home, fixed-image window |
| A40 motorway video | Kathinka Engels, Wikimedia Commons | CC BY 3.0 | Video band |
| Team group photo | AI-generated with Figma AI, fictional people | Generated for this demo | Team |
| Testimonial portraits (6) | AI-generated with Figma AI, fictional people | Generated for this demo | Testimonials |
| Europe coastline/borders | Natural Earth via `world-atlas` | Public domain | Maps |
| TrustedTrucks mark | trustedtrucks.com | Owner's trademark | Header, footer, OG, icon |

Full URLs are in `src/content/media.ts` and on `/credits`. Photos were downloaded at 1920px (the licence permits it) so `next/image` can serve AVIF/WebP. They are shown with crops and overlays only.

## Not done / open

- No licensed documentary **portraits** were sourced. The human section uses an empty cab plus labelled text scenarios.
- **21st.dev:** its registry now requires a signed-in account (`/r/...` returns 403), so no component source could be pulled. The shortlist is `shaban/testimonials-6`, `scrollxui/testimonials-with-marquee`, `bundui/marquee-effect` and `lukacho/marquee`. Sliders use Embla, the engine behind shadcn/ui Carousel. Previously, 21st.dev / shadcn / Motion were not added. FAQ and disclosures use native `<details>`, tabs are hand-built ARIA tablists, and motion is CSS only. This keeps client JS small; swap in shadcn primitives if the team standardises on them.
- **Lighthouse** has not been run. The build, lint, typecheck and screenshot checks are listed in the delivery notes.
- The official support page describes PT-0 to PT-3 differently from the homepage and FAQ. This concept uses the homepage/FAQ definitions; TrustedTrucks should reconcile the two.
