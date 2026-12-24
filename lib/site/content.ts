// NYMO Medical Cannabis: site settings, menus, page data and approved copy.
// Copy on the homepage is from the handover brief. Inner pages reuse that copy
// until their own copy arrives (brief: "Copy for the other 14 pages follows separately").

import type { IconName } from "@/components/core/icons";

export type Card = { icon: IconName; t: string; p: string; l: [string, string] };
export type NavItem = [label: string, href: string, desc: string];
export type NavGroup = { id: string; label: string; promo: { title: string; text: string; href: string; cta: string }; items: NavItem[] };
export type MockName = "rx" | "hub" | "mdt" | "repeats" | "cd" | "portal" | "brand" | "ai" | "gp" | "security";
export type InnerPage = {
  slug: string; group: string | null; h1: string; title: string; meta: string; lead: string;
  mock: MockName; step: number;
  section: { h2: string; p: string[]; ticks?: string[]; callout?: string };
  features: number[]; related: string[]; faqs: number[];
};

export const SITE = {
  name: "NYMO Medical Cannabis",
  origin: process.env.NEXT_PUBLIC_SITE_ORIGIN || "https://www.nymocannabis.co.uk", // the WordPress build can set it
  phone: "0330 088 7169",
  tel: "+443300887169",
  email: "", // to be confirmed by NYMO
  login: "https://app.nymoclinic.co.uk/login", // existing NYMO login: brief says URL to be confirmed
  company: "Nymo Health Ltd",
  // Companies House record; the address is also on NYMO's own Neuro policy pages
  companyNo: "16492528",
  address: "The Exchange, 26 Haslucks Green Road, Shirley, B90 2EL",
  year: 2026,
  strap: "Connected software for medical cannabis clinics, prescribers and pharmacies.",
  notice: "NYMO provides software to healthcare organisations. We do not prescribe, supply or give advice about medicines. If you are a patient, please contact your clinic or GP.",
};

export const SUITE: [string, string][] = [
  ["NYMO Clinic", "https://www.nymoclinic.co.uk/"],
  ["NYMO Rx", "https://www.nymorx.com/"],
  ["NYMO PMR", "https://www.nymopmr.co.uk/"],
  ["NYMO PGD", "https://www.nymopgd.co.uk/"],
  ["NYMO Care", "https://www.nymocare.co.uk/"],
];

export const ASSURANCE: string[] = ["Cyber Essentials", "DSP Toolkit", "DTAC", "DCB0129", "Independently penetration tested"];

// Header menu, in the order the brief sets (follows the patient's route)
export const NAV: NavGroup[] = [
  {
    id: "clinic", label: "Clinic",
    promo: { title: "Clinic and pharmacy, working from the same information", text: "Follow a prescription from decision to delivery.", href: "/clinic-management-software/", cta: "See the clinic platform" },
    items: [
      ["Clinic management", "/clinic-management-software/", "Records, booking, forms, video, payments and reporting"],
      ["Patient onboarding", "/patient-onboarding/", "Registration, health forms, ID, consent and screening"],
      ["GP records", "/gp-records/", "Collect and review GP history before a consultation"],
      ["MDT management", "/mdt-management/", "Case lists, shared evidence and recorded decisions"],
      ["AI documentation", "/ai-clinical-documentation/", "Draft notes and letters, approved by your clinicians"],
    ],
  },
  {
    id: "rx", label: "Prescribing and Pharmacy",
    promo: { title: "One record from prescriber to pharmacy", text: "NYMO Clinic, NYMO Rx and NYMO PMR working together.", href: "/pharmacy-integration/", cta: "How the join works" },
    items: [
      ["Prescribing", "/prescribing-software/", "Specialist prescriber workflow, checks and audit trail"],
      ["Repeat prescribing and monitoring", "/repeat-prescribing-monitoring/", "Repeat requests, review dates, follow-up forms and alerts"],
      ["Pharmacy integration", "/pharmacy-integration/", "How clinics and pharmacies share prescriptions and status"],
      ["Dispensing and inventory", "/dispensing-inventory/", "NYMO PMR for stock, batches, expiry and CD records"],
    ],
  },
  {
    id: "pb", label: "Patients and Brand",
    promo: { title: "Launch your clinic under your own brand", text: "Website, onboarding and portal that carry your name.", href: "/white-label-clinic-platform/", cta: "Explore white-label" },
    items: [
      ["Patient portal", "/patient-portal/", "What patients see and do online"],
      ["White-label platforms and websites", "/white-label-clinic-platform/", "Branded website, onboarding and portal for your clinic"],
    ],
  },
];
export const NAV_LINKS: [string, string][] = [["Security", "/security-compliance-integrations/"], ["Pricing", "/pricing/"]];

