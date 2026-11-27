// Homepage narrative. Capability statements paraphrase https://www.trustedtrucks.com/ (sections 01–15) and /faq;
// anything not on the official site is marked as illustrative where it is rendered.
// NOTE: nothing below is currently rendered. The live homepage text is in src/i18n/dictionaries/en.ts.

export const problemMoments = [
  { time: "Tue 09:12", text: "The rate is agreed on a phone call. The terms live in one person’s inbox." },
  { time: "Wed 14:05", text: "The load is delivered. The signed CMR is a photo on the driver’s phone." },
  { time: "Thu 16:40", text: "Accounts can’t invoice until the paperwork arrives. Nobody is sure who has it." },
  { time: "Fri 18:30", text: "The truck drives home empty. A load two exits away needed exactly that trailer." },
] as const;

// Verbatim from the official “structural gap” block.
export const structuralGap = [
  ["They deliver the freight,", "but are price-takers."],
  ["They generate the data,", "but the platform keeps it."],
  ["They cut the emissions,", "but cannot account for them."],
] as const;

export const layers = [
  { name: "Freight", outcome: "Move freight", body: "Find work, quote on structured requests and execute against a clear agreement." },
  { name: "Trust", outcome: "Reduce risk", body: "Exceptions, claims and disputes keep their own states and evidence, instead of collapsing into one ‘delivered’ flag." },
  { name: "Finance", outcome: "Get paid faster", body: "Delivery acceptance flows into entitlement, invoice, approval and payment." },
  { name: "Carbon", outcome: "Manage carbon", body: "Activity data and methodology stay attached, so a footprint can be accounted for." },
] as const;

export type AudienceId = "shippers" | "carriers" | "forwarders" | "partners";
export const audiences: {
  id: AudienceId;
  label: string;
  line: string;
  body: string;
  points: string[];
}[] = [
  {
    id: "carriers",
    label: "Carriers",
    line: "Your truck works hard. Your business should work smarter.",
    body: "Quote on structured requests, execute against a clear agreement and get paid on accepted evidence rather than on chasing.",
    points: [
      "Accepted delivery evidence feeds the invoice directly",
      "Backhaul matching looks for freight that fits your vehicle and corridor home",
      "A verifiable track record that belongs to your company",
      "Android app for quotes, orders, proof of delivery and invoices",
    ],
  },
  {
    id: "shippers",
    label: "Shippers",
    line: "Know where your freight is. Know what happens next.",
    body: "Connect transport requirements, carrier quotations and delivery evidence, and keep a clearer view of your freight and its carbon footprint.",
    points: ["Structured freight sourcing", "Shipment and delivery visibility", "Scope 3 carbon context, ISO 14083 and GLEC-based"],
  },
  {
    id: "forwarders",
    label: "Forwarders",
    line: "Less chasing. More coordination. One connected journey.",
    body: "Turn a transport requirement into a coordinated network of carriers, quotations and agreed milestones.",
    points: ["Freight requests and carrier selection", "Transport agreements with agreed milestones", "Paid on evidence, the same as your carriers"],
  },
  {
    id: "partners",
    label: "Ecosystem partners",
    line: "Better commercial context starts with better evidence.",
    body: "Factoring and trade finance providers, insurers, leasing providers and customs brokers work from the record itself, within the scope a participant grants.",
    points: [
      "A finalised invoice carries its delivery evidence",
      "Claims and disputes keep their own states and evidence",
      "Purpose-bound, time-bound PT-3 access, never default access",
    ],
  },
];

// Illustrative composites. Rendered with an explicit label; no names, no quotes.
export const stories = [
  {
    role: "The owner-operator",
    place: "Outside Poznań",
    scene: "One truck. The driver is also the owner, the dispatcher and the accounts department. Friday’s load to Duisburg pays. The drive home, so far, doesn’t.",
    fit: "Backhaul matching publishes the return capacity and looks for freight that fits the vehicle and the corridor.",
  },
  {
    role: "The family fleet",
    place: "Eleven trucks, second generation",
    scene: "The office is the room above the workshop. Invoices go out once the paperwork has come back, which is sometimes ten days after the delivery.",
    fit: "Accepted delivery evidence feeds the entitlement and the invoice directly.",
  },
  {
    role: "The regional forwarder",
    place: "Lyon, weekly loads to Milan",
    scene: "Six carriers for one customer, coordinated across email, phone and a shared spreadsheet that is always slightly out of date.",
    fit: "One record from request to invoice, shared on the terms of each agreement.",
  },
] as const;

// The official “Eight reasons”, verbatim headings and bodies.
export const reasons = [
  { title: "One record, quotation to payment", body: "The request, the agreement, the journey, the proof of delivery and the invoice stay connected, so nobody re-keys the same shipment into five systems.", tag: "Everyone" },
  { title: "Your data stays yours", body: "Information is shared by contract and purpose, not by default. You can export all of your data and take your record with you.", tag: "Data sovereignty" },
  { title: "Paid on evidence, not on chasing", body: "Accepted delivery evidence feeds the entitlement and the invoice directly, which shortens the distance between arriving and being paid.", tag: "Carriers · Forwarders" },
  { title: "A fuller truck on the way home", body: "Backhaul matching looks for freight that fits your vehicle and corridor, turning an empty return leg into a paid one.", tag: "Carriers" },
  { title: "Carbon you can actually account for", body: "Emissions reporting follows ISO 14083 and the GLEC Framework, with the activity data and method kept beside the result.", tag: "Shippers · Carriers" },
  { title: "Finance that can see the freight", body: "Factoring and trade finance providers work from a finalised invoice and its delivery evidence, within a scope you grant.", tag: "Capital" },
  { title: "A real say in the rules", body: "Governance weight follows the square root of a holding, and SME carriers carry a higher multiplier, so scale alone cannot decide.", tag: "Governance" },
  { title: "The platform is not your competitor", body: "The operator runs the infrastructure and nothing else. It does not ship freight, run trucks, broker loads or bid on requests.", tag: "Neutrality" },
] as const;

