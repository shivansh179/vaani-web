/** One place for details that change: contact address, prices, limits. */
export const site = {
  name: "Vaani",
  nameHindi: "वाणी",
  // Replace with your real address before publishing.
  email: "hello@example.com",
  url: "https://vaani.example.com",
  plans: {
    free: { hours: 3 },
    pro: { price: "₹1,999", period: "per year", hours: 15, monthly: "about ₹167 a month" },
  },
};

export const mailto = (subject: string) =>
  `mailto:${site.email}?subject=${encodeURIComponent(subject)}`;
