/** The currency every price on the site is shown in. */
export const CURRENCY = {
  code: "INR",
  symbol: "₹",
  name: "Indian Rupee",
  locale: "en-IN",
};

/** Formats a whole amount, e.g. 12500 → "₹12,500". */
export const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat(CURRENCY.locale, {
    style: "currency",
    currency: CURRENCY.code,
    maximumFractionDigits: 0,
  }).format(amount);
};
