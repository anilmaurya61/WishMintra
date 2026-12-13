import type { CardOccasion, CardTemplateId } from "./types";

export type CardDecoration =
  | "confetti"
  | "balloons"
  | "sun"
  | "florals"
  | "minimal"
  | "sparkle"
  | "clouds"
  | "leaves"
  | "diya"
  | "rangoli"
  | "splash"
  | "laurel"
  | "burst";

export type CardTemplateMeta = {
  id: CardTemplateId;
  occasion: CardOccasion;
  name: string;
  nameHi: string;
  blurb: string;
  decoration: CardDecoration;
  font: "display" | "serif" | "sans" | "hindi";
  radius: string;
  vars: Record<string, string>;
};

export const CARD_TEMPLATES: CardTemplateMeta[] = [
  // Birthday (4)
  {
    id: "confetti-pop",
    occasion: "birthday",
    name: "Confetti Pop",
    nameHi: "कॉन्फ़ेटी पॉप",
    blurb: "Cream paper with a shower of bright confetti.",
    decoration: "confetti",
    font: "display",
    radius: "22px",
    vars: {
      "--gc-bg": "#fff8ec",
      "--gc-bg-2": "#ffe9d2",
      "--gc-surface": "#fffdf8",
      "--gc-ink": "#3c2417",
      "--gc-muted": "#8a6a55",
      "--gc-accent": "#e0603a",
      "--gc-rule": "rgba(224,96,58,0.3)",
      "--gc-glow": "rgba(255,170,90,0.3)",
    },
  },
  {
    id: "balloon-fiesta",
    occasion: "birthday",
    name: "Balloon Fiesta",
    nameHi: "गुब्बारों की मस्ती",
    blurb: "Sky blue, floating balloons and playful type.",
    decoration: "balloons",
    font: "sans",
    radius: "26px",
    vars: {
      "--gc-bg": "#eaf4ff",
      "--gc-bg-2": "#d3e8ff",
      "--gc-surface": "#f8fcff",
      "--gc-ink": "#17324d",
      "--gc-muted": "#54718c",
      "--gc-accent": "#e0457b",
      "--gc-rule": "rgba(23,50,77,0.18)",
      "--gc-glow": "rgba(120,190,255,0.4)",
    },
  },
  {
    id: "golden-hour",
    occasion: "birthday",
    name: "Golden Hour",
    nameHi: "सुनहरी शाम",
    blurb: "Warm sunset tones for a grown-up birthday.",
    decoration: "sun",
    font: "display",
    radius: "10px",
    vars: {
      "--gc-bg": "#2a1730",
      "--gc-bg-2": "#5b2b36",
      "--gc-surface": "#3a1f2c",
      "--gc-ink": "#ffe9cf",
      "--gc-muted": "#d9b393",
      "--gc-accent": "#f5b64a",
      "--gc-rule": "rgba(245,182,74,0.4)",
      "--gc-glow": "rgba(245,182,74,0.28)",
    },
  },
  {
    id: "pastel-party",
    occasion: "birthday",
    name: "Pastel Party",
    nameHi: "पेस्टल पार्टी",
    blurb: "Soft lavender and mint with light confetti.",
    decoration: "confetti",
    font: "serif",
    radius: "20px",
    vars: {
      "--gc-bg": "#f6f1ff",
      "--gc-bg-2": "#e8f6f1",
      "--gc-surface": "#fffdfd",
      "--gc-ink": "#3a3350",
      "--gc-muted": "#7b7192",
      "--gc-accent": "#8b6bc4",
      "--gc-rule": "rgba(139,107,196,0.3)",
      "--gc-glow": "rgba(196,168,255,0.36)",
    },
  },

  // Anniversary (3)
  {
    id: "rose-gold",
    occasion: "anniversary",
    name: "Rose Gold",
    nameHi: "रोज़ गोल्ड",
    blurb: "Blush petals and fine rose-gold lines.",
    decoration: "florals",
    font: "display",
    radius: "24px",
    vars: {
      "--gc-bg": "#fff3f1",
      "--gc-bg-2": "#ffe0da",
      "--gc-surface": "#fff9f7",
      "--gc-ink": "#5b2a2a",
      "--gc-muted": "#996a63",
      "--gc-accent": "#c9786b",
      "--gc-rule": "rgba(201,120,107,0.34)",
      "--gc-glow": "rgba(255,168,150,0.32)",
    },
  },
  {
    id: "timeless-ivory",
    occasion: "anniversary",
    name: "Timeless Ivory",
    nameHi: "शाश्वत आइवरी",
    blurb: "Quiet ivory, thin rules, nothing extra.",
    decoration: "minimal",
    font: "serif",
    radius: "2px",
    vars: {
      "--gc-bg": "#faf7f0",
      "--gc-bg-2": "#f1ebdf",
      "--gc-surface": "#fdfbf6",
      "--gc-ink": "#2c2721",
      "--gc-muted": "#776d5f",
      "--gc-accent": "#a8873f",
      "--gc-rule": "rgba(168,135,63,0.35)",
      "--gc-glow": "rgba(168,135,63,0.14)",
    },
  },
  {
    id: "candlelight",
    occasion: "anniversary",
    name: "Candlelight",
    nameHi: "मोमबत्ती की रोशनी",
    blurb: "Deep plum with a glow of gold.",
    decoration: "sparkle",
    font: "display",
    radius: "16px",
    vars: {
      "--gc-bg": "#1e1226",
      "--gc-bg-2": "#40203c",
      "--gc-surface": "#2a1830",
      "--gc-ink": "#f8e9d6",
      "--gc-muted": "#c8a9b8",
      "--gc-accent": "#e4be71",
      "--gc-rule": "rgba(228,190,113,0.4)",
      "--gc-glow": "rgba(228,190,113,0.24)",
    },
  },

  // Baby shower (2)
  {
    id: "little-cloud",
    occasion: "baby-shower",
    name: "Little Cloud",
    nameHi: "नन्हा बादल",
    blurb: "Soft blue clouds and gentle rounded type.",
    decoration: "clouds",
    font: "sans",
    radius: "28px",
    vars: {
      "--gc-bg": "#eef7ff",
      "--gc-bg-2": "#dceefb",
      "--gc-surface": "#f9fdff",
      "--gc-ink": "#26435a",
      "--gc-muted": "#668296",
      "--gc-accent": "#e399a8",
      "--gc-rule": "rgba(38,67,90,0.16)",
      "--gc-glow": "rgba(160,215,255,0.4)",
    },
  },
  {
    id: "soft-blossom",
    occasion: "baby-shower",
    name: "Soft Blossom",
    nameHi: "कोमल फूल",
    blurb: "Peach petals for a sweet welcome.",
    decoration: "florals",
    font: "serif",
    radius: "22px",
    vars: {
      "--gc-bg": "#fff6ef",
      "--gc-bg-2": "#ffe6d6",
      "--gc-surface": "#fffcf8",
      "--gc-ink": "#5a3830",
      "--gc-muted": "#987063",
      "--gc-accent": "#d78b6a",
      "--gc-rule": "rgba(215,139,106,0.3)",
      "--gc-glow": "rgba(255,190,160,0.35)",
    },
  },

  // Housewarming (3)
  {
    id: "griha-pravesh",
    occasion: "housewarming",
    name: "Griha Pravesh",
    nameHi: "गृह प्रवेश",
    blurb: "Marigold, mango leaves and a traditional welcome.",
    decoration: "leaves",
    font: "hindi",
    radius: "14px",
    vars: {
      "--gc-bg": "#fff4e0",
      "--gc-bg-2": "#ffe1b8",
      "--gc-surface": "#fffaf1",
      "--gc-ink": "#57250e",
      "--gc-muted": "#8a5430",
      "--gc-accent": "#c2410c",
      "--gc-rule": "rgba(194,65,12,0.32)",
      "--gc-glow": "rgba(255,180,70,0.32)",
    },
  },
  {
    id: "warm-threshold",
    occasion: "housewarming",
    name: "Warm Threshold",
    nameHi: "अपना आँगन",
    blurb: "Terracotta walls and leafy borders.",
    decoration: "leaves",
    font: "display",
    radius: "18px",
    vars: {
      "--gc-bg": "#fbeee2",
      "--gc-bg-2": "#f0d9c4",
      "--gc-surface": "#fff9f2",
      "--gc-ink": "#4a2c1d",
      "--gc-muted": "#8b6751",
      "--gc-accent": "#a8542f",
      "--gc-rule": "rgba(168,84,47,0.3)",
      "--gc-glow": "rgba(230,160,110,0.3)",
    },
  },
  {
    id: "new-horizons",
    occasion: "housewarming",
    name: "New Horizons",
    nameHi: "नई शुरुआत",
    blurb: "Sage green, clean lines, a fresh start.",
    decoration: "minimal",
    font: "sans",
    radius: "8px",
    vars: {
      "--gc-bg": "#f1f5ee",
      "--gc-bg-2": "#e2ebdd",
      "--gc-surface": "#fbfdf9",
      "--gc-ink": "#26352a",
      "--gc-muted": "#67776a",
      "--gc-accent": "#5f7f5a",
      "--gc-rule": "rgba(95,127,90,0.3)",
      "--gc-glow": "rgba(150,190,140,0.28)",
    },
  },

  // Diwali (3)
  {
    id: "diya-glow",
    occasion: "diwali",
    name: "Diya Glow",
    nameHi: "दीप की रोशनी",
    blurb: "Indigo night and a row of lit diyas.",
    decoration: "diya",
    font: "display",
    radius: "14px",
    vars: {
      "--gc-bg": "#161a3d",
      "--gc-bg-2": "#31245c",
      "--gc-surface": "#1f1f48",
      "--gc-ink": "#ffeed1",
      "--gc-muted": "#cbb7d6",
      "--gc-accent": "#f2b64b",
      "--gc-rule": "rgba(242,182,75,0.4)",
      "--gc-glow": "rgba(242,182,75,0.26)",
    },
  },
  {
    id: "rangoli-night",
    occasion: "diwali",
    name: "Rangoli Night",
    nameHi: "रंगोली की रात",
    blurb: "Maroon and gold with a rangoli motif.",
    decoration: "rangoli",
    font: "serif",
    radius: "12px",
    vars: {
      "--gc-bg": "#3a0f1c",
      "--gc-bg-2": "#6b1c2c",
      "--gc-surface": "#4a1422",
      "--gc-ink": "#ffe9c9",
      "--gc-muted": "#e0b79a",
      "--gc-accent": "#e8b34a",
      "--gc-rule": "rgba(232,179,74,0.42)",
      "--gc-glow": "rgba(232,179,74,0.24)",
    },
  },
  {
    id: "golden-lamps",
    occasion: "diwali",
    name: "Golden Lamps",
    nameHi: "स्वर्ण दीप",
    blurb: "Black and gold, glowing and premium.",
    decoration: "sparkle",
    font: "display",
    radius: "4px",
    vars: {
      "--gc-bg": "#14110c",
      "--gc-bg-2": "#2b2314",
      "--gc-surface": "#1f1a12",
      "--gc-ink": "#f8e9c8",
      "--gc-muted": "#c6ac80",
      "--gc-accent": "#e9c268",
      "--gc-rule": "rgba(233,194,104,0.42)",
      "--gc-glow": "rgba(233,194,104,0.22)",
    },
  },

  // Holi (2)
  {
    id: "gulal-splash",
    occasion: "holi",
    name: "Gulal Splash",
    nameHi: "गुलाल की छाप",
    blurb: "White canvas with bright gulal splashes.",
    decoration: "splash",
    font: "sans",
    radius: "24px",
    vars: {
      "--gc-bg": "#fffaf5",
      "--gc-bg-2": "#fff0e8",
      "--gc-surface": "#ffffff",
      "--gc-ink": "#3b2440",
      "--gc-muted": "#7d6780",
      "--gc-accent": "#d63384",
      "--gc-rule": "rgba(214,51,132,0.28)",
      "--gc-glow": "rgba(255,150,200,0.3)",
    },
  },
  {
    id: "rang-barsaat",
    occasion: "holi",
    name: "Rang Barsaat",
    nameHi: "रंगों की बरसात",
    blurb: "Deep pink with drops of every colour.",
    decoration: "splash",
    font: "display",
    radius: "20px",
    vars: {
      "--gc-bg": "#4c1039",
      "--gc-bg-2": "#7c1a52",
      "--gc-surface": "#5c1445",
      "--gc-ink": "#ffe9f5",
      "--gc-muted": "#e0aec9",
      "--gc-accent": "#ffd166",
      "--gc-rule": "rgba(255,209,102,0.38)",
      "--gc-glow": "rgba(255,120,190,0.28)",
    },
  },

  // Graduation (2)
  {
    id: "laurel-day",
    occasion: "graduation",
    name: "Laurel Day",
    nameHi: "लॉरेल दिवस",
    blurb: "Navy, gold laurels and a proud headline.",
    decoration: "laurel",
    font: "serif",
    radius: "8px",
    vars: {
      "--gc-bg": "#101a2e",
      "--gc-bg-2": "#1d2c48",
      "--gc-surface": "#152139",
      "--gc-ink": "#f1f5ff",
      "--gc-muted": "#a7b6d1",
      "--gc-accent": "#d9b45a",
      "--gc-rule": "rgba(217,180,90,0.36)",
      "--gc-glow": "rgba(217,180,90,0.2)",
    },
  },
  {
    id: "black-gold",
    occasion: "graduation",
    name: "Black & Gold",
    nameHi: "काला और सुनहरा",
    blurb: "A black-tie card with gold stars.",
    decoration: "sparkle",
    font: "display",
    radius: "4px",
    vars: {
      "--gc-bg": "#121212",
      "--gc-bg-2": "#232323",
      "--gc-surface": "#1a1a1a",
      "--gc-ink": "#f6edd7",
      "--gc-muted": "#b5a688",
      "--gc-accent": "#e2bf6a",
      "--gc-rule": "rgba(226,191,106,0.4)",
      "--gc-glow": "rgba(226,191,106,0.2)",
    },
  },

  // Congratulations (2)
  {
    id: "confetti-cheer",
    occasion: "congratulations",
    name: "Confetti Cheer",
    nameHi: "खुशियों की बौछार",
    blurb: "Bright confetti and a big cheerful headline.",
    decoration: "confetti",
    font: "sans",
    radius: "22px",
    vars: {
      "--gc-bg": "#fffdf4",
      "--gc-bg-2": "#fff3cf",
      "--gc-surface": "#fffef9",
      "--gc-ink": "#2f2a1c",
      "--gc-muted": "#7d7458",
      "--gc-accent": "#e07a1f",
      "--gc-rule": "rgba(224,122,31,0.28)",
      "--gc-glow": "rgba(255,210,90,0.34)",
    },
  },
  {
    id: "bold-hooray",
    occasion: "congratulations",
    name: "Bold Hooray",
    nameHi: "ज़ोरदार बधाई",
    blurb: "Sunburst yellow for a loud well done.",
    decoration: "burst",
    font: "display",
    radius: "18px",
    vars: {
      "--gc-bg": "#ffcf3f",
      "--gc-bg-2": "#ffb02e",
      "--gc-surface": "#fff3cd",
      "--gc-ink": "#3a2405",
      "--gc-muted": "#7b5410",
      "--gc-accent": "#c2410c",
      "--gc-rule": "rgba(58,36,5,0.24)",
      "--gc-glow": "rgba(255,255,220,0.4)",
    },
  },

  // Thank you (2)
  {
    id: "heartfelt-note",
    occasion: "thank-you",
    name: "Heartfelt Note",
    nameHi: "दिल की बात",
    blurb: "Warm cream, quiet and sincere.",
    decoration: "minimal",
    font: "serif",
    radius: "12px",
    vars: {
      "--gc-bg": "#fdf8ef",
      "--gc-bg-2": "#f4ead8",
      "--gc-surface": "#fffdf8",
      "--gc-ink": "#3a2f22",
      "--gc-muted": "#7f705c",
      "--gc-accent": "#a5643f",
      "--gc-rule": "rgba(165,100,63,0.28)",
      "--gc-glow": "rgba(200,150,100,0.18)",
    },
  },
  {
    id: "garden-gratitude",
    occasion: "thank-you",
    name: "Garden Gratitude",
    nameHi: "कृतज्ञ बगिया",
    blurb: "Green leaves, blush flowers and a soft thank you.",
    decoration: "florals",
    font: "display",
    radius: "20px",
    vars: {
      "--gc-bg": "#f2f7ef",
      "--gc-bg-2": "#e0ecdb",
      "--gc-surface": "#fbfdf9",
      "--gc-ink": "#2c3a2c",
      "--gc-muted": "#6b7a67",
      "--gc-accent": "#c16b7c",
      "--gc-rule": "rgba(193,107,124,0.28)",
      "--gc-glow": "rgba(170,210,160,0.28)",
    },
  },

  // Retirement (2)
  {
    id: "golden-years",
    occasion: "retirement",
    name: "Golden Years",
    nameHi: "सुनहरे साल",
    blurb: "Amber sunset for a well-earned rest.",
    decoration: "sun",
    font: "display",
    radius: "14px",
    vars: {
      "--gc-bg": "#fdf1de",
      "--gc-bg-2": "#f6d7ab",
      "--gc-surface": "#fffaf1",
      "--gc-ink": "#4a3016",
      "--gc-muted": "#8a683f",
      "--gc-accent": "#b8661f",
      "--gc-rule": "rgba(184,102,31,0.3)",
      "--gc-glow": "rgba(255,190,90,0.34)",
    },
  },
  {
    id: "next-chapter",
    occasion: "retirement",
    name: "Next Chapter",
    nameHi: "नया अध्याय",
    blurb: "Calm teal, clean type, new beginnings.",
    decoration: "minimal",
    font: "sans",
    radius: "10px",
    vars: {
      "--gc-bg": "#eef6f5",
      "--gc-bg-2": "#dcebea",
      "--gc-surface": "#fafefe",
      "--gc-ink": "#1f3b3a",
      "--gc-muted": "#5d7a78",
      "--gc-accent": "#2f7d74",
      "--gc-rule": "rgba(47,125,116,0.3)",
      "--gc-glow": "rgba(130,200,190,0.28)",
    },
  },
];

export function getCardTemplate(id: CardTemplateId): CardTemplateMeta {
  return CARD_TEMPLATES.find((template) => template.id === id) ?? CARD_TEMPLATES[0];
}

export function templatesForOccasion(occasion: CardOccasion): CardTemplateMeta[] {
  return CARD_TEMPLATES.filter((template) => template.occasion === occasion);
}

export function firstTemplateFor(occasion: CardOccasion): CardTemplateId {
  return templatesForOccasion(occasion)[0]?.id ?? CARD_TEMPLATES[0].id;
}

export function cardFontStack(font: CardTemplateMeta["font"]): string {
  switch (font) {
    case "display":
      return 'var(--font-display), "Times New Roman", serif';
    case "serif":
      return 'Georgia, "Times New Roman", serif';
    case "sans":
      return 'var(--font-inter), system-ui, sans-serif';
    case "hindi":
      return 'var(--font-hindi), var(--font-display), Georgia, serif';
  }
}