// Homepage FAQs (brief section 14). Inner pages pick from these by index.
export const FAQS: [question: string, answerHtml: string][] = [
  ["What is NYMO Medical Cannabis?", "It is connected software for UK medical cannabis clinics, specialist prescribers and pharmacies. It covers onboarding, GP records, MDT review, prescribing, dispensing and follow-up."],
  ["Does NYMO prescribe or supply medical cannabis?", "No. NYMO is a software company. Our customers are responsible for clinical decisions, prescribing and supply."],
  ["Who can prescribe cannabis-based medicines in the UK?", "For unlicensed products, the decision rests with a doctor on the GMC Specialist Register. Your organisation confirms who has prescribing access in NYMO."],
  ["Can we use NYMO for our clinic without a pharmacy?", "Yes. Clinics can use NYMO Clinic and NYMO Rx, and talk to us about working with their chosen pharmacy."],
  ["Can our pharmacy use NYMO without running a clinic?", "Yes. NYMO PMR gives pharmacies their own system for dispensing, stock and controlled drug records."],
  ["Does it support MDT decisions?", "Yes. Your team can list cases, share evidence and keep the decision on the patient's record."],
  ["Can patients request repeat prescriptions online?", "Patients can send a request through the portal. A prescriber reviews it before anything is issued."],
  ["Can you help us launch a new clinic?", "We can provide the software, branded website and patient onboarding. You will still need your own clinical team, registrations and licences."],
  ["How is patient data protected?", "Data is held in the UK, access is controlled by role and activity is recorded in an audit trail. Our <a href=\"/security-compliance-integrations/\">security page</a> lists our current assurance."],
  ["How much does it cost?", "The price depends on whether you need clinic software, pharmacy software or both, and on the size of your team. <a href=\"/book-a-demo/\" data-intent=\"quote\">Request a quote</a> and we will explain the options."],
];

// Clinic workflow (brief section 5)
export const WORKFLOW: [title: string, text: string, who: string][] = [
  ["Register", "Patients complete their details, health forms and consent online.", "Patient"],
  ["Gather records", "Your team collects GP history and checks what is missing.", "Clinic team"],
  ["Consult", "The specialist meets the patient in person or by video.", "Specialist"],
  ["MDT review", "The team reviews the case and records its decision.", "MDT"],
  ["Prescribe", "The specialist prescribes, with checks and a full audit trail.", "Specialist"],
  ["Dispense", "The pharmacy checks, dispenses and updates the status.", "Pharmacy"],
  ["Review", "Follow-up forms and review dates keep monitoring on track.", "Clinic team"],
];

// Platform features (brief section 6)
export const FEATURES: Card[] = [
  { icon: "form", t: "Online onboarding", p: "Collect registration details, health questionnaires and consent before the first appointment.", l: ["Patient onboarding", "/patient-onboarding/"] },
  { icon: "folder", t: "GP records", p: "Add relevant GP history to the patient record, so the specialist can review it in advance.", l: ["GP records", "/gp-records/"] },
  { icon: "video", t: "Appointments and video", p: "Book clinics, send reminders and hold remote consultations.", l: ["Clinic management", "/clinic-management-software/"] },
  { icon: "pen", t: "Specialist prescribing", p: "Create prescriptions from the patient record, with interaction alerts and renewal reminders.", l: ["Prescribing software", "/prescribing-software/"] },
  { icon: "box", t: "Pharmacy stock", p: "Track stock by batch and expiry date, with low-stock alerts.", l: ["Dispensing and inventory", "/dispensing-inventory/"] },
  { icon: "chart", t: "Payments and reporting", p: "Take payments and see how your clinic and pharmacy are performing.", l: ["Pricing", "/pricing/"] },
];

// Who we support (brief section 4)
export const AUDIENCES: Card[] = [
  { icon: "clinic", t: "Medical cannabis clinics", p: "Run onboarding, consultations, reviews and repeat requests from one place.", l: ["Clinic management", "/clinic-management-software/"] },
  { icon: "user", t: "Specialist prescribers", p: "See the history, evidence and MDT decision before you prescribe.", l: ["Prescribing software", "/prescribing-software/"] },
  { icon: "pharmacy", t: "Dispensing pharmacies", p: "Manage prescriptions, stock, batches and controlled drug records together.", l: ["Dispensing and inventory", "/dispensing-inventory/"] },
  { icon: "laptop", t: "New and online clinics", p: "Launch under your own brand with online onboarding and video consultations.", l: ["White-label platforms", "/white-label-clinic-platform/"] },
];

