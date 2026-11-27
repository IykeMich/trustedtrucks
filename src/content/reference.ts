// Official facts reused across pages. Wording is kept close to the source on purpose.
// Sources (fetched 27 Nov 2026): https://www.trustedtrucks.com/ sections 06–09, 16–18; /faq; /command-center.

export const architectureFacts = [
  { value: "17", label: "business profiles", note: "From carriers and shippers to finance and customs." },
  { value: "04", label: "participant tiers", note: "Platform, company, person and specialist." },
  { value: "105", label: "lifecycle stages", note: "Defined in the architecture, activated by the agreement." },
  { value: "06", label: "data domains", note: "Location, cargo, vehicle, workflow, security and health." },
] as const;

export const tiers = [
  {
    code: "PT-0",
    name: "The platform",
    headline: "A foundation. Not a counterparty.",
    body: "Infrastructure, key custody and platform governance sit in a separate operator capacity. Operating the network does not grant authority over a participant’s commercial agreements.",
    tags: ["Platform operation", "Governed changes", "Bounded protective controls"],
  },
  {
    code: "PT-1",
    name: "The organisation",
    headline: "A business. Its own boundary.",
    body: "The legal entity is the company tenant. Corporate agreements, records, engagements and custody belong to that organisation and its scoped authority model.",
    tags: ["Legal-entity identity", "Corporate agreements", "Company custody"],
  },
  {
    code: "PT-2",
    name: "The person",
    headline: "One identity. Explicit capacity.",
    body: "People act personally as PT2RU or for a company as PT2MU through a current engagement and authority chain. Each consequential action has one acting capacity.",
    tags: ["Personal identity", "Bounded delegation", "Separate engagements"],
  },
  {
    code: "PT-3",
    name: "The specialist",
    headline: "A purpose. A defined scope.",
    body: "External audit, regulatory disclosure, investor reporting and ecosystem services use purpose-bound access. A title or token holding does not create default access to freight evidence.",
    tags: ["Explicit purpose", "Scoped resources", "Time-bound access"],
  },
] as const;

export const invariant = "No role, title or token holding implies authority outside its tier.";

export const foundationLayers = [
  { name: "Experience", role: "Commercial workflows", detail: "Freight, participants, evidence and finance." },
  { name: "Services", role: "Context & decisions", detail: "Identity, agreements, permissions and business rules." },
  { name: "Events", role: "Ordered information", detail: "Domain event streams, schema validation and replay context." },
  { name: "Records", role: "Operational memory", detail: "PostgreSQL records and off-chain document storage." },
  { name: "Commitments", role: "Permissioned ledger", detail: "Cryptographic commitments and governed contract execution." },
] as const;

export const infrastructure = ["GoQuorum / RAFT", "Kafka", "PostgreSQL", "Content-addressed documents", "Role-based access"] as const;

export type ProfileGroup = "Movement" | "Trade" | "Capital" | "Specialists";
export const profiles: { name: string; line: string; group: ProfileGroup }[] = [
  { name: "Forwarder", line: "Orchestrate the journey.", group: "Movement" },
  { name: "Carrier", line: "Move freight. Carry the context.", group: "Movement" },
  { name: "Forwarder & Carrier", line: "Coordinate and execute.", group: "Movement" },
  { name: "Logistics Agency", line: "Make the local connection.", group: "Movement" },
  { name: "Regional Shipper", line: "Your cargo. A clearer corridor.", group: "Trade" },
  { name: "International Shipper", line: "Think beyond the border.", group: "Trade" },
  { name: "Importer", line: "Bring the inbound picture together.", group: "Trade" },
  { name: "Exporter", line: "Start the journey with clarity.", group: "Trade" },
  { name: "Importer & Exporter", line: "Two directions. Explicit roles.", group: "Trade" },
  { name: "Trade Finance Provider", line: "Finance with freight in view.", group: "Capital" },
  { name: "Leasing Provider", line: "Put assets into motion.", group: "Capital" },
  { name: "Factoring Service Provider", line: "Connect receivables to reality.", group: "Capital" },
  { name: "Insurer", line: "Understand the risk. Preserve the facts.", group: "Capital" },
  { name: "Customs Broker", line: "Make crossing possible.", group: "Specialists" },
  { name: "Venture Capitalist / Shareholder", line: "See the business in context.", group: "Specialists" },
  { name: "IT Professional", line: "Connect systems responsibly.", group: "Specialists" },
  { name: "Token Purchaser / Seller", line: "Participate with clear boundaries.", group: "Specialists" },
];

