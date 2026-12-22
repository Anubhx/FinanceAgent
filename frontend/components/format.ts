export const rupees = (n: number) => {
  const digits = Number.isInteger(n) ? 0 : 2;
  const value = Math.abs(n).toLocaleString("en-IN", { minimumFractionDigits: digits, maximumFractionDigits: digits });
  return `${n < 0 ? "−" : ""}₹${value}`;
};
