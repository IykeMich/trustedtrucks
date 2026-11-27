// English source text for the whole site. Every other locale is typed as `Dictionary`, and
// scripts/check-i18n.ts checks that ids, array lengths, {placeholders} and *highlights* match this file.
// Conventions: {name} is filled in by code; *text* is rendered highlighted.
// Sources (fetched 27 Nov 2026): https://www.trustedtrucks.com/ sections 01–18, /faq, /command-center, /imprint,
// and the resource pages linked in its footer. Wording is kept close to the source on purpose.
// Demo content (team, testimonials) is FICTIONAL, requested by the client for the approval presentation.

type Portrait = "marek" | "tomasz" | "claire" | "aylin" | "henrik" | "sofia";
type ProfileGroup = "movement" | "trade" | "capital" | "specialists";

export const en = {
  meta: {
    title: "TrustedTrucks: the digital infrastructure for European freight",
    description:
      "TrustedTrucks connects shippers, carriers and forwarders in one permissioned network, from the first quotation to proof of delivery, invoice and payment, with your data staying yours.",
  },

  common: {
    home: "Home",
    breadcrumb: "Breadcrumb",
    newTab: "(opens in a new tab)",
    photo: "Photo",
    joinNetwork: "Join the network",
    signIn: "Sign in",
    android: "TrustedTrucks for Android",
    language: "Language",
    toTop: "Back to top",
    country: "Germany",
    slider: { slideOf: "{n} of {total}", goTo: "Go to slide {n}", prev: "Previous slide", next: "Next slide" },
  },

  nav: { network: "The Network", howItWorks: "How It Works", platform: "Platform", about: "About", insights: "Insights", faq: "FAQ" },

  header: {
    skip: "Skip to content",
    homeLabel: "TrustedTrucks home",
    mainNav: "Main",
    mobileNav: "Mobile",
    signInNewTab: "(opens the TrustedTrucks app in a new tab)",
    joinLabel: "Join the TrustedTrucks network (opens in a new tab)",
    joinShort: "Join",
    joinLong: "Join the network",
    openMenu: "Open menu",
    closeMenu: "Close menu",
  },

  footer: {
    tagline: "The digital infrastructure for European freight. Every move, connected.",
    columns: { network: "The network", explore: "Explore", help: "Help", legal: "Legal" },
    links: {
      whoItServes: "Who it serves",
      howItWorks: "How it works",
      platform: "Platform",
      about: "About",
      simulators: "Simulators",
      commandCentre: "Command Centre",
      glossary: "Glossary",
      insights: "Insights",
      faq: "FAQ",
      support: "Support",
      signIn: "Sign in",
      credits: "Media credits",
      privacy: "Privacy",
      terms: "Terms",
      imprint: "Imprint",
    },
    legalNote: "© 2026 TrustedTrucks. Design concept for review. Partners, testimonials, team and some figures are demo content.",
  },

  notFound: {
    eyebrow: "404 · No record",
    title: "This road doesn’t go anywhere.",
    back: "Back to the homepage",
  },

  // Photo text; files, source URLs and licence URLs live in src/content/media.ts.
  photos: {
    brenner: {
      alt: "Lorries and cars crossing the Europabrücke viaduct on the Brenner motorway, with snow-capped Alps behind",
      caption: "Europabrücke, Brenner motorway A13, Austria",
      author: "Rolf Kranz",
      licence: "CC BY-SA 4.0",
      placement: "Home · final call to action, workflow stage 6",
    },
    borderQueue: {
      alt: "A long line of articulated lorries queued along a two-lane road through bare winter woodland",
      caption: "Lorries queueing on the E372 near the Hrebenne border crossing, Poland, January 2024",
      author: "Paju",
      licence: "CC BY-SA 4.0",
      placement: "Home · problem spread",
    },
    rotterdamSunset: {
      alt: "A container crane over stacked containers and a moored barge at Rotterdam Container Terminal at sunset",
      caption: "Rotterdam Container Terminal at dusk",
      author: "VileGecko",
      licence: "CC BY-SA 3.0",
      placement: "Home · intro chip, shippers panel",
    },
    cab: {
      alt: "The empty driver’s cab of a modern heavy truck: steering wheel, dashboard screens and camera mirrors",
      caption: "Inside a long-haul cab, where much of European freight is actually managed",
      author: "KoeppiK",
      licence: "CC BY-SA 4.0",
      placement: "Home · featured customer story",
    },
    timber: {
      alt: "Seen from behind, a timber lorry on a Swedish motorway passes a sign for Stockholm, 557 kilometres",
      caption: "E4 near Kropp, Sweden",
      author: "Bahnfrend",
      licence: "CC BY-SA 4.0",
      placement: "Home · carriers panel, driver story",
    },
    stacks: {
      alt: "A long wall of stacked shipping containers in many colours beneath port cranes",
      caption: "Container stacks, Port of Rotterdam",
      author: "AgainErick",
      licence: "CC BY-SA 4.0",
      placement: "Home · trust background",
    },
    hxSunrise: {
      alt: "Lorries on a motorway at sunrise with port cranes on the horizon",
      caption: "Motorway freight at sunrise",
      author: "HelioTrax (AI-generated)",
      licence: "Used for demo · permission not confirmed",
      placement: "Home · hero slide 1",
    },
    hxHub: {
      alt: "A dark articulated tanker truck leaving a logistics hub at dusk",
      caption: "Articulated truck at a logistics hub",
      author: "HelioTrax (AI-generated)",
      licence: "Used for demo · permission not confirmed",
      placement: "Home · hero slide 4, intro chip, FAQ, workflow stage 2",
    },
    hxWarehouse: {
      alt: "Warehouse staff in high-visibility vests loading pallets into a curtain-side trailer with a forklift",
      caption: "Loading at a consolidation warehouse",
      author: "HelioTrax (AI-generated)",
      licence: "Used for demo · permission not confirmed",
      placement: "Home · intro chip, forwarders panel, family story",
    },
    hxEurope: {
      alt: "A glowing relief map of Europe at night with illuminated freight routes and small trucks travelling between hubs",
      caption: "European freight network visualisation",
      author: "HelioTrax (AI-generated)",
      licence: "Used for demo · permission not confirmed",
      placement: "Home · hero slide 3",
    },
    driverCab: {
      alt: "A smiling woman truck driver in the driver’s seat of her cab, holding delivery paperwork",
      caption: "Truck driver with delivery paperwork",
      author: "Women In Trucking (blog image)",
      licence: "Used for demo · permission not confirmed",
      placement: "Home · hero slide 2 (mirrored)",
    },
    mountainTruck: {
      alt: "A white truck with a box trailer on a winding road between pine forests and a mountain, under a bright blue sky",
      caption: "Truck on a mountain road",
      author: "Pexels contributor",
      licence: "Pexels License",
      placement: "Home · fixed-image window after testimonials",
    },
  },

  cities: {
    rotterdam: "Rotterdam",
    berlin: "Berlin",
    hamburg: "Hamburg",
    munich: "Munich",
    lyon: "Lyon",
    milan: "Milan",
    antwerp: "Antwerp",
    paris: "Paris",
    warsaw: "Warsaw",
    prague: "Prague",
    vienna: "Vienna",
    barcelona: "Barcelona",
  },

  // ---------- Homepage ----------
  hero: {
    label: "Introduction",
    slides: [
      {
        tag: "The digital infrastructure for European freight",
        title: "Freight moves the world. *Trust* moves freight forward.",
        body: "TrustedTrucks connects the people, agreements and evidence behind every freight journey, from the first quotation to the final payment.",
      },
      {
        tag: "For the people behind the wheel",
        title: "You drive the load. *The record keeps up.*",
        body: "Proof of delivery, documents and exceptions are captured as the job happens, so the paperwork is finished when the drive is.",
      },
      {
        tag: "Europe, connected",
        title: "Every move. *Connected.*",
        body: "Shippers, carriers and forwarders across Europe in one permissioned network, with shared visibility, verified evidence and payment on accepted delivery.",
      },
      {
        tag: "For carriers and forwarders",
        title: "Paid on evidence. *Not on chasing.*",
        body: "Accepted delivery evidence feeds the entitlement and the invoice directly, which shortens the distance between arriving and being paid.",
      },
    ],
    join: "Join the network",
    how: "See how it works",
    roles: [
      { label: "I ship freight", sub: "Shippers & cargo owners" },
      { label: "I move freight", sub: "Carriers & fleets" },
      { label: "I coordinate freight", sub: "Forwarders & agencies" },
    ],
  },

  intro: {
    // {c1}–{c3} are small photo chips set into the sentence after each audience.
    title: "We connect shippers {c1}, carriers {c2} and forwarders {c3} in one permissioned network, from the first quotation to the *final payment.*",
    facts: [
      { value: "17", label: "business profiles" },
      { value: "04", label: "participant tiers" },
      { value: "105", label: "lifecycle stages" },
      { value: "06", label: "data domains" },
    ],
    note: "Figures from the TrustedTrucks architecture, as published on trustedtrucks.com.",
  },

  problem: {
    kicker: "The industry today",
    title: "One shipment. Five systems. Nobody holding the whole picture.",
    body: "A load from Rotterdam to Berlin passes through a shipper, a forwarder, a carrier, a driver, a consignee and someone’s accounts team. Each keeps their own version. None of them is wrong, and none is complete.",
    week: [
      { day: "Tue", time: "09:12", text: "The rate is agreed on a phone call. The terms live in one person’s inbox." },
      { day: "Wed", time: "14:05", text: "The load is delivered. The signed CMR is a photo on the driver’s phone." },
      { day: "Thu", time: "16:40", text: "Accounts can’t invoice until the paperwork arrives. Nobody is sure who has it." },
      { day: "Fri", time: "18:30", text: "The truck drives home empty. A load two exits away needed exactly that trailer." },
    ],
    // Verbatim from the official “structural gap” block.
    quote: "They deliver the freight, but are price-takers. They generate the data, but the platform keeps it.",
  },

  recordStrip: {
    label: "One record: request, agreement, journey, proof of delivery, invoice",
    items: ["Request", "Agreement", "Journey", "Proof of delivery", "Invoice"],
  },

  explorer: {
    kicker: "Europe, connected",
    title: "Many roads. One network.",
    body: "Twelve hubs and eight corridors from the demo network. Choose one to follow it across the map, or leave the whole network moving.",
    listLabel: "Illustrative corridors",
    whole: "Whole network",
    count: "{n} corridors",
    to: "to",
    km: "≈{n} km",
    disclaimer: "Illustrative corridors and vehicles · not live tracking · straight-line distances",
    fallbackStory: "An illustrative corridor in the demo network.",
    notes: {
      "rotterdam-berlin": { lane: "NL → DE · general freight", story: "Port to distribution centre." },
      "hamburg-munich": { lane: "DE → DE · north–south", story: "A domestic trunk route linking a North Sea port with southern Germany." },
      "lyon-milan": { lane: "FR → IT · cross-border", story: "An Alpine crossing, where customs and transit context join the same journey." },
    },
  },

  audiences: {
    title: "Who it serves. Four ways into the same record.",
    body: "Seventeen business profiles take part. These are the four that move most of Europe’s freight, and what each gets from the network.",
    carriers: {
      kicker: "Carriers & fleets",
      line: "Your truck works hard. Your business should work smarter.",
      points: ["Paid on accepted evidence, not on chasing", "Backhaul matching for the way home", "A track record that belongs to you"],
      cta: "Join as a carrier",
    },
    shippers: {
      kicker: "Shippers",
      line: "Know where your freight is. Know what happens next.",
      body: "Structured freight sourcing, delivery visibility and Scope 3 carbon context.",
      cta: "Join as a shipper",
    },
    forwarders: {
      kicker: "Forwarders",
      line: "Less chasing. More coordination.",
      body: "Turn a requirement into carriers, quotations and agreed milestones on one shared record.",
    },
    partners: {
      kicker: "Finance & insurance",
      line: "Better context starts with better evidence.",
      steps: ["Agreement", "Accepted delivery", "Audited invoice", "Finalised receivable"],
      note: "Visible only within the scope a participant grants.",
    },
  },

  workflow: {
    kicker: "How it works",
    title: "Follow one load from request to reconciliation.",
    intro: "Six moments from the TrustedTrucks lifecycle. Choose a stage to see who is involved, what happens and what it changes for the business.",
    tablist: "Freight workflow stages",
    who: "Who is involved",
    changes: "What it changes",
    prev: "Previous stage",
    next: "Next stage",
    recordLabel: "Shared shipment record, illustrative",
    illustrative: "Illustrative · not live",
    origin: "Origin",
    destination: "Destination",
    originCity: "Rotterdam, NL",
    destinationCity: "Berlin, DE",
    recorded: "(recorded)",
    current: "(current)",
    notYet: "(not yet)",
    simulators: "Rehearse the full lifecycle in the official simulators",
    stages: [
      {
        id: "discover",
        verb: "Discover",
        title: "Describe the load once.",
        body: "The shipper or forwarder sets out route, stops, cargo, required capabilities and vehicle class as one structured request for quotation. Road freight (FTL, LTL, part load and groupage) is the most complete workflow today.",
        participants: ["Shipper", "Forwarder"],
        outcome: "Carriers see the same facts, so their quotes can be compared on equal terms.",
        phase: "Phase I · stages 11–25",
        record: "Request for quotation published",
      },
      {
        id: "quote",
        verb: "Quote",
        title: "Qualified carriers quote against the same request.",
        body: "Carriers respond to the structured record rather than to an email thread. Comparing offers means comparing like with like, and the award carries straight into the agreement.",
        participants: ["Carrier", "Forwarder", "Shipper"],
        outcome: "Less back-and-forth before a decision, and nothing re-typed once one is made.",
        phase: "Phase I · stages 11–25",
        record: "Quotations received and compared",
      },
      {
        id: "agree",
        verb: "Agree",
        title: "The award becomes the transport agreement.",
        body: "Carrier and terms are confirmed. Finance, insurance and document-sharing permissions are bound to that agreement, not granted to everyone by default.",
        participants: ["Shipper or Forwarder", "Carrier", "Insurer · where applicable"],
        outcome: "Everyone works to one set of terms, and access follows the contract.",
        phase: "Phase I · stages 11–25",
        record: "Transport agreement executed",
      },
      {
        id: "execute",
        verb: "Execute",
        title: "Movement stays in context.",
        body: "Pickup, transit, border crossings and exceptions attach to the same journey. Location and cargo-condition observations sit beside the route. Observations inform the record; they do not decide acceptance on their own.",
        participants: ["Carrier", "Driver", "Forwarder", "Customs broker · cross-border"],
        outcome: "When something goes wrong, the people dealing with it can see what happened.",
        phase: "Phase III · stages 36–55",
        record: "Picked up · in transit · exception noted",
      },
      {
        id: "verify",
        verb: "Verify",
        title: "Arrival needs an answer.",
        body: "Delivery evidence (signatures, documents, electronic proof of delivery) is captured against the shipment. The authorised counterparty decides acceptance under the agreement. Rejection, redelivery and dispute keep their own states.",
        participants: ["Driver", "Consignee", "Shipper"],
        outcome: "‘Delivered’ and ‘accepted’ are recorded as separate facts.",
        phase: "Phase IV · stages 56–65",
        record: "Proof of delivery · accepted under contract",
      },
      {
        id: "settle",
        verb: "Settle",
        title: "Delivered is not paid. Close the loop.",
        body: "Accepted evidence feeds the entitlement; the invoice is built and audited against it, approved through the company’s own signing route, and paid in currency through banking rails. Payment, bank confirmation and reconciliation remain distinct events.",
        participants: ["Carrier", "Shipper finance", "Factoring provider · optional"],
        outcome: "A shorter distance between arriving and being paid.",
        phase: "Phases VI–VIII · stages 71–97",
        record: "Invoice audited · approved · reconciled",
      },
    ],
  },

  video: {
    kicker: "A smaller footprint starts with a fuller truck",
    title: "Every kilometre should count.",
    body: "An empty return is a missed connection. Backhaul matching brings available capacity and nearby freight together, making better use of the journeys already happening.",
    cta: "Try the backhaul simulator",
    play: "Play video",
    pause: "Pause video",
    playLabel: "Play background video",
    pauseLabel: "Pause background video",
    stat: "20–30%",
    statBody: "of heavy goods vehicle kilometres in European road freight are driven empty, according to the TrustedTrucks backhaul requirements analysis.",
    credit: "Video: A40 motorway, Ruhr area",
  },

  // Customer testimonials: FICTIONAL demo content; portraits are AI-generated people who do not exist.
  stories: {
    featuredAlt: "Portrait of Marek Nowak beside his lorry (fictional, AI-generated)",
    videoNote: "Video testimonial placement (demo)",
    videoTitle: "Marek’s story · 2:14",
    kicker: "Testimonials · behind every shipment is a person",
    rated: "Rated 5 out of 5",
    stars: "5 out of 5 stars",
    quote: "“We used to wait ten days for paperwork before we could send an invoice. Now it goes out the same afternoon.”",
    featuredRole: "Owner-operator · Nowak Transport, Poznań",
    featuredMetric: "days from delivery to invoice",
    title: "What truckers, shippers and partners say",
    hint: "Hover or tap a face to read their story.",
    demo: "Demo content: fictional people and companies; portraits are AI-generated.",
    sliderLabel: "Testimonials (demo)",
    portraitAlt: "Portrait of {name} (fictional, AI-generated)",
    items: [
      {
        tag: "Driver",
        headline: "“My truck finally comes home loaded.”",
        quote: "I drive Hamburg to Munich four times a week. The way back used to be empty more often than not. Now backhaul matching finds a load that fits my trailer on most trips.",
        name: "Tomasz Wiśniewski",
        role: "Driver · Nordhafen Logistik",
        portrait: "tomasz" as Portrait,
        metric: { value: "4 of 5", label: "return trips now loaded" },
      },
      {
        tag: "Forwarder",
        headline: "“Six carriers. One record.”",
        quote: "One customer, six carriers, weekly loads to Milan. I stopped rebuilding the same shipment in email, a spreadsheet and our TMS. Everyone works from the same agreement.",
        name: "Claire Dubois",
        role: "Operations lead · Valmont Freight, Lyon",
        portrait: "claire" as Portrait,
        metric: { value: "−5 h", label: "admin per week" },
      },
      {
        tag: "Family business",
        headline: "“Dad can see every delivery now.”",
        quote: "Eleven trucks, run from the room above the workshop. My father still checks every delivery himself. Now he sees them all in one place, and the paperwork is on time.",
        name: "Aylin Yılmaz",
        role: "Co-owner · Yılmaz Transport",
        portrait: "aylin" as Portrait,
        metric: { value: "11", label: "trucks on one record" },
      },
      {
        tag: "Finance partner",
        headline: "“Receivables decided in hours.”",
        quote: "We finance receivables, so evidence is everything. Seeing the delivery acceptance behind each invoice, within the scope we are granted, changed how fast we can fund carriers.",
        name: "Henrik Vogel",
        role: "Head of receivables · Lumen Trade Finance",
        portrait: "henrik" as Portrait,
        metric: { value: "48h → 4h", label: "funding decision" },
      },
      {
        tag: "Fleet manager",
        headline: "“Fewer empty kilometres.”",
        quote: "We publish return capacity on every Duisburg run. The network looks for freight that fits the vehicle and the corridor, and our drivers spend less time driving air.",
        name: "Sofia Brandt",
        role: "Fleet manager · Ostwind Cargo, Hamburg",
        portrait: "sofia" as Portrait,
        metric: { value: "−38%", label: "empty return kilometres" },
      },
      {
        tag: "Owner-operator",
        headline: "“Paid the same week.”",
        quote: "Three trucks, and I am also the dispatcher and the accounts department. Accepted proof of delivery goes straight into the invoice. I get paid days earlier.",
        name: "Marek Nowak",
        role: "Owner · Nowak Transport, Poznań",
        portrait: "marek" as Portrait,
        metric: { value: "10 → 0", label: "days from delivery to invoice" },
      },
    ],
  },

  scenic: { label: "A white truck on a mountain road" },

  diagram: {
    desc: "Five stacked layers of the TrustedTrucks foundation, from top to bottom: experience, services, events, records and commitments.",
    caption: "The permissioned foundation: complexity underneath, continuity above.",
    kicker: "Platform architecture",
    title: "Four tiers. One acting capacity at a time.",
    link: "Explore command centres and tiers",
  },

  trust: {
    kicker: "Trust and transparency",
    title: "Trust isn’t a promise. *It’s a shared record.*",
    body: "Your data is shared by contract and purpose, not by default, and you can export all of it and take your record with you. A signal is an observation; acceptance is a decision. ‘Delivered’ never quietly decides everything.",
    evidenceTitle: "How a document becomes evidence",
    evidence: [
      { name: "Working record", body: "Drafts and submissions can evolve." },
      { name: "Authorised promotion", body: "Admissibility and scope are evaluated." },
      { name: "Retained evidence", body: "History and cryptographic commitments are preserved." },
    ],
    principlesTitle: "Five principles",
  },

  // Demo team: FICTIONAL people (AI-generated group photo).
  team: {
    title: "The people behind the network.",
    body: "Dispatchers, engineers and finance people who have worked the road themselves. Point at anyone to meet them.",
    demo: "Demo team: fictional people; AI-generated photo.",
    photoAlt: "The TrustedTrucks demo team: six fictional colleagues standing in an office overlooking a truck depot (AI-generated)",
    members: [
      { name: "Lena Hartmann", role: "Head of Network Operations", bio: "Fifteen years running European road freight desks." },
      { name: "Jonas Becker", role: "Carrier Success Lead", bio: "Former dispatcher; onboards owner-operators and small fleets." },
      { name: "Elif Kaya", role: "Product Lead, Payments", bio: "Builds the path from accepted delivery to settled invoice." },
      { name: "Pieter de Vries", role: "Carbon & Reporting", bio: "ISO 14083 and GLEC methodology, kept beside the numbers." },
      { name: "Nadia Petrova", role: "Shipper Partnerships", bio: "Works with cargo owners on structured freight sourcing." },
      { name: "Luca Romano", role: "Platform Engineering", bio: "Keeps the permissioned foundation running quietly." },
    ],
  },

  partners: { title: "Moving with TrustedTrucks", demo: "Demo partners: fictional companies." },

  faqSplit: { still: "Still have questions?", kicker: "Questions", title: "The details matter.", all: "See all 25 questions" },

  finalCta: {
    kicker: "The road ahead",
    title: "The next chapter of European freight is connected.",
    join: "Join the TrustedTrucks network",
    signIn: "Already connected? Sign in",
    simulators: "Try the simulators first",
  },

  // ---------- Shared reference content ----------
  tiers: [
    {
      code: "PT-0",
      name: "The platform",
      short: "Platform",
      headline: "A foundation. Not a counterparty.",
      body: "Infrastructure, key custody and platform governance sit in a separate operator capacity. Operating the network does not grant authority over a participant’s commercial agreements.",
      tags: ["Platform operation", "Governed changes", "Bounded protective controls"],
    },
    {
      code: "PT-1",
      name: "The organisation",
      short: "Organisation",
      headline: "A business. Its own boundary.",
      body: "The legal entity is the company tenant. Corporate agreements, records, engagements and custody belong to that organisation and its scoped authority model.",
      tags: ["Legal-entity identity", "Corporate agreements", "Company custody"],
    },
    {
      code: "PT-2",
      name: "The person",
      short: "Person",
      headline: "One identity. Explicit capacity.",
      body: "People act personally as PT2RU or for a company as PT2MU through a current engagement and authority chain. Each consequential action has one acting capacity.",
      tags: ["Personal identity", "Bounded delegation", "Separate engagements"],
    },
    {
      code: "PT-3",
      name: "The specialist",
      short: "Specialist",
      headline: "A purpose. A defined scope.",
      body: "External audit, regulatory disclosure, investor reporting and ecosystem services use purpose-bound access. A title or token holding does not create default access to freight evidence.",
      tags: ["Explicit purpose", "Scoped resources", "Time-bound access"],
    },
  ],

  invariant: "No role, title or token holding implies authority outside its tier.",

  foundationLayers: [
    { name: "Experience", role: "Commercial workflows", detail: "Freight, participants, evidence and finance." },
    { name: "Services", role: "Context & decisions", detail: "Identity, agreements, permissions and business rules." },
    { name: "Events", role: "Ordered information", detail: "Domain event streams, schema validation and replay context." },
    { name: "Records", role: "Operational memory", detail: "PostgreSQL records and off-chain document storage." },
    { name: "Commitments", role: "Permissioned ledger", detail: "Cryptographic commitments and governed contract execution." },
  ],

  infrastructure: ["GoQuorum / RAFT", "Kafka", "PostgreSQL", "Content-addressed documents", "Role-based access"],

  platformTiers: {
    label: "Participant tiers",
    kicker: "Platform architecture",
    title: "Four tiers. Everyone acts in one clear capacity.",
    body: "A shared network works when everyone knows the capacity in which they are acting, so authority never leaks from one tier to another.",
    invariantLabel: "The universal invariant",
    profiles: "See all 17 business profiles",
    techTitle: "For technical readers: what sits underneath",
    techBody: "Cryptographic commitments connect digital records to their evidence; legal authority and contractual acceptance are evaluated separately.",
    platformLink: "Read the platform page",
  },

  principles: [
    { name: "Governance", line: "Consequential changes need an accountable route.", detail: "Decisions retain their source, rule version and the evidence supporting them." },
    { name: "Sovereignty", line: "A shared network preserves individual boundaries.", detail: "Contract participants and delegates receive the information necessary for their scoped purpose." },
    { name: "Anti-extraction", line: "Participation should not surrender control.", detail: "Commercial data and economic participation remain subject to explicit rights and boundaries." },
    { name: "Due process", line: "Exceptions deserve an answer, not a hidden overwrite.", detail: "Challenges, reviews and historical evidence remain visible within the authorised record." },
    { name: "Portability", line: "The record should be able to move with you.", detail: "Data export and replayable context are part of the lifecycle architecture." },
  ],

  lifecycle: [
    { phase: "0", stages: "00–10", title: "Know the participants.", body: "Identity, business verification and capability qualification create the starting context for a commercial relationship.", tags: ["KYC / KYB", "Beneficial ownership", "Carrier qualification"] },
    { phase: "I", stages: "11–25", title: "Agree the journey.", body: "Freight requirements, bids and carrier verification lead into the agreement. Finance, insurance and document-sharing permissions are bound to that context.", tags: ["RFQ & bids", "Agreement execution", "Route & stop booking"] },
    { phase: "II", stages: "26–35", title: "Prepare every handover.", body: "Plan the load, stage the warehouse and bring export documents, security requirements and the carbon baseline into view before departure.", tags: ["Load sequencing", "Export clearance", "Carbon baseline"] },
    { phase: "III", stages: "36–55", title: "Keep movement in context.", body: "Pickup, transit, backhaul opportunities, border crossings and exceptions connect to the same journey. Observations inform the record; they do not automatically decide acceptance.", tags: ["Transit monitoring", "Route recovery", "MRV data collection"] },
    { phase: "IV", stages: "56–65", title: "Arrival needs an answer.", body: "Capture delivery evidence and let the authorised counterparty determine acceptance under the agreement. Rejection, redelivery and disputes keep their own states.", tags: ["Proof of delivery", "Counterparty review", "Dispute context"] },
    { phase: "V", stages: "66–70", title: "Resolve the obligations.", body: "Evaluate what the contract required and what the evidence supports. Satisfaction, breach and consequence rules provide the basis for the next financial step.", tags: ["Obligation assessment", "Consequence rules", "Finance reconciliation"] },
    { phase: "VI", stages: "71–83", title: "Establish the entitlement.", body: "Bring base freight, detention, demurrage and accessorial adjustments into the commercial position. Carbon and claims branches activate only where applicable.", tags: ["Freight entitlement", "Economic adjustments", "Claims resolution"] },
    { phase: "VII", stages: "84–91", title: "Construct the financial record.", body: "Publish the entitlement ledger, construct and audit the invoice, then finalise the receivable. Assignment, factoring and netting sit downstream of that record.", tags: ["Invoice audit", "Receivable assignment", "Settlement instructions"] },
    { phase: "VIII", stages: "92–97", title: "Approve. Pay. Reconcile.", body: "Validate the settlement, obtain the required corporate approval and reconcile execution. Payment instructions and confirmations remain distinct events.", tags: ["Settlement validation", "Corporate approval", "Payment reconciliation"] },
    { phase: "IX", stages: "98–104", title: "Close with a record that lasts.", body: "Finality, applicable carbon transfer, data export and the governance archive bring the lifecycle to a durable close, preserving the evidence behind it.", tags: ["Composite finality", "Data portability", "Immutable archive"] },
  ],

  faq: {
    basics: [
      { q: "What is TrustedTrucks?", a: "TrustedTrucks is the digital infrastructure for European freight: one permissioned network where shippers, carriers and forwarders work from the first quotation to the final proof of delivery and payment, with shared visibility, verified evidence, invoicing and carbon accounting." },
      { q: "Who operates TrustedTrucks?", a: "TrustedTrucks is operated by Konfid.io GmbH, Ulmenallee 16, 14050 Berlin, Germany. The operator runs the infrastructure and nothing else: it does not ship freight, run trucks, broker loads or bid on requests, so the platform is not your competitor." },
      { q: "Who is TrustedTrucks for?", a: "Shippers, carriers, forwarders and the wider freight ecosystem. The network describes 17 business profiles, including logistics agencies, importers and exporters, trade finance, leasing and factoring providers, insurers and customs brokers. It is built for SMEs: owner-operators, small fleets and regional forwarders, not only the largest players." },
      { q: "Is TrustedTrucks a load board or a freight broker?", a: "No. It is a permissioned network that keeps the request, the agreement, the journey, the proof of delivery and the invoice of a shipment in one connected record, so nobody re-keys the same shipment into five systems." },
      { q: "Is there a TrustedTrucks app?", a: "Yes. TrustedTrucks for Android is on Google Play for forwarders and carriers: post loads, compare and send quotes, accept orders, approve proof of delivery, confirm invoices and follow every shipment." },
      { q: "Which freight modes does TrustedTrucks support?", a: "Road freight (FTL, LTL, part truckload and groupage) is the most complete today. Ocean, air, rail, intermodal and courier and express can be selected in the same request format; the ocean and air detail is on the roadmap." },
      { q: "Who owns the data on TrustedTrucks?", a: "You do. Information is shared by contract and purpose, not by default. You can export all of your data and take your record with you." },
      { q: "How do carriers get paid?", a: "Accepted delivery evidence feeds the entitlement and the invoice directly. The invoice is constructed and audited against the entitlement, approved through the company's signing route, and payment execution, bank confirmation and reconciliation are kept as distinct events." },
      { q: "What is backhaul matching?", a: "As a vehicle approaches its delivery point, open requests nearby are checked against its equipment profile. Where no direct return exists, a three-point itinerary is considered within EU driver rest-time rules, and the empty kilometres avoided are quantified on a GLEC Framework basis." },
      { q: "How are freight emissions calculated?", a: "Emissions reporting follows ISO 14083 and the GLEC Framework, with the activity data and the method kept beside the result, so a footprint can be accounted for from the order estimate to the proof-of-delivery actuals." },
      { q: "Can factoring and trade finance providers use TrustedTrucks?", a: "Yes. A finalised invoice carries its delivery evidence, so factoring and trade finance providers can work from it within a scope the participant grants." },
      { q: "What are PT-0, PT-1, PT-2 and PT-3?", a: "They are the participant tiers. PT-0 is the internal platform tier, PT-1 an organisation, PT-2 a person working through an explicit engagement and role, and PT-3 purpose-bound specialist access. No role, title or token holding implies authority outside its tier." },
      { q: "Are the simulators live data?", a: "No. The simulators show quotations, track and trace, payments, carbon audits, backhaul matching, fleet planning and business networking on synthetic data." },
      { q: "How do I join or get help?", a: "Register your organisation from the join link on any page. For help, open a request on the support page or write to support@trustedtrucks.com." },
    ],
    network: [
      { q: "Is TrustedTrucks just a freight marketplace?", a: "The platform context extends beyond freight discovery to participant scope, execution, evidence, financial construction, carbon reporting and governed records." },
      { q: "Are all 17 profiles the same type of participant?", a: "No. Business profiles describe the ecosystem. PT-1 companies, PT-2 people and purpose-bound PT-3 capacities have separate boundaries. Investor and token participation do not automatically grant commercial authority." },
      { q: "Does telemetry automatically approve a delivery?", a: "No. An observation can support evidence. Evidence admission, delivery acceptance, dispute, settlement hold and anchoring are separately governed states." },
      { q: "Does holding a token give access to freight data?", a: "No. Spending euros or TTRUX does not buy governance weight, and a GOTTT holding does not create commercial authority, signing rights or access to another participant’s records." },
      { q: "Does blockchain replace the transport agreement?", a: "No. The agreement and its applicable authority remain the commercial context. Ledger commitments preserve digital records; they do not independently create legal standing." },
      { q: "Are the visual examples live operational data?", a: "No. The map, routes, instruments, state previews, curves and hashes on this page are illustrative explanations of the architecture." },
    ],
    command: [
      { q: "Is there one Command Centre for everyone?", a: "The network has different command centres for different responsibilities. Companies oversee their commercial operations; individuals work in personal or delegated capacities; connected services operate within an assigned remit. The internal platform command centre supports the foundation beneath them." },
      { q: "What is PT0’s place in this architecture?", a: "PT0 is the internal platform tier: infrastructure, security, key custody and platform governance. It supports the network’s operation and is separate from the participant command centres. It is not a commercial workspace or a public board-member offering." },
      { q: "How are company and individual authority different?", a: "A PT1 company holds organisation-level authority. A PT2 person performs company work through an explicit engagement and role. Personal participation alone does not grant the authority to create freight commitments or approve company payments." },
      { q: "What do connected service command centres cover?", a: "PT3 surfaces bring connected field-system context and specialist ecosystem work into view, including technical services, data stewardship, carbon evidence and assurance. The information and actions available depend on the service’s assigned scope." },
      { q: "Can different command centres share a record?", a: "Authorised participants can contribute to a shared commercial context while retaining separate responsibilities. Sharing a record does not mean every participant can see all data or perform every action." },
    ],
  },

  // ---------- Pages ----------
  faqPage: {
    meta: {
      title: "Questions and answers",
      description: "What TrustedTrucks is, who it is for, freight modes, data ownership, carrier payment, backhaul matching, carbon accounting and participant tiers.",
    },
    crumb: "FAQ",
    eyebrow: "25 answers",
    title: "Questions, answered.",
    intro: "Answers as published on trustedtrucks.com. Still unsure? Write to {email}.",
    groups: { basics: "The basics", network: "The network", command: "Command centres" },
  },

  about: {
    meta: {
      title: "About TrustedTrucks",
      description: "TrustedTrucks is operated by Konfid.io GmbH in Berlin. The operator runs the infrastructure and nothing else: it does not ship freight, run trucks, broker loads or bid on requests.",
    },
    crumb: "About",
    eyebrow: "Operated from Berlin",
    title: "Infrastructure, and nothing else.",
    intro: "TrustedTrucks is operated by {operator}. The operator runs the infrastructure. It does not ship freight, run trucks, broker loads or bid on requests, so the platform is not your competitor.",
    smeTitle: "Built for the many. Not only the largest.",
    sme: "Small and medium-sized operators make up most of this industry: owner-operators, small fleets, regional forwarders. They create operational, data and environmental value, and today they capture very little of it.",
    smeRule: "A design rule of the architecture: every mechanism must trace to at least one commercial outcome for an SME. If it cannot answer “how does this help an SME?”, it should not exist.",
    rulesTitle: "Rules that give the network its shape.",
    companyTitle: "Company details",
    operator: "Operator",
    address: "Address",
    register: "Register",
    support: "Support",
    imprint: "Full imprint on trustedtrucks.com",
  },

  credits: {
    meta: {
      title: "Media credits",
      description: "Sources, authors and licences for every photograph and dataset used in this redesign concept.",
    },
    crumb: "Media credits",
    eyebrow: "Asset register",
    title: "Where every image comes from.",
    intro: "Wikimedia Commons photographs are used under Creative Commons licences. HelioTrax images are AI-generated media from heliotrax.com, used for this demo only; reuse permission is not confirmed. Maps and diagrams are original.",
    listLabel: "Photographs",
    source: "Original source",
    mapLabel: "Map data",
    // {link} = “Natural Earth”
    map: "Coastlines and borders from {link} (public domain), 1:50m, via the world-atlas package. Corridors, markers and diagrams are original and illustrative.",
    videoLabel: "Video",
    // {source} = “Wikimedia Commons”, {licence} = “CC BY 3.0”
    video: "“Motorway A40 – on bridge above the traffic” by Kathinka Engels, {source}, {licence}. Downloaded with its 480p and 360p transcodes; shown with a colour overlay.",
    peopleLabel: "People",
    people: "Testimonial portraits and the team photo are AI-generated images of people who do not exist (Figma AI, 27 Nov 2026). People, companies, partners and quotes on this demo are fictional.",
    brandLabel: "Brand",
    brand: "The TrustedTrucks name, mark and colour values are those of the official website and belong to their owner.",
  },

  howItWorks: {
    meta: {
      title: "How It Works: the freight lifecycle, quotation to payment",
      description: "Freight discovery, quotations and agreements, execution and tracking, proof of delivery, invoicing and payment: the TrustedTrucks lifecycle in ten phases and 105 stages.",
    },
    crumb: "How It Works",
    eyebrow: "Stages 00–104 · ten phases",
    title: "Delivery is a moment. The lifecycle is bigger.",
    intro: "A freight journey starts before the truck is booked and ends long after it arrives. TrustedTrucks keeps every step attached to the same agreement and the same record.",
    phasesTitle: "The full lifecycle, phase by phase.",
    phasesBody: "This is the architecture as TrustedTrucks defines it. Stages are activated by the agreement, so not every shipment passes through every branch.",
    stages: "Stages {n}",
    rehearseTitle: "Rehearse it before you join",
    rehearseBody: "The official simulators play each part of the lifecycle on synthetic data. They don’t create real orders, payments, tokens or certificates.",
    sims: { rfq: "RFQ creator", payment: "Payment settlement", backhaul: "Backhaul matching", carbon: "Carbon audit" },
  },

  insights: {
    meta: {
      title: "Insights: technical documentation and resources",
      description: "Published TrustedTrucks resources on carbon accounting, ledger reconciliation, compliance boundaries and role-based access, plus the 67-term glossary.",
    },
    crumb: "Insights",
    eyebrow: "Resources · on trustedtrucks.com",
    title: "Go deeper.",
    intro: "Technical documentation TrustedTrucks has published. These open on the official site, which remains the source of truth.",
    listLabel: "Resources",
    newTab: "(opens trustedtrucks.com in a new tab)",
    glossary: "The glossary: 67 canonical terms, each traced to its source",
    // Same order as the links in app/[lang]/insights/page.tsx. Titles are the English document names.
    resources: [
      {
        area: "Carbon",
        title: "ZZ Carbon Engine Integration",
        summary: "How TrustedTrucks logistics data moves into the ZZ Carbon Registry for measurement, reporting and verification, and how carbon asset classes are kept separate.",
      },
      {
        area: "Compliance & governance",
        title: "Yellow Paper Executive Specification (TT-YELLOW-001)",
        summary: "The executive thesis, identity model and regulatory boundaries: KYC/KYB-verified B2B participants only, and fiat settlement through licensed payment-provider banking APIs.",
      },
      {
        area: "Blockchain & consensus",
        title: "RAFT Transaction Reconciliation Engine",
        summary: "The correctness subsystem that detects and repairs divergence between local command state, the transactional outbox, the indexer and committed ledger state.",
      },
      {
        area: "Security & access",
        title: "Role Profile: Shipper",
        summary: "Access controls and operational scope for the shipper role: organisation-level and delegated tiers, with access isolated to the company’s own data.",
      },
    ],
  },

  networkPage: {
    meta: {
      title: "The Network: 17 business profiles",
      description: "Shippers, carriers, forwarders and the wider European freight ecosystem: trade finance, factoring, leasing, insurers and customs brokers, connected in one permissioned network.",
    },
    crumb: "The Network",
    eyebrow: "17 business profiles",
    title: "The whole industry, in the same frame.",
    intro: "More than shippers, carriers and forwarders: an ecosystem that connects the organisations, specialists and economic relationships behind the journey.",
    listLabel: "Business profiles by group",
    groups: [
      { id: "movement" as ProfileGroup, name: "Movement", line: "The companies that plan and physically move the freight." },
      { id: "trade" as ProfileGroup, name: "Trade", line: "The cargo owners, on both sides of the border." },
      { id: "capital" as ProfileGroup, name: "Capital", line: "The finance, leasing and insurance around the journey." },
      { id: "specialists" as ProfileGroup, name: "Specialists", line: "Customs, systems and investor participation, each with a defined scope." },
    ],
    // Listed in group order; the page numbers them 01–17 in this order.
    profiles: [
      { name: "Forwarder", line: "Orchestrate the journey.", group: "movement" as ProfileGroup },
      { name: "Carrier", line: "Move freight. Carry the context.", group: "movement" as ProfileGroup },
      { name: "Forwarder & Carrier", line: "Coordinate and execute.", group: "movement" as ProfileGroup },
      { name: "Logistics Agency", line: "Make the local connection.", group: "movement" as ProfileGroup },
      { name: "Regional Shipper", line: "Your cargo. A clearer corridor.", group: "trade" as ProfileGroup },
      { name: "International Shipper", line: "Think beyond the border.", group: "trade" as ProfileGroup },
      { name: "Importer", line: "Bring the inbound picture together.", group: "trade" as ProfileGroup },
      { name: "Exporter", line: "Start the journey with clarity.", group: "trade" as ProfileGroup },
      { name: "Importer & Exporter", line: "Two directions. Explicit roles.", group: "trade" as ProfileGroup },
      { name: "Trade Finance Provider", line: "Finance with freight in view.", group: "capital" as ProfileGroup },
      { name: "Leasing Provider", line: "Put assets into motion.", group: "capital" as ProfileGroup },
      { name: "Factoring Service Provider", line: "Connect receivables to reality.", group: "capital" as ProfileGroup },
      { name: "Insurer", line: "Understand the risk. Preserve the facts.", group: "capital" as ProfileGroup },
      { name: "Customs Broker", line: "Make crossing possible.", group: "specialists" as ProfileGroup },
      { name: "Venture Capitalist / Shareholder", line: "See the business in context.", group: "specialists" as ProfileGroup },
      { name: "IT Professional", line: "Connect systems responsibly.", group: "specialists" as ProfileGroup },
      { name: "Token Purchaser / Seller", line: "Participate with clear boundaries.", group: "specialists" as ProfileGroup },
    ],
    note: "Business profiles describe participation. Company authority, personal identity and purpose-bound external access follow separate participant capacities (PT-1, PT-2 and PT-3). Investor and token participation do not automatically grant commercial authority.",
  },

  platform: {
    meta: {
      title: "Platform: command centres, permissions and participant tiers",
      description: "How TrustedTrucks separates company authority, delegated work and connected services: PT-0 to PT-3, command centres, data ownership and a permissioned foundation.",
    },
    crumb: "Platform",
    eyebrow: "Command centres · PT-0 / PT-1 / PT-2 / PT-3",
    title: "One network. A command centre for every responsibility.",
    intro: "For the companies making decisions, the people doing the work and the services connecting it all, with clear boundaries around who can do what.",
    ccEyebrow: "PT1 · Company command centre",
    ccTitle: "The business, in your control.",
    ccBody: "An organisation-wide view of freight, finance, people and evidence. Each company works within its own commercial authority and registered capabilities. The modules available depend on the organisation’s profile and the signed-in user’s permissions.",
    modules: [
      { name: "Freight operations", detail: "Requests, quotations and transport orders" },
      { name: "Treasury & finance", detail: "Company wallets, invoices and approval queues" },
      { name: "People & access", detail: "Team engagements and delegated responsibilities" },
      { name: "Evidence & review", detail: "Delivery records, exceptions and audit history" },
    ],
    modulesNote: "Company authority stays with the organisation. A personal wallet is a separate context.",
    controlsTitle: "Connected by design. Bounded by authority.",
    controlLabel: "Control / {n}",
    controls: [
      { title: "Identity before action.", body: "The person, organisation or service behind an action is identified. Its acting capacity remains part of the context." },
      { title: "Scope before access.", body: "The workspace follows the active role, organisation and assignment. Participation in the network does not grant universal access." },
      { title: "Approval before consequence.", body: "Consequential decisions follow their applicable approval policy. Creating an action and approving it can be separate responsibilities." },
      { title: "Context after every action.", body: "Agreements, acting capacity and supporting evidence stay connected, so authorised reviewers can understand what happened and why." },
    ],
    pt0: "PT0, the internal platform tier, oversees infrastructure, security, custody and platform governance. It supports the network and stays separate from participant work.",
    faqTitle: "Questions about command centres",
    faqLink: "Official Command Centre page",
  },
};

export type Dictionary = typeof en;