export const lifecycle = [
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
] as const;

export const principles = [
  { name: "Governance", line: "Consequential changes need an accountable route.", detail: "Decisions retain their source, rule version and the evidence supporting them." },
  { name: "Sovereignty", line: "A shared network preserves individual boundaries.", detail: "Contract participants and delegates receive the information necessary for their scoped purpose." },
  { name: "Anti-extraction", line: "Participation should not surrender control.", detail: "Commercial data and economic participation remain subject to explicit rights and boundaries." },
  { name: "Due process", line: "Exceptions deserve an answer, not a hidden overwrite.", detail: "Challenges, reviews and historical evidence remain visible within the authorised record." },
  { name: "Portability", line: "The record should be able to move with you.", detail: "Data export and replayable context are part of the lifecycle architecture." },
] as const;

export type Faq = { q: string; a: string };
export const faqBasics: Faq[] = [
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
];

export const faqNetwork: Faq[] = [
  { q: "Is TrustedTrucks just a freight marketplace?", a: "The platform context extends beyond freight discovery to participant scope, execution, evidence, financial construction, carbon reporting and governed records." },
  { q: "Are all 17 profiles the same type of participant?", a: "No. Business profiles describe the ecosystem. PT-1 companies, PT-2 people and purpose-bound PT-3 capacities have separate boundaries. Investor and token participation do not automatically grant commercial authority." },
  { q: "Does telemetry automatically approve a delivery?", a: "No. An observation can support evidence. Evidence admission, delivery acceptance, dispute, settlement hold and anchoring are separately governed states." },
  { q: "Does holding a token give access to freight data?", a: "No. Spending euros or TTRUX does not buy governance weight, and a GOTTT holding does not create commercial authority, signing rights or access to another participant’s records." },
  { q: "Does blockchain replace the transport agreement?", a: "No. The agreement and its applicable authority remain the commercial context. Ledger commitments preserve digital records; they do not independently create legal standing." },
  { q: "Are the visual examples live operational data?", a: "No. The map, routes, instruments, state previews, curves and hashes on this page are illustrative explanations of the architecture." },
];

export const faqCommand: Faq[] = [
  { q: "Is there one Command Centre for everyone?", a: "The network has different command centres for different responsibilities. Companies oversee their commercial operations; individuals work in personal or delegated capacities; connected services operate within an assigned remit. The internal platform command centre supports the foundation beneath them." },
  { q: "What is PT0’s place in this architecture?", a: "PT0 is the internal platform tier: infrastructure, security, key custody and platform governance. It supports the network’s operation and is separate from the participant command centres. It is not a commercial workspace or a public board-member offering." },
  { q: "How are company and individual authority different?", a: "A PT1 company holds organisation-level authority. A PT2 person performs company work through an explicit engagement and role. Personal participation alone does not grant the authority to create freight commitments or approve company payments." },
  { q: "What do connected service command centres cover?", a: "PT3 surfaces bring connected field-system context and specialist ecosystem work into view, including technical services, data stewardship, carbon evidence and assurance. The information and actions available depend on the service’s assigned scope." },
  { q: "Can different command centres share a record?", a: "Authorised participants can contribute to a shared commercial context while retaining separate responsibilities. Sharing a record does not mean every participant can see all data or perform every action." },
];
