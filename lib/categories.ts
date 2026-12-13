export type Category = {
  id: string;
  name: string;
  nameHi: string;
  description: string;
  icon: string;
  templates: number;
  href?: string;
  featured?: boolean;
};

/** 11 occasions, 31 templates in total, six of them wedding invitations. */
export const CATEGORIES: Category[] = [
  {
    id: "wedding-invitations",
    name: "Wedding Invitations",
    nameHi: "शादी का निमंत्रण",
    description:
      "Create beautiful personalized digital wedding invitations and share your special day with family and friends.",
    icon: "💍",
    templates: 6,
    href: "/wedding-invitations",
    featured: true,
  },
  {
    id: "birthday",
    name: "Birthday",
    nameHi: "जन्मदिन",
    description: "Warm birthday cards for every age.",
    icon: "🎂",
    templates: 4,
    href: "/cards/create?occasion=birthday",
  },
  {
    id: "anniversary",
    name: "Anniversary",
    nameHi: "सालगिरह",
    description: "Celebrate years together.",
    icon: "💐",
    templates: 3,
    href: "/cards/create?occasion=anniversary",
  },
  {
    id: "baby-shower",
    name: "Baby Shower",
    nameHi: "गोद भराई",
    description: "Soft cards for a new arrival.",
    icon: "🍼",
    templates: 2,
    href: "/cards/create?occasion=baby-shower",
  },
  {
    id: "housewarming",
    name: "Housewarming",
    nameHi: "गृह प्रवेश",
    description: "Invite family to your new home.",
    icon: "🏠",
    templates: 3,
    href: "/cards/create?occasion=housewarming",
  },
  {
    id: "diwali",
    name: "Diwali",
    nameHi: "दिवाली",
    description: "Festival greetings full of light.",
    icon: "🪔",
    templates: 3,
    href: "/cards/create?occasion=diwali",
  },
  {
    id: "holi",
    name: "Holi",
    nameHi: "होली",
    description: "Bright cards full of colour.",
    icon: "🎨",
    templates: 2,
    href: "/cards/create?occasion=holi",
  },
  {
    id: "graduation",
    name: "Graduation",
    nameHi: "स्नातक",
    description: "Mark the big day in style.",
    icon: "🎓",
    templates: 2,
    href: "/cards/create?occasion=graduation",
  },
  {
    id: "congratulations",
    name: "Congratulations",
    nameHi: "बधाई",
    description: "Say well done with a card.",
    icon: "🎉",
    templates: 2,
    href: "/cards/create?occasion=congratulations",
  },
  {
    id: "thank-you",
    name: "Thank You",
    nameHi: "धन्यवाद",
    description: "A simple, sincere thank you.",
    icon: "🙏",
    templates: 2,
    href: "/cards/create?occasion=thank-you",
  },
  {
    id: "retirement",
    name: "Retirement",
    nameHi: "सेवानिवृत्ति",
    description: "Honour a long working life.",
    icon: "🌅",
    templates: 2,
    href: "/cards/create?occasion=retirement",
  },
];

export const TOTAL_TEMPLATES = CATEGORIES.reduce((sum, category) => sum + category.templates, 0);
