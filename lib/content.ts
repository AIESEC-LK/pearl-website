import type { PhotoKey } from "./photos";

/**
 * All editable event content lives here.
 *
 * Anything set to `null` shows on the site as "to be announced".
 * Fill it in and every page updates, including the countdown.
 */

export const event = {
  name: "PEARL 2027",
  fullName: "Partnerships for Exchange Acceleration and Regional Leadership",
  host: "AIESEC in Sri Lanka",

  /** Start of the conference, with the Sri Lankan offset, e.g. "2027-03-12T09:00:00+05:30" */
  startDate: "2027-02-02T00:00:00+05:30" as string | null,
  /** Human readable, e.g. "12 to 16 March 2027" */
  dateLabel: "2 to 6 February 2027" as string | null,
  /** e.g. "Bentota, Sri Lanka" */
  venue: "Carolina Beach Resort, Chilaw" as string | null,
  venueMapUrl: "https://www.google.com/maps/search/?api=1&query=Carolina%20Beach%20Resort%20%26%20Spa%20Chilaw",
  duration: "5 days",
  fee: { regular: "$290", earlyBird: "$265" },

  /** The sign-up form, as shared with members. Only active AIESEC members can open it. */
  registerUrl: "https://click.aiesec.lk/pearl/pearl-registration-form-2027",
  /** The same Google Form, shown inside the Register page. If the link above moves to a new form, change this too. */
  registerEmbedUrl:
    "https://docs.google.com/forms/d/e/1FAIpQLSd0W-mg8bZLQw33mK3-XYBcp1ScxKq73x4BODa94_KNUjHWnw/viewform?embedded=true",

  /** While true, the Agenda page says "coming soon". Set to false once the programme is final, to show it. */
  agendaIsDraft: true,
};

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/agenda", label: "Agenda" },
  { href: "/delegate-guide", label: "Delegate Guide" },
  { href: "/faq", label: "FAQs" },
  { href: "/contact", label: "Contact" },
];

/** Shown on the Contact page and in the footer. */
export const contacts = [
  {
    name: "Dinuka Avinash",
    role: "Member Committee President",
    team: "AIESEC in Sri Lanka",
    email: "dinuka.avinash@aiesec.net",
    telegram: "dinuka_avi",
  },
  {
    name: "Ijas Ahmed",
    role: "Core Committee President",
    team: "PEARL 2027 Conference",
    email: "ijasahamed@aiesec.net",
    telegram: "Ijas_Ahamed_1",
  },
];

export const social = [
  { label: "Facebook", href: "https://www.facebook.com/aiesec.lk" },
  { label: "Instagram", href: "https://www.instagram.com/aiesecinsrilanka" },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/aieseclk/" },
  { label: "X", href: "https://x.com/aieseclk" },
] as const;

/** Where this site lives. Link previews are built from it. */
export const siteUrl = "https://pearl.aiesec.lk";

/** The main AIESEC in Sri Lanka website. */
export const hostUrl = "https://www.aiesec.lk";

export const devTeamUrl = "https://devteam.aiesec.lk";

export const pillars = [
  {
    title: "Partnerships",
    summary: "Meet the entities you want to work with, in the same room.",
    detail:
      "Dedicated time to match supply with demand, agree on shared targets, and leave with partnerships that have named owners and next steps.",
    tone: "lagoon",
  },
  {
    title: "Exchange acceleration",
    summary: "Turn plans into more exchanges, delivered well.",
    detail:
      "Compare what is working across the funnel, from first sign-up to realisation, and take home practices you can apply in your next term.",
    tone: "lotus",
  },
  {
    title: "Regional leadership",
    summary: "Grow as a leader who thinks beyond one border.",
    detail:
      "Work through shared regional challenges with peers, and build the relationships that make collaboration last after the conference ends.",
    tone: "tea",
  },
] as const;

/** `photo` names a picture in lib/photos.ts. */
export const highlights: { title: string; text: string; photo: PhotoKey }[] = [
  {
    title: "IR Spaces",
    text: "Meet entities from around the world and build exchange partnerships together.",
    photo: "meetings",
  },
  {
    title: "World's Largest Lesson",
    text: "Bring the Global Goals to young people, side by side with delegates from many countries.",
    photo: "lesson",
  },
  {
    title: "Global Village",
    text: "Delegations share food, dress and stories from home.",
    photo: "village",
  },
  {
    title: "OBT",
    text: "Outbound training: outdoor team challenges that build trust.",
    photo: "obt",
  },
  {
    title: "Sri Lankan Night",
    text: "An evening of Sri Lankan music, dance and food.",
    photo: "night",
  },
];

