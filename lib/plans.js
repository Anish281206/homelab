export const plans = [
  {
    id: "basic",
    name: "Basic",
    price: "$0",
    description: "For getting started with a single device.",
    features: ["1 linked device", "100 GB storage", "Community support", "SSL tunnel"],
    popular: false
  },
  {
    id: "pro",
    name: "Pro",
    price: "$8",
    description: "For power users and growing home-labs.",
    features: ["5 linked devices", "1 TB storage", "Priority email support", "SSL tunnel + custom domain"],
    popular: true
  },
  {
    id: "team",
    name: "Team",
    price: "$20",
    description: "For families and shared households.",
    features: ["Unlimited devices", "4 TB storage", "Live chat + phone support", "Custom domain + backups"],
    popular: false
  }
];

export function getPlan(planId) {
  return plans.find((plan) => plan.id === planId) ?? null;
}
