/* One made-up month. Every figure on the home page is computed from this list. */
export const MONTH = [
  { day: 2, name: "Salary credit", category: "Salary/Income", amount: 82000 },
  { day: 3, name: "Rent transfer", category: "Rent", amount: -24000 },
  { day: 5, name: "UPI · Swiggy", category: "Food & Dining", amount: -486 },
  { day: 7, name: "Electricity bill", category: "Utilities", amount: -2140 },
  { day: 10, name: "SIP instalment", category: "Investment", amount: -10000 },
  { day: 12, name: "UPI · Uber", category: "Transport", amount: -312.5 },
  { day: 14, name: "UPI · Zomato", category: "Food & Dining", amount: -614 },
  { day: 18, name: "Weekend shopping", category: "Shopping", amount: -5400 },
  { day: 21, name: "Metro card", category: "Transport", amount: -500 },
  { day: 24, name: "UPI · Swiggy", category: "Food & Dining", amount: -728 },
  { day: 28, name: "Mobile recharge", category: "Utilities", amount: -799 },
];

export const SPEND = MONTH.filter((t) => t.amount < 0);
export const TOTAL = SPEND.reduce((sum, t) => sum - t.amount, 0);

export const CATEGORIES = Array.from(new Set(SPEND.map((t) => t.category)))
  .map((name) => ({
    name,
    amount: SPEND.filter((t) => t.category === name).reduce((sum, t) => sum - t.amount, 0),
  }))
  .sort((a, b) => b.amount - a.amount);
