import { eventConfig } from "./eventConfig";

export const FAQ_CATEGORIES = [
  { id: "getting-started", label: "Ride Basics" },
  { id: "registration", label: "Registration" },
  { id: "event-day", label: "Event Day" },
  { id: "routes-safety", label: "Routes & Safety" },
  { id: "awards", label: "Awards" },
  { id: "all", label: "All FAQs" },
] as const;

export type FaqCategoryId = Exclude<
  (typeof FAQ_CATEGORIES)[number]["id"],
  "all"
>;

export type FaqFilterId = (typeof FAQ_CATEGORIES)[number]["id"];

export interface FaqItem {
  id: string;
  category: FaqCategoryId;
  question: string;
  answer: string;
  pending?: boolean;
}

export const FAQS: FaqItem[] = [
  {
    id: "what-is-tce-cyclothon",
    category: "getting-started",
    question: "What is TCE Cyclothon?",
    answer:
      `TCE Cyclothon is a cycling event organized by Thiagarajar College of Engineering. Its ${eventConfig.event.isoDate.slice(0, 4)} theme, “Pedal No to Drug,” supports drug awareness under UN Sustainable Development Goal 3, Target 3.5.`,
  },
  {
    id: "who-can-participate",
    category: "getting-started",
    question: "Who can ride?",
    answer:
      `Choose the ${eventConfig.routes[0].category} Men’s ride or the ${eventConfig.routes[1].category} Women & Kids ride. Age and consent rules will be shared with registration.`,
  },
  {
    id: "cycling-experience",
    pending: true,
    category: "getting-started",
    question: "Do I need cycling experience?",
    answer: "Experience requirements are not confirmed yet.",
  },
  {
    id: "how-to-register",
    pending: true,
    category: "registration",
    question: "How do I register?",
    answer:
      "Registration details are not available yet. The official link will appear here when ready.",
  },
  {
    id: "registration-fee",
    pending: true,
    category: "registration",
    question: "Is registration free?",
    answer: "The registration fee is not confirmed yet.",
  },
  {
    id: "modify-registration",
    pending: true,
    category: "registration",
    question: "Can I change my registration?",
    answer: "Change options and deadlines are not confirmed yet.",
  },
  {
    id: "group-registration",
    pending: true,
    category: "registration",
    question: "Can I register with a group?",
    answer: "Group registration details are not confirmed yet.",
  },
  {
    id: "reporting-time",
    category: "event-day",
    question: "When should I arrive?",
    answer: `Report by 5:30 AM IST. The flag-off is at ${eventConfig.event.flagOffTime} IST.`,
  },
  {
    id: "starting-point",
    category: "event-day",
    question: "Where does the ride start?",
    answer:
      "Start at TCE Gate, Thiagarajar College of Engineering, Thiruparankundram.",
  },
  {
    id: "what-to-bring",
    pending: true,
    category: "event-day",
    question: "What should I bring?",
    answer:
      "Bring a road-ready bicycle and a properly fitted helmet. The final rider checklist is not available yet.",
  },
  {
    id: "refreshments",
    pending: true,
    category: "event-day",
    question: "Will refreshments be provided?",
    answer: "Refreshment stops and available supplies are not confirmed yet.",
  },
  {
    id: "ride-distances",
    category: "routes-safety",
    question: "Which distances can I ride?",
    answer:
      `Choose the ${eventConfig.routes[0].category} Men’s ride or the ${eventConfig.routes[1].category} Women & Kids ride. Both routes start and finish at the TCE campus.`,
  },
  {
    id: "helmet-policy",
    pending: true,
    category: "routes-safety",
    question: "Do I need a helmet?",
    answer:
      "Wear a properly fitted helmet. Organizers have not confirmed whether it is mandatory.",
  },
  {
    id: "safety-precautions",
    category: "routes-safety",
    question: "What safety precautions should participants follow?",
    answer:
      "Wear a properly fitted helmet, follow traffic laws and marshal instructions, and ride within your ability.",
  },
  {
    id: "rain-policy",
    pending: true,
    category: "routes-safety",
    question: "What happens if it rains?",
    answer: "Weather, postponement and cancellation plans are not confirmed yet.",
  },
  {
    id: "prizes",
    category: "awards",
    question: "Are medals or awards provided?",
    answer:
      "Yes. Riders in both categories receive a finisher medal and E-Certificate.",
  },
  {
    id: "certificates",
    category: "awards",
    question: "Will participants receive E-Certificates?",
    answer:
      "Yes. Participants in both categories receive an E-Certificate.",
  },
  {
    id: "winner-selection",
    pending: true,
    category: "awards",
    question: "How will winners be selected?",
    answer: "Award categories and selection criteria are not available yet.",
  },
];