// Security and governance (brief section 12)
export const SECURITY: { icon: IconName; t: string; p: string }[] = [
  { icon: "key", t: "Prescriber controls", p: "Prescribing access is limited to approved prescribers in your organisation." },
  { icon: "history", t: "Clear audit trail", p: "See who created, changed or approved a prescription or record, and when." },
  { icon: "server", t: "UK data hosting", p: "Patient data is held in secure UK cloud infrastructure and handled in line with UK GDPR." },
  { icon: "pulse", t: "Clinical safety", p: "DCB0129 clinical safety documentation, with support for your own DCB0160 duties." },
];

export const TRUST: { icon: IconName; t: string; s: string }[] = [
  { icon: "shield", t: "Cyber Essentials", s: "Certified cyber security" },
  { icon: "lock", t: "DSP Toolkit", s: "Data security and protection" },
  { icon: "clipboard", t: "DTAC", s: "Digital technology assessment" },
  { icon: "doc", t: "DCB0129", s: "Clinical safety" },
  { icon: "search", t: "Penetration tested", s: "Independently tested" },
];

export const PRODUCTS: [name: string, text: string, badge: string, core: boolean][] = [
  ["NYMO Clinic", "Booking, records and day-to-day clinic management.", "Cl", true],
  ["NYMO Rx", "Electronic private prescribing.", "Rx", true],
  ["NYMO PMR", "Pharmacy, dispensing and stock management.", "PMR", true],
  ["NYMO Smart AI", "Notes and letters drafted for clinician approval.", "AI", false],
  ["NYMO Pay", "Payments for appointments and prescriptions.", "Pay", false],
];
// Name and logo (public/integrations/<logo>.svg, see CREDITS.md there)
export const INTEGRATIONS: [name: string, logo: string][] = [
  ["Google Calendar", "google-calendar"], ["Outlook", "outlook"], ["Zoom", "zoom"], ["WhatsApp Business", "whatsapp"],
  ["Stripe", "stripe"], ["Xero", "xero"], ["QuickBooks", "quickbooks"],
];

export const IMPLEMENTATION: [string, string][] = [
  ["Plan", "We map how your clinic, prescribers and pharmacy work together."],
  ["Configure", "We set up your forms, review rules, templates and user roles."],
  ["Move and train", "We help import your existing data and train each team."],
  ["Go live", "You start work with UK-based support on hand."],
];

/* Inner pages. Built from the shared parts: short hero, the matching
   interactive screen, workflow, feature cards, related pages, FAQs, CTA.
   `step` = which workflow step to open first. `mock` = which screen. */
