import type { TemplateId } from "./types";

export type Decoration = "ornament" | "mandap" | "minimal" | "floral" | "grid" | "palace";

export type TemplateMeta = {
  id: TemplateId;
  name: string;
  nameHi: string;
  blurb: string;
  decoration: Decoration;
  font: "display" | "serif" | "sans" | "hindi";
  radius: string;
  vars: Record<string, string>;
};

export const WEDDING_TEMPLATES: TemplateMeta[] = [
  {
    id: "royal-wedding",
    name: "Royal Wedding",
    nameHi: "शाही विवाह",
    blurb: "Deep red and gold with ornamental borders.",
    decoration: "ornament",
    font: "display",
    radius: "2px",
    vars: {
      "--wi-bg": "#5c1119",
      "--wi-bg-2": "#7d1a24",
      "--wi-surface": "#6a141d",
      "--wi-ink": "#fdf3df",
      "--wi-muted": "#e7cfa8",
      "--wi-accent": "#d4af37",
      "--wi-rule": "rgba(212,175,55,0.55)",
      "--wi-glow": "rgba(212,175,55,0.22)",
    },
  },
  {
    id: "traditional-hindu",
    name: "Traditional Hindu",
    nameHi: "पारंपरिक हिंदू",
    blurb: "Mandap arch, marigold flowers and shubh muhurat styling.",
    decoration: "mandap",
    font: "hindi",
    radius: "14px",
    vars: {
      "--wi-bg": "#fff4e2",
      "--wi-bg-2": "#ffe3bf",
      "--wi-surface": "#fffaf1",
      "--wi-ink": "#5a2410",
      "--wi-muted": "#8a5230",
      "--wi-accent": "#c2410c",
      "--wi-rule": "rgba(194,65,12,0.35)",
      "--wi-glow": "rgba(234,88,12,0.18)",
    },
  },
  {
    id: "minimal-elegant",
    name: "Minimal Elegant",
    nameHi: "सादा सुरुचिपूर्ण",
    blurb: "Ivory paper, thin gold rules, quiet typography.",
    decoration: "minimal",
    font: "serif",
    radius: "0px",
    vars: {
      "--wi-bg": "#faf7f0",
      "--wi-bg-2": "#f2ece0",
      "--wi-surface": "#fdfbf7",
      "--wi-ink": "#2c2721",
      "--wi-muted": "#7b7266",
      "--wi-accent": "#a8873f",
      "--wi-rule": "rgba(168,135,63,0.35)",
      "--wi-glow": "rgba(168,135,63,0.12)",
    },
  },
  {
    id: "floral-wedding",
    name: "Floral Wedding",
    nameHi: "फूलों वाला विवाह",
    blurb: "Pastel pink, soft petals and romantic script.",
    decoration: "floral",
    font: "display",
    radius: "22px",
    vars: {
      "--wi-bg": "#fff1f4",
      "--wi-bg-2": "#ffe0e8",
      "--wi-surface": "#fff9fb",
      "--wi-ink": "#5b2436",
      "--wi-muted": "#9b6377",
      "--wi-accent": "#d46a8c",
      "--wi-rule": "rgba(212,106,140,0.35)",
      "--wi-glow": "rgba(244,143,177,0.25)",
    },
  },
  {
    id: "modern-wedding",
    name: "Modern Wedding",
    nameHi: "आधुनिक विवाह",
    blurb: "Clean type, sharp grid, almost no decoration.",
    decoration: "grid",
    font: "sans",
    radius: "6px",
    vars: {
      "--wi-bg": "#0f172a",
      "--wi-bg-2": "#1b2437",
      "--wi-surface": "#131c2e",
      "--wi-ink": "#f4f7fb",
      "--wi-muted": "#9aa8bf",
      "--wi-accent": "#7dd3fc",
      "--wi-rule": "rgba(125,211,252,0.3)",
      "--wi-glow": "rgba(125,211,252,0.16)",
    },
  },
  {
    id: "royal-palace",
    name: "Royal Palace",
    nameHi: "राजमहल",
    blurb: "Jharokha arches, jaali patterns and heritage gold.",
    decoration: "palace",
    font: "display",
    radius: "4px",
    vars: {
      "--wi-bg": "#3d2438",
      "--wi-bg-2": "#5a3346",
      "--wi-surface": "#472a3f",
      "--wi-ink": "#f7ecd8",
      "--wi-muted": "#d9bfa0",
      "--wi-accent": "#e0b463",
      "--wi-rule": "rgba(224,180,99,0.4)",
      "--wi-glow": "rgba(224,180,99,0.2)",
    },
  },
];

export function getTemplate(id: TemplateId): TemplateMeta {
  return WEDDING_TEMPLATES.find((t) => t.id === id) ?? WEDDING_TEMPLATES[0];
}

export function templateFontStack(font: TemplateMeta["font"]): string {
  switch (font) {
    case "display":
      return 'var(--font-display), "Times New Roman", serif';
    case "serif":
      return 'Georgia, "Times New Roman", serif';
    case "sans":
      return 'var(--font-sans), system-ui, sans-serif';
    case "hindi":
      return 'var(--font-hindi), var(--font-display), Georgia, serif';
  }
}
