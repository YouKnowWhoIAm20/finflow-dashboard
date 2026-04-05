import { MONTHS_SHORT } from '../data/mockData'

// ─── Formatting ──────────────────────────────────────────────────────────────

/**
 * Format a number as Indian Rupee currency
 * e.g. 85000 → "₹85,000"
 */
export function fmtINR(amount, compact = false) {
  if (compact) {
    if (amount >= 100000) return `₹${(amount / 100000).toFixed(1)}L`
    if (amount >= 1000)   return `₹${(amount / 1000).toFixed(0)}K`
    return `₹${amount}`
  }
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount)
}

/**
 * Format a date string to readable format
 * e.g. "2024-01-15" → "15 Jan 2024"
 */
export function fmtDate(dateStr) {
  const dt = new Date(dateStr)
  return dt.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
}

// ─── Aggregations ────────────────────────────────────────────────────────────

export function getTotalIncome(transactions) {
  return transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0)
}

export function getTotalExpenses(transactions) {
  return transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0)
}

export function getBalance(transactions) {
  return getTotalIncome(transactions) - getTotalExpenses(transactions)
}

/**
 * Returns monthly aggregated data for charts
 * [ { month: 'Jan', income: X, expenses: Y, balance: Z } ]
 */
export function getMonthlyData(transactions) {
  const byMonth = {}

  transactions.forEach(t => {
    const monthIndex = new Date(t.date).getMonth()
    const key = monthIndex
    if (!byMonth[key]) byMonth[key] = { month: MONTHS_SHORT[monthIndex], income: 0, expenses: 0 }
    if (t.type === 'income')  byMonth[key].income   += t.amount
    else                       byMonth[key].expenses += t.amount
  })

  return Object.keys(byMonth)
    .sort((a, b) => Number(a) - Number(b))
    .map(k => ({
      ...byMonth[k],
      balance: byMonth[k].income - byMonth[k].expenses,
    }))
}

/**
 * Returns spending breakdown by category, sorted by amount descending
 */
export function getCategoryBreakdown(transactions) {
  const expenseOnly = transactions.filter(t => t.type === 'expense')
  const totals = {}

  expenseOnly.forEach(t => {
    totals[t.category] = (totals[t.category] || 0) + t.amount
  })

  const total = Object.values(totals).reduce((a, b) => a + b, 0)

  return Object.entries(totals)
    .sort(([, a], [, b]) => b - a)
    .map(([category, amount]) => ({
      category,
      amount,
      percentage: total > 0 ? Math.round((amount / total) * 100) : 0,
    }))
}

/**
 * Derives key financial insights from transaction data
 */
export function getInsights(transactions) {
  const monthly   = getMonthlyData(transactions)
  const breakdown = getCategoryBreakdown(transactions)

  // Top spending category
  const topCategory = breakdown[0] ?? { category: 'N/A', amount: 0, percentage: 0 }

  // Month-over-month expense trend
  let monthlyTrend = null
  if (monthly.length >= 2) {
    const curr = monthly[monthly.length - 1]
    const prev = monthly[monthly.length - 2]
    const diff = curr.expenses - prev.expenses
    const pct  = prev.expenses > 0 ? Math.round((diff / prev.expenses) * 100) : 0
    monthlyTrend = { diff, pct, direction: diff > 0 ? 'up' : 'down', currMonth: curr.month, prevMonth: prev.month }
  }

  // Average monthly savings rate
  const avgIncome   = monthly.reduce((a, m) => a + m.income,   0) / (monthly.length || 1)
  const avgExpenses = monthly.reduce((a, m) => a + m.expenses, 0) / (monthly.length || 1)
  const savingsRate = avgIncome > 0 ? Math.round(((avgIncome - avgExpenses) / avgIncome) * 100) : 0

  // Largest single expense
  const expenseTxns  = transactions.filter(t => t.type === 'expense')
  const biggestTxn   = expenseTxns.sort((a, b) => b.amount - a.amount)[0] ?? null

  return { topCategory, monthlyTrend, savingsRate, biggestTxn, monthCount: monthly.length }
}

// ─── Filtering & Sorting ─────────────────────────────────────────────────────

export function filterTransactions(transactions, { type, search }) {
  let result = [...transactions]

  if (type && type !== 'all') {
    result = result.filter(t => t.type === type)
  }

  if (search && search.trim()) {
    const q = search.trim().toLowerCase()
    result = result.filter(t =>
      t.name.toLowerCase().includes(q) ||
      t.category.toLowerCase().includes(q)
    )
  }

  return result
}

export function sortTransactions(transactions, { column, direction }) {
  return [...transactions].sort((a, b) => {
    let va = a[column]
    let vb = b[column]

    if (column === 'amount') { va = Number(va); vb = Number(vb) }
    if (column === 'date')   { va = new Date(va); vb = new Date(vb) }

    if (va < vb) return direction === 'asc' ? -1 :  1
    if (va > vb) return direction === 'asc' ?  1 : -1
    return 0
  })
}
