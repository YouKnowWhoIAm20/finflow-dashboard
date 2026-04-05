// ─── Mock Transactions ────────────────────────────────────────────────────────
// Realistic Indian financial data for a salaried professional over 3 months.
// All amounts in Indian Rupees (INR).

export const MOCK_TRANSACTIONS = [
  // ── January ──────────────────────────────────────────────────────────────
  { id: 1,  name: 'Salary Credit',       amount: 85000, type: 'income',  category: 'Salary',        date: '2024-01-01' },
  { id: 2,  name: 'Apartment Rent',      amount: 22000, type: 'expense', category: 'Housing',       date: '2024-01-03' },
  { id: 3,  name: 'Swiggy Order',        amount: 850,   type: 'expense', category: 'Food',          date: '2024-01-05' },
  { id: 4,  name: 'Metro Pass',          amount: 1200,  type: 'expense', category: 'Transport',     date: '2024-01-07' },
  { id: 5,  name: 'Freelance Project',   amount: 18000, type: 'income',  category: 'Freelance',     date: '2024-01-10' },
  { id: 6,  name: 'Netflix Subscription',amount: 649,   type: 'expense', category: 'Entertainment', date: '2024-01-12' },
  { id: 7,  name: 'Apollo Pharmacy',     amount: 1450,  type: 'expense', category: 'Health',        date: '2024-01-14' },
  { id: 8,  name: 'Zomato Gold',         amount: 299,   type: 'expense', category: 'Food',          date: '2024-01-16' },
  { id: 9,  name: 'Amazon Shopping',     amount: 4200,  type: 'expense', category: 'Shopping',      date: '2024-01-18' },
  { id: 10, name: 'Dividend Income',     amount: 3200,  type: 'income',  category: 'Investment',    date: '2024-01-20' },
  { id: 11, name: 'Grocery Store',       amount: 3800,  type: 'expense', category: 'Food',          date: '2024-01-22' },
  { id: 12, name: 'Electricity Bill',    amount: 1200,  type: 'expense', category: 'Housing',       date: '2024-01-24' },
  { id: 13, name: 'Petrol Fill',         amount: 2500,  type: 'expense', category: 'Transport',     date: '2024-01-26' },
  { id: 14, name: 'Gym Membership',      amount: 2500,  type: 'expense', category: 'Health',        date: '2024-01-28' },
  { id: 15, name: 'Steam Games',         amount: 1299,  type: 'expense', category: 'Entertainment', date: '2024-01-30' },

  // ── February ──────────────────────────────────────────────────────────────
  { id: 16, name: 'Salary Credit',       amount: 85000, type: 'income',  category: 'Salary',        date: '2024-02-01' },
  { id: 17, name: 'Apartment Rent',      amount: 22000, type: 'expense', category: 'Housing',       date: '2024-02-03' },
  { id: 18, name: 'Grocery Store',       amount: 3200,  type: 'expense', category: 'Food',          date: '2024-02-06' },
  { id: 19, name: 'Ola Cabs',            amount: 2100,  type: 'expense', category: 'Transport',     date: '2024-02-09' },
  { id: 20, name: 'Freelance Design',    amount: 25000, type: 'income',  category: 'Freelance',     date: '2024-02-12' },
  { id: 21, name: 'Gym Membership',      amount: 2500,  type: 'expense', category: 'Health',        date: '2024-02-14' },
  { id: 22, name: 'BookMyShow',          amount: 1200,  type: 'expense', category: 'Entertainment', date: '2024-02-17' },
  { id: 23, name: 'Flipkart Sale',       amount: 5600,  type: 'expense', category: 'Shopping',      date: '2024-02-20' },
  { id: 24, name: 'Electricity Bill',    amount: 1100,  type: 'expense', category: 'Housing',       date: '2024-02-22' },
  { id: 25, name: 'Zomato Orders',       amount: 2400,  type: 'expense', category: 'Food',          date: '2024-02-25' },
  { id: 26, name: 'Mutual Fund SIP',     amount: 5000,  type: 'income',  category: 'Investment',    date: '2024-02-27' },

  // ── March ──────────────────────────────────────────────────────────────
  { id: 27, name: 'Salary Credit',       amount: 85000, type: 'income',  category: 'Salary',        date: '2024-03-01' },
  { id: 28, name: 'Apartment Rent',      amount: 22000, type: 'expense', category: 'Housing',       date: '2024-03-02' },
  { id: 29, name: 'Zomato Orders',       amount: 4100,  type: 'expense', category: 'Food',          date: '2024-03-08' },
  { id: 30, name: 'Petrol',              amount: 3500,  type: 'expense', category: 'Transport',     date: '2024-03-11' },
  { id: 31, name: 'Freelance SEO',       amount: 12000, type: 'income',  category: 'Freelance',     date: '2024-03-14' },
  { id: 32, name: 'Doctor Visit',        amount: 800,   type: 'expense', category: 'Health',        date: '2024-03-16' },
  { id: 33, name: 'Spotify Premium',     amount: 119,   type: 'expense', category: 'Entertainment', date: '2024-03-19' },
  { id: 34, name: 'Myntra Haul',         amount: 7800,  type: 'expense', category: 'Shopping',      date: '2024-03-22' },
  { id: 35, name: 'Mutual Fund Return',  amount: 5000,  type: 'income',  category: 'Investment',    date: '2024-03-25' },
  { id: 36, name: 'Electricity Bill',    amount: 1350,  type: 'expense', category: 'Housing',       date: '2024-03-27' },
  { id: 37, name: 'Cafeteria Meals',     amount: 2800,  type: 'expense', category: 'Food',          date: '2024-03-29' },
]

// ─── Category Config ─────────────────────────────────────────────────────────
export const EXPENSE_CATEGORIES = ['Housing', 'Food', 'Transport', 'Health', 'Entertainment', 'Shopping']
export const INCOME_CATEGORIES  = ['Salary', 'Freelance', 'Investment']
export const ALL_CATEGORIES     = [...EXPENSE_CATEGORIES, ...INCOME_CATEGORIES]

export const CATEGORY_CONFIG = {
  Housing:       { color: '#4d6eff', bg: 'var(--accent-soft)',  text: 'var(--accent-text)',  icon: '🏠' },
  Food:          { color: '#e8a020', bg: 'var(--amber-soft)',   text: 'var(--amber-text)',   icon: '🍽️' },
  Transport:     { color: '#2db87a', bg: 'var(--green-soft)',   text: 'var(--green-text)',   icon: '🚗' },
  Health:        { color: '#e85555', bg: 'var(--red-soft)',     text: 'var(--red-text)',     icon: '💊' },
  Entertainment: { color: '#9b5de5', bg: '#f3e8ff',             text: '#6b2499',             icon: '🎬' },
  Shopping:      { color: '#378add', bg: '#e6f0ff',             text: '#1a4aab',             icon: '🛍️' },
  Salary:        { color: '#2db87a', bg: 'var(--green-soft)',   text: 'var(--green-text)',   icon: '💼' },
  Freelance:     { color: '#4d6eff', bg: 'var(--accent-soft)',  text: 'var(--accent-text)',  icon: '💻' },
  Investment:    { color: '#e8a020', bg: 'var(--amber-soft)',   text: 'var(--amber-text)',   icon: '📈' },
}

export const MONTHS_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