export const places = [
  {
    id: "coast",
    name: "The southern coast",
    text: "Palm-lined beaches, the old ramparts of Galle Fort, and whale watching off Mirissa in season.",
  },
  {
    id: "hills",
    name: "Hill country",
    text: "Cool mist over tea estates around Nuwara Eliya and Ella, with one of the most loved train rides anywhere.",
  },
  {
    id: "heritage",
    name: "The Cultural Triangle",
    text: "Sigiriya's 5th-century rock fortress, and the ancient cities of Anuradhapura and Polonnaruwa.",
  },
  {
    id: "colombo",
    name: "Colombo",
    text: "The Lotus Tower on the skyline, sunsets at Galle Face Green, and street food by the sea.",
  },
] as const;

export const agenda = [
  {
    day: "Day 1",
    theme: "Arrive and connect",
    sessions: [
      { title: "Delegate check-in", note: "Collect your delegate pack and settle in." },
      { title: "Opening ceremony", note: "Welcome from the host and the lighting of the oil lamp." },
      { title: "Getting to know the region", note: "Meet the other delegations." },
    ],
  },
  {
    day: "Day 2",
    theme: "Partnerships",
    sessions: [
      { title: "Regional realities", note: "Where each entity stands and what it needs." },
      { title: "Partnership meetings", note: "Match supply and demand with potential partners." },
      { title: "Global Village", note: "An evening of cultures from every delegation." },
    ],
  },
  {
    day: "Day 3",
    theme: "Exchange acceleration",
    sessions: [
      { title: "Practice sharing", note: "What is working across the exchange funnel." },
      { title: "Joint planning", note: "Build action plans with your partners." },
      { title: "Island experience", note: "Time to see Sri Lanka together." },
    ],
  },
  {
    day: "Day 4",
    theme: "Regional leadership",
    sessions: [
      { title: "Leadership spaces", note: "Work on the challenges the region shares." },
      { title: "Commitments", note: "Confirm targets, owners and follow-up dates." },
      { title: "Sri Lankan night and closing", note: "Recognition, celebration and farewell." },
    ],
  },
];

export const travelFacts = [
  { label: "Main airport", value: "Bandaranaike International (CMB), near Colombo" },
  { label: "Time zone", value: "UTC+5:30" },
  { label: "Currency", value: "Sri Lankan rupee (LKR)" },
  { label: "Power", value: "230 V, 50 Hz. Plug types D and G are common" },
  { label: "Languages", value: "Sinhala and Tamil. English is widely spoken" },
  { label: "Emergencies", value: "Police 119. Ambulance 1990" },
];

export const guide = [
  {
    title: "Visa and entry",
    items: [
      "Most visitors need an Electronic Travel Authorisation (ETA) before arrival. Apply only through the official site, eta.gov.lk.",
      "Rules and fees differ by nationality and can change, so check them before you book flights.",
      "Make sure your passport is valid for at least six months from your arrival date.",
    ],
  },
  {
    title: "Weather and packing",
    items: [
      "The coast and lowlands are warm and humid all year. The hills are noticeably cooler.",
      "Pack light, breathable clothes, a light layer, a rain jacket or umbrella, sunscreen and insect repellent.",
      "Bring formal wear for the ceremonies and your national dress or items for Global Village.",
    ],
  },
  {
    title: "Local customs",
    items: [
      "At temples, kovils, mosques and churches, cover shoulders and knees, and follow the signs about shoes and hats.",
      "Never pose for photos with your back to a Buddha statue.",
      "Ask before photographing people, and use your right hand to give or receive things.",
    ],
  },
  {
    title: "Health and safety",
    items: [
      "Arrange travel insurance that covers the full length of your stay.",
      "Drink bottled or filtered water, and carry any prescription medicine you need.",
      "See your doctor about recommended vaccinations a few weeks before you travel.",
    ],
  },
];

export const faqs = [
  {
    q: "What does PEARL stand for?",
    a: "Partnerships for Exchange Acceleration and Regional Leadership.",
  },
  {
    q: "Who is organising the conference?",
    a: "PEARL 2027 is an international AIESEC conference organised by AIESEC in Sri Lanka.",
  },
  {
    q: "When and where is it?",
    a: "PEARL 2027 runs for five days, from 2 to 6 February 2027, at Carolina Beach Resort near Chilaw, Sri Lanka.",
  },
  {
    q: "What is on the programme?",
    a: "IR Spaces, World's Largest Lesson, Global Village, OBT (outbound training) and Sri Lankan Night. The full agenda will be published on this site.",
  },
  {
    q: "How much is the delegate fee?",
    a: "The delegate fee is $290, or $265 with the early bird offer.",
  },
  {
    q: "Do I need a visa?",
    a: "Most visitors need an Electronic Travel Authorisation. See the delegate guide, and confirm the current rules at eta.gov.lk.",
  },
  {
    q: "Can I get an invitation letter?",
    a: "Details on requesting an invitation letter will be announced on this site. If you need one urgently, use the Contact page.",
  },
  {
    q: "Should I tell you about dietary or access needs?",
    a: "Yes, we want to know. Email the organising team from the Contact page so they can plan for you.",
  },
];
