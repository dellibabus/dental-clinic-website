const monthlyPrice = 29;
const rupees = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export const membership = {
  monthly: rupees.format(monthlyPrice),
  yearly: rupees.format(monthlyPrice * 12),
};
