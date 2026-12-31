export type Plan = {
  name: string;
  audience: string;
  price: string;
  monthlyPrice: string;
  description: string;
  actions: { label: string; href: string }[];
};

/** Prices are per user, per month. `price` is billed annually. */
export const plans: Plan[] = [
  {
    name: "Personal",
    audience: "Individual",
    price: "$15",
    monthlyPrice: "$20",
    description: "For individuals managing a conflict at home, at work or in daily life.",
    actions: [
      { label: "Free Trial", href: "/signup" },
      { label: "Buy It", href: "/signup" },
    ],
  },
  {
    name: "Group",
    audience: "Organizations",
    price: "$30",
    monthlyPrice: "$40",
    description: "For companies, schools, sports leagues and other groups that need help now or want to be ready.",
    actions: [{ label: "Contact Us", href: "/contact" }],
  },
  {
    name: "Nonprofit",
    audience: "Mission-driven",
    price: "$15",
    monthlyPrice: "$20",
    description: "For nonprofits that need help now or want to be ready.",
    actions: [{ label: "Contact Us", href: "/contact" }],
  },
];

/** Every plan includes the same features. */
export const planFeatures = [
  "4 conflict management sessions per month",
  "Edigital masks that mirror your expressions, for anyone shy about facing conflict",
  "Empowerment through direct compromise",
  "Early help, before a conflict escalates or leads to legal action",
  "Accountability, which is crucial for preventing future conflict",
  "A better chance of lasting personal and professional relationships",
];
