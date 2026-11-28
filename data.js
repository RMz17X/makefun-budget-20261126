// HomeBudget seed data — a real household month, November 2026.
// Amounts are USD. Categories, budgets, transactions, bills and goals
// are the figures the site shows on first load; the user can change them.
export const seed = {
  income: 4850,
  budgets: [
    { category: "Housing", budget: 1450, spent: 1450 },
    { category: "Food", budget: 720, spent: 486 },
    { category: "Transport", budget: 380, spent: 241 },
    { category: "Utilities", budget: 310, spent: 268 },
    { category: "Entertainment", budget: 200, spent: 176 },
    { category: "Health", budget: 240, spent: 95 },
    { category: "Savings", budget: 800, spent: 800 },
  ],
  transactions: [
    { id: 1, date: "2026-11-27", desc: "Salary — Northwind Studio", category: "Income", amount: 4850 },
    { id: 2, date: "2026-11-26", desc: "Weekly groceries — GreenMart", category: "Food", amount: -142 },
    { id: 3, date: "2026-11-25", desc: "Electricity bill", category: "Utilities", amount: -118 },
    { id: 4, date: "2026-11-24", desc: "Fuel — Shell", category: "Transport", amount: -46 },
    { id: 5, date: "2026-11-23", desc: "Rent", category: "Housing", amount: -1450 },
    { id: 6, date: "2026-11-22", desc: "Cinema — family night", category: "Entertainment", amount: -38 },
    { id: 7, date: "2026-11-21", desc: "Pharmacy", category: "Health", amount: -27 },
    { id: 8, date: "2026-11-20", desc: "Internet + phone", category: "Utilities", amount: -96 },
    { id: 9, date: "2026-11-19", desc: "School lunch top-up", category: "Food", amount: -64 },
    { id: 10, date: "2026-11-18", desc: "Bus pass — monthly", category: "Transport", amount: -58 },
    { id: 11, date: "2026-11-15", desc: "Transfer to savings", category: "Savings", amount: -800 },
    { id: 12, date: "2026-11-14", desc: "Restaurant — birthday", category: "Food", amount: -86 },
  ],
  bills: [
    { name: "Rent", amount: 1450, due: "Nov 23", paid: true },
    { name: "Electricity", amount: 118, due: "Nov 25", paid: true },
    { name: "Internet + phone", amount: 96, due: "Nov 20", paid: true },
    { name: "Water", amount: 54, due: "Nov 30", paid: false },
    { name: "Home insurance", amount: 82, due: "Dec 2", paid: false },
  ],
  goals: [
    { name: "Emergency fund", target: 5000, saved: 3200 },
    { name: "Family vacation", target: 1800, saved: 950 },
    { name: "New laptop", target: 1200, saved: 480 },
  ],
  monthly: [
    { month: "Jun", spent: 3120 },
    { month: "Jul", spent: 3380 },
    { month: "Aug", spent: 3260 },
    { month: "Sep", spent: 3510 },
    { month: "Oct", spent: 3290 },
    { month: "Nov", spent: 3412 },
  ],
};
export const categories = ["Housing", "Food", "Transport", "Utilities", "Entertainment", "Health", "Savings", "Income", "Other"];