export const INNER: InnerPage[] = [
  {
    slug: "/clinic-management-software/", group: "Clinic", h1: "Medical cannabis clinic management software",
    title: "Medical Cannabis Clinic Management Software | NYMO",
    meta: "Medical cannabis clinic management software for the UK: records, booking, forms, video consultations, payments and reporting together.",
    lead: "Records, booking, forms, video, payments and reporting for your medical cannabis clinic, in one connected platform.",
    mock: "hub", step: 0,
    section: { h2: "Your clinic and pharmacy, working from the same information", p: ["In many services, the clinic has one system, the pharmacy has another and the patient rings both to ask where their prescription is. Staff retype details, chase updates and answer the same question twice.", "NYMO connects clinic records, prescribing and dispensing. Each team sees the information it needs, and everyone can follow a prescription from decision to delivery."] },
    features: [0, 1, 2, 3, 4, 5], related: ["/patient-onboarding/", "/mdt-management/", "/prescribing-software/"], faqs: [0, 3, 7, 9],
  },
  {
    slug: "/prescribing-software/", group: "Prescribing and Pharmacy", h1: "Medical cannabis prescribing software",
    title: "Medical Cannabis Prescribing Software UK | NYMO",
    meta: "Medical cannabis prescribing software for UK specialists: prescriber controls, checks from the patient record and a full audit trail.",
    lead: "A specialist prescriber workflow with checks from the patient record, controlled access and a full audit trail.",
    mock: "rx", step: 4,
    section: { h2: "See the history, evidence and MDT decision before you prescribe", p: ["Create prescriptions from the patient record, with interaction alerts and renewal reminders.", "Prescribing access is limited to approved prescribers in your organisation, and the audit trail shows who created, changed or approved a prescription, and when."] },
    features: [3, 1, 4], related: ["/mdt-management/", "/repeat-prescribing-monitoring/", "/pharmacy-integration/"], faqs: [2, 1, 5],
  },
  {
    slug: "/patient-onboarding/", group: "Clinic", h1: "Patient onboarding and eligibility",
    title: "Patient Onboarding Software for Cannabis Clinics | NYMO",
    meta: "Patient onboarding software for UK medical cannabis clinics: online registration, health forms, ID, consent and clinical screening.",
    lead: "Patient onboarding software for medical cannabis clinics: registration, health forms, ID, consent and clinical screening, completed online before the first appointment.",
    mock: "portal", step: 0,
    section: { h2: "Patients arrive with the paperwork done", p: ["Collect registration details, health questionnaires and consent before the first appointment.", "Your team sees what has been completed and what is still missing, so the specialist can focus on the consultation."] },
    features: [0, 1, 2], related: ["/gp-records/", "/patient-portal/", "/clinic-management-software/"], faqs: [0, 7, 8],
  },
  {
    slug: "/gp-records/", group: "Clinic", h1: "GP records and clinical information",
    title: "GP Records for Medical Cannabis Clinics | NYMO",
    meta: "Collect and review GP records before a consultation. Add relevant history to the patient file and see what is still missing.",
    lead: "Collect GP records and relevant history, see what is missing and give the specialist time to review it before the consultation.",
    mock: "gp", step: 1,
    section: { h2: "The history is on the record before the consultation", p: ["Add relevant GP history to the patient record, so the specialist can review it in advance.", "Your team collects GP history and checks what is missing, with each request and response kept on the record."] },
    features: [1, 0, 2], related: ["/patient-onboarding/", "/mdt-management/", "/prescribing-software/"], faqs: [0, 8, 5],
  },
  {
    slug: "/mdt-management/", group: "Clinic", h1: "MDT management",
    title: "MDT Management Software for Medical Cannabis Clinics | NYMO",
    meta: "MDT management software for medical cannabis clinics: build case lists, share evidence and record who decided what, and why.",
    lead: "MDT management software for medical cannabis clinics: case lists, shared evidence, decisions and recorded reasons, kept on the patient's record.",
    mock: "mdt", step: 3,
    section: { h2: "MDT decisions you can find again", p: ["Build a case list, share the clinical evidence and record who was involved, what was decided and why. The decision stays on the patient's record."] },
    features: [1, 3, 0], related: ["/prescribing-software/", "/gp-records/", "/ai-clinical-documentation/"], faqs: [5, 2, 8],
  },
  {
    slug: "/repeat-prescribing-monitoring/", group: "Prescribing and Pharmacy", h1: "Repeat prescribing and monitoring",
    title: "Repeat Prescribing and Monitoring Software | NYMO",
    meta: "Repeat prescribing and monitoring linked to clinical review: review dates, follow-up forms and alerts for medical cannabis clinics.",
    lead: "Repeat prescribing and monitoring in one place: requests, review dates, follow-up forms and alerts, so every repeat is linked to clinical review.",
    mock: "repeats", step: 6,
    section: { h2: "Repeat requests linked to clinical review", p: ["See which patients are due a review before their next prescription. Follow-up forms give the prescriber up-to-date information to make a decision.", "Patients can send a request through the portal. A prescriber reviews it before anything is issued."] },
    features: [3, 0, 2], related: ["/patient-portal/", "/prescribing-software/", "/pharmacy-integration/"], faqs: [6, 2, 1],
  },
  {
    slug: "/pharmacy-integration/", group: "Prescribing and Pharmacy", h1: "Pharmacy integration",
    title: "Pharmacy Integration for Medical Cannabis Clinics | NYMO",
    meta: "Pharmacy integration for medical cannabis clinics: share prescriptions and status, and follow each one from decision to delivery.",
    lead: "Pharmacy integration lets clinics and pharmacies share prescriptions and status, so everyone can follow a prescription from decision to delivery.",
    mock: "rx", step: 5,
    section: { h2: "One prescription, visible to the clinic and the pharmacy", p: ["NYMO connects clinic records, prescribing and dispensing. Each team sees the information it needs.", "Staff stop retyping details and chasing updates, and patients can see progress in the portal instead of ringing both."] },
    features: [3, 4, 5], related: ["/dispensing-inventory/", "/prescribing-software/", "/patient-portal/"], faqs: [3, 4, 1],
  },
  {
    slug: "/dispensing-inventory/", group: "Prescribing and Pharmacy", h1: "Dispensing and inventory management",
    title: "Pharmacy Dispensing and Inventory Software | NYMO PMR",
    meta: "Pharmacy dispensing and inventory for medical cannabis: stock by batch and expiry, controlled drug records and low-stock alerts.",
    lead: "Pharmacy dispensing and inventory in NYMO PMR: stock, batches, expiry and controlled drug records, with purchase orders raised from the same system.",
    mock: "cd", step: 5,
    section: { h2: "Controlled drug dispensing with clear records", p: ["NYMO PMR helps pharmacies record controlled drug dispensing, follow batches and expiry dates, and raise purchase orders from the same system.", "Track stock by batch and expiry date, with low-stock alerts."] },
    features: [4, 5, 3], related: ["/pharmacy-integration/", "/prescribing-software/", "/security-compliance-integrations/"], faqs: [4, 1, 8],
  },
  {
    slug: "/patient-portal/", group: "Patients and Brand", h1: "Patient portal",
    title: "Patient Portal for Medical Cannabis Clinics | NYMO",
    meta: "A secure patient portal for medical cannabis clinics: complete forms, book appointments, request repeats and track prescriptions.",
    lead: "What patients see and do online: forms, appointments, repeat requests, prescription progress and messages.",
    mock: "portal", step: 6,
    section: { h2: "Fewer \u201cwhere is my prescription?\u201d calls", p: ["Patients want to know what is happening and what they need to do next. The NYMO Patient Portal gives them one secure place to check."], ticks: ["Complete forms and consent", "Book and join appointments", "Request a repeat prescription", "Follow prescription progress", "Receive messages and documents"] },
    features: [0, 2, 5], related: ["/repeat-prescribing-monitoring/", "/white-label-clinic-platform/", "/patient-onboarding/"], faqs: [6, 8, 1],
  },
  {
    slug: "/white-label-clinic-platform/", group: "Patients and Brand", h1: "White-label platforms and websites",
    title: "White-Label Clinic Platform and Websites | NYMO",
    meta: "A white-label clinic platform for medical cannabis: your own branded website, online onboarding and patient portal, run on NYMO.",
    lead: "A white-label clinic platform for a new or growing clinic: your branded website, onboarding and portal, with NYMO working behind the scenes.",
    mock: "brand", step: 0,
    section: { h2: "Launch your clinic under your own brand", p: ["Give patients a website, online registration and portal that carry your name, with NYMO working behind the scenes. Your brand stays in front, and your team works from one connected system."] },
    features: [0, 2, 5], related: ["/patient-portal/", "/patient-onboarding/", "/clinic-management-software/"], faqs: [7, 0, 9],
  },
  {
    slug: "/ai-clinical-documentation/", group: "Clinic", h1: "AI clinical documentation",
    title: "AI Clinical Documentation Software | NYMO Smart AI",
    meta: "AI clinical documentation that turns consultations into draft notes and letters. Your clinicians check and approve every document.",
    lead: "AI clinical documentation with NYMO Smart AI: notes and letters drafted from consultations. Your clinicians check, edit and approve every one.",
    mock: "ai", step: 2,
    section: { h2: "Spend less time writing notes and GP letters", p: ["NYMO Smart AI helps turn consultations into structured draft notes and letters. Your clinician checks, edits and approves every document."], callout: "The AI does not assess eligibility or make prescribing decisions. Those stay with your clinicians." },
    features: [2, 1, 3], related: ["/mdt-management/", "/clinic-management-software/", "/security-compliance-integrations/"], faqs: [0, 8, 1],
  },
  {
    slug: "/security-compliance-integrations/", group: null, h1: "Compliance, security and integrations",
    title: "Security, Compliance and Integrations | NYMO",
    meta: "Security, compliance and integrations for medical cannabis clinics and pharmacies: UK data hosting, access controls and audit trails.",
    lead: "Security, compliance and integrations in one place: our assurance, data protection, access controls and the systems NYMO connects to.",
    mock: "security", step: 4,
    section: { h2: "Records that stand up to scrutiny", p: ["Data is held in the UK, access is controlled by role and activity is recorded in an audit trail."] },
    features: [], related: ["/prescribing-software/", "/dispensing-inventory/", "/pricing/"], faqs: [8, 1, 2],
  },
];

export const ALL_PAGES: [path: string, name: string][] = [
  ["/", "Homepage"], ...INNER.map((p): [string, string] => [p.slug, p.h1]),
  ["/pricing/", "Pricing"], ["/book-a-demo/", "Book a demo"],
  ["/privacy-policy/", "Privacy policy"], ["/cookie-policy/", "Cookie policy"], ["/terms/", "Terms and conditions"], ["/accessibility/", "Accessibility"],
];
