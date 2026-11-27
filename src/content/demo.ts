// DEMO CONTENT for the approval presentation (team photo: AI-generated, fictional people), requested by the client.
// Partners, people, quotes and figures here are FICTIONAL placeholders, to be replaced with real
// material before the production site is built.

export const partners = [
  "Nordhafen Logistik",
  "Valmont Freight",
  "Ostwind Cargo",
  "Rhein Spedition",
  "Alpenlinie",
  "Baltica Transport",
  "Lumen Trade Finance",
  "Kessler Assekuranz",
  "Duna Express",
  "Iberia Carga",
] as const;

export type Member = { name: string; role: string; bio: string };
export const team: Member[] = [
  { name: "Lena Hartmann", role: "Head of Network Operations", bio: "Fifteen years running European road freight desks." },
  { name: "Jonas Becker", role: "Carrier Success Lead", bio: "Former dispatcher; onboards owner-operators and small fleets." },
  { name: "Elif Kaya", role: "Product Lead, Payments", bio: "Builds the path from accepted delivery to settled invoice." },
  { name: "Pieter de Vries", role: "Carbon & Reporting", bio: "ISO 14083 and GLEC methodology, kept beside the numbers." },
  { name: "Nadia Petrova", role: "Shipper Partnerships", bio: "Works with cargo owners on structured freight sourcing." },
  { name: "Luca Romano", role: "Platform Engineering", bio: "Keeps the permissioned foundation running quietly." },
];

// Customer testimonials (fictional, demo). Portraits are AI-generated images of people who do not exist
// (Figma AI, generated 27 Nov 2026 for this demo).
export type Story = {
  tag: string;
  headline: string;
  quote: string;
  name: string;
  role: string;
  portrait: "marek" | "tomasz" | "claire" | "aylin" | "henrik" | "sofia";
  metric?: { value: string; label: string };
};
export const stories: Story[] = [
  {
    tag: "Driver",
    headline: "“My truck finally comes home loaded.”",
    quote: "I drive Hamburg to Munich four times a week. The way back used to be empty more often than not. Now backhaul matching finds a load that fits my trailer on most trips.",
    name: "Tomasz Wiśniewski",
    role: "Driver · Nordhafen Logistik",
    portrait: "tomasz",
    metric: { value: "4 of 5", label: "return trips now loaded" },
  },
  {
    tag: "Forwarder",
    headline: "“Six carriers. One record.”",
    quote: "One customer, six carriers, weekly loads to Milan. I stopped rebuilding the same shipment in email, a spreadsheet and our TMS. Everyone works from the same agreement.",
    name: "Claire Dubois",
    role: "Operations lead · Valmont Freight, Lyon",
    portrait: "claire",
    metric: { value: "−5 h", label: "admin per week" },
  },
  {
    tag: "Family business",
    headline: "“Dad can see every delivery now.”",
    quote: "Eleven trucks, run from the room above the workshop. My father still checks every delivery himself. Now he sees them all in one place, and the paperwork is on time.",
    name: "Aylin Yılmaz",
    role: "Co-owner · Yılmaz Transport",
    portrait: "aylin",
    metric: { value: "11", label: "trucks on one record" },
  },
  {
    tag: "Finance partner",
    headline: "“Receivables decided in hours.”",
    quote: "We finance receivables, so evidence is everything. Seeing the delivery acceptance behind each invoice, within the scope we are granted, changed how fast we can fund carriers.",
    name: "Henrik Vogel",
    role: "Head of receivables · Lumen Trade Finance",
    portrait: "henrik",
    metric: { value: "48h → 4h", label: "funding decision" },
  },
  {
    tag: "Fleet manager",
    headline: "“Fewer empty kilometres.”",
    quote: "We publish return capacity on every Duisburg run. The network looks for freight that fits the vehicle and the corridor, and our drivers spend less time driving air.",
    name: "Sofia Brandt",
    role: "Fleet manager · Ostwind Cargo, Hamburg",
    portrait: "sofia",
    metric: { value: "−38%", label: "empty return kilometres" },
  },
  {
    tag: "Owner-operator",
    headline: "“Paid the same week.”",
    quote: "Three trucks, and I am also the dispatcher and the accounts department. Accepted proof of delivery goes straight into the invoice. I get paid days earlier.",
    name: "Marek Nowak",
    role: "Owner · Nowak Transport, Poznań",
    portrait: "marek",
    metric: { value: "10 → 0", label: "days from delivery to invoice" },
  },
];
