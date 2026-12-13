import type { CardLanguage, CardOccasion, GreetingCard } from "./types";
import { CARD_SCHEMA_VERSION } from "./types";

export type OccasionMeta = {
  id: CardOccasion;
  name: string;
  nameHi: string;
  icon: string;
  /** Short line used on the homepage and picker. */
  blurb: string;
  /** 4 for birthday, 3 for anniversary, and so on. Matches lib/categories.ts. */
  templates: number;
  heading: Record<CardLanguage, string>;
  message: Record<CardLanguage, string>;
  /** Invitations such as a housewarming or baby shower can show a date and place. */
  hasDetails: boolean;
};

export const OCCASIONS: OccasionMeta[] = [
  {
    id: "birthday",
    name: "Birthday",
    nameHi: "जन्मदिन",
    icon: "🎂",
    blurb: "Warm birthday cards for every age.",
    templates: 4,
    heading: { en: "Happy Birthday", hi: "जन्मदिन की हार्दिक शुभकामनाएँ" },
    message: {
      en: "Wishing you a day full of joy, laughter and everyone who makes you smile. May this year be your best one yet.",
      hi: "आपका जन्मदिन खुशियों, हँसी और अपनों के प्यार से भरा हो। यह साल आपके लिए सबसे खास हो।",
    },
    hasDetails: false,
  },
  {
    id: "anniversary",
    name: "Anniversary",
    nameHi: "सालगिरह",
    icon: "💐",
    blurb: "Celebrate years together.",
    templates: 3,
    heading: { en: "Happy Anniversary", hi: "सालगिरह की शुभकामनाएँ" },
    message: {
      en: "Celebrating the love, patience and togetherness that grow stronger with every passing year. Here is to many more.",
      hi: "हर साल और गहराते प्यार, साथ और समझ को सलाम। आगे भी यूँ ही साथ रहें।",
    },
    hasDetails: false,
  },
  {
    id: "baby-shower",
    name: "Baby Shower",
    nameHi: "गोद भराई",
    icon: "🍼",
    blurb: "Soft cards for a new arrival.",
    templates: 2,
    heading: { en: "A Little One Is On The Way", hi: "नन्हा मेहमान आने वाला है" },
    message: {
      en: "A tiny pair of feet is about to fill your home with even bigger joy. Sending love and blessings for the little one.",
      hi: "छोटे से कदमों की आहट से घर की खुशियाँ दोगुनी होने वाली हैं। नन्हे मेहमान के लिए ढेर सारा प्यार।",
    },
    hasDetails: true,
  },
  {
    id: "housewarming",
    name: "Housewarming",
    nameHi: "गृह प्रवेश",
    icon: "🏠",
    blurb: "Invite family to your new home.",
    templates: 3,
    heading: { en: "Welcome to Our New Home", hi: "हमारे नए घर में आपका स्वागत है" },
    message: {
      en: "A house becomes a home with the people who fill it. Please join us for a small gathering and bless our new beginning.",
      hi: "ईंटों से घर बनता है, अपनों से आँगन। हमारे नए घर के शुभारंभ में आपका आशीर्वाद चाहिए।",
    },
    hasDetails: true,
  },
  {
    id: "diwali",
    name: "Diwali",
    nameHi: "दिवाली",
    icon: "🪔",
    blurb: "Festival greetings full of light.",
    templates: 3,
    heading: { en: "Happy Diwali", hi: "दीपावली की हार्दिक शुभकामनाएँ" },
    message: {
      en: "May the lamps light up your home and the year ahead. Wishing you health, happiness and prosperity with your family.",
      hi: "दीपों का उजाला आपके घर और आने वाले साल को रोशन करे। आपके परिवार को खुशियाँ और समृद्धि मिले।",
    },
    hasDetails: false,
  },
  {
    id: "holi",
    name: "Holi",
    nameHi: "होली",
    icon: "🎨",
    blurb: "Bright cards full of colour.",
    templates: 2,
    heading: { en: "Happy Holi", hi: "होली की रंगभरी शुभकामनाएँ" },
    message: {
      en: "May your year be as colourful and joyful as this day. Play safe, laugh often and share the colour with everyone.",
      hi: "आपका साल इस होली की तरह रंगों और खुशियों से भरा हो। सबके साथ रंगों की मस्ती बाँटें।",
    },
    hasDetails: false,
  },
  {
    id: "graduation",
    name: "Graduation",
    nameHi: "स्नातक",
    icon: "🎓",
    blurb: "Mark the big day in style.",
    templates: 2,
    heading: { en: "Congratulations, Graduate", hi: "स्नातक की बधाई" },
    message: {
      en: "All those late nights and long semesters were worth it. Here is to the degree in your hand and the whole world ahead.",
      hi: "मेहनत की रातें और लंबे सेमेस्टर आखिर रंग लाए। डिग्री आपके हाथ में है और दुनिया आपके आगे।",
    },
    hasDetails: false,
  },
  {
    id: "congratulations",
    name: "Congratulations",
    nameHi: "बधाई",
    icon: "🎉",
    blurb: "Say well done with a card.",
    templates: 2,
    heading: { en: "Congratulations", hi: "बधाई हो" },
    message: {
      en: "You worked for this and you earned every bit of it. Wishing you even bigger wins from here.",
      hi: "यह सफलता आपकी लगन का फल है। आगे भी ऐसी ही कामयाबियाँ मिलती रहें।",
    },
    hasDetails: false,
  },
  {
    id: "thank-you",
    name: "Thank You",
    nameHi: "धन्यवाद",
    icon: "🙏",
    blurb: "A simple, sincere thank you.",
    templates: 2,
    heading: { en: "Thank You", hi: "आपका धन्यवाद" },
    message: {
      en: "Thank you for your kindness, your time and the way you showed up when it mattered. It means more than you know.",
      hi: "आपकी मदद, समय और अपनेपन के लिए दिल से धन्यवाद। आपने जो किया, वह शब्दों से बड़ा है।",
    },
    hasDetails: false,
  },
  {
    id: "retirement",
    name: "Retirement",
    nameHi: "सेवानिवृत्ति",
    icon: "🌅",
    blurb: "Honour a long working life.",
    templates: 2,
    heading: { en: "Happy Retirement", hi: "सेवानिवृत्ति की शुभकामनाएँ" },
    message: {
      en: "Years of early alarms, careful work and quiet dedication. Now the mornings belong to you. Enjoy every one of them.",
      hi: "सालों की मेहनत, सुबह की भागदौड़ और बिना शोर किया गया काम। अब सुबहें आपकी हैं, उन्हें जी भर के जिएं।",
    },
    hasDetails: false,
  },
];

export function getOccasion(id: CardOccasion): OccasionMeta {
  return OCCASIONS.find((occasion) => occasion.id === id) ?? OCCASIONS[0];
}

export const TOTAL_CARD_TEMPLATES = OCCASIONS.reduce((sum, occasion) => sum + occasion.templates, 0);

export const SAMPLE_CARD: GreetingCard = {
  v: CARD_SCHEMA_VERSION,
  occasion: "birthday",
  template: "confetti-pop",
  to: "Meera",
  from: "Ananya",
  heading: "Happy Birthday",
  message: "Wishing you a day full of joy, laughter and everyone who makes you smile. May this year be your best one yet.",
  date: "",
  venue: "",
  language: "en",
};

export function emptyCard(occasion: CardOccasion, template: string): GreetingCard {
  const meta = getOccasion(occasion);
  return {
    v: CARD_SCHEMA_VERSION,
    occasion,
    template: template as GreetingCard["template"],
    to: "",
    from: "",
    heading: meta.heading.en,
    message: meta.message.en,
    date: "",
    venue: "",
    language: "en",
  };
}
