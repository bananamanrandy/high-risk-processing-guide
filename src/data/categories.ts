export const categories = [
  {
    slug: "basics",
    name: "Basics",
    description:
      "How card networks and processors describe a high-risk merchant account, including reserves and published fees.",
  },
  {
    slug: "by-industry",
    name: "By Industry",
    description:
      "What Stripe, Square, and PayPal publish about CBD, vape, firearms, and supplements, and which processors say they board them.",
  },
  {
    slug: "contracts-fees",
    name: "Contracts & Fees",
    description:
      "Contract terms those companies publish: termination, renewal, reserves, and the Mastercard MATCH list.",
  },
  {
    slug: "account-shutdowns",
    name: "Account Shutdowns",
    description:
      "What Stripe and Square publish about holds, reserves, and payouts after an account is restricted or closed.",
  },
] as const;

export type CategorySlug = (typeof categories)[number]["slug"];

export function categoryBySlug(slug: string) {
  return categories.find((category) => category.slug === slug);
}
