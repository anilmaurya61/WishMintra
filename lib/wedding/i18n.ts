import type { WeddingLanguage } from "./types";

export type WeddingStrings = {
  together: string;
  weds: string;
  invitation: string;
  countdown: string;
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
  todayIsTheDay: string;
  venue: string;
  directions: string;
  events: string;
  addToCalendar: string;
  shareWhatsapp: string;
  copyLink: string;
  copied: string;
  createAnother: string;
  openMaps: string;
  linkNote: string;
  language: string;
  byParents: string;
};

const EN: WeddingStrings = {
  together: "Together with our families",
  weds: "weds",
  invitation: "Wedding Invitation",
  countdown: "Counting down to the big day",
  days: "Days",
  hours: "Hours",
  minutes: "Minutes",
  seconds: "Seconds",
  todayIsTheDay: "Today is the day",
  venue: "Venue",
  directions: "Get directions",
  events: "Celebrations",
  addToCalendar: "Add to Calendar",
  shareWhatsapp: "Share on WhatsApp",
  copyLink: "Copy invitation link",
  copied: "Link copied",
  createAnother: "Create another invitation",
  openMaps: "Google Maps",
  linkNote: "Anyone with this link can open this invitation.",
  language: "Language",
  byParents: "with the blessings of",
};

const HI: WeddingStrings = {
  together: "अपने परिवारों के साथ",
  weds: "एवं",
  invitation: "विवाह निमंत्रण",
  countdown: "शुभ दिन की प्रतीक्षा",
  days: "दिन",
  hours: "घंटे",
  minutes: "मिनट",
  seconds: "सेकंड",
  todayIsTheDay: "आज ही शुभ दिन है",
  venue: "स्थान",
  directions: "रास्ता देखें",
  events: "कार्यक्रम",
  addToCalendar: "कैलेंडर में जोड़ें",
  shareWhatsapp: "WhatsApp पर साझा करें",
  copyLink: "निमंत्रण लिंक कॉपी करें",
  copied: "लिंक कॉपी हो गया",
  createAnother: "नया निमंत्रण बनाएं",
  openMaps: "गूगल मैप्स",
  linkNote: "इस लिंक वाला कोई भी व्यक्ति यह निमंत्रण खोल सकता है।",
  language: "भाषा",
  byParents: "के आशीर्वाद से",
};

export function strings(language: WeddingLanguage): WeddingStrings {
  return language === "hi" ? HI : EN;
}
