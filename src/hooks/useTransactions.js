import { useState, useCallback, useMemo } from 'react'
import { MOCK_TRANSACTIONS } from '../data/mockData'
import { filterTransactions, sortTransactions } from '../utils/finance'

const STORAGE_KEY = 'finflow_transactions'

// Load from localStorage, fall back to seed data
function loadTransactions() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) return JSON.parse(stored)
  } catch (_) { /* ignore */ }
  return MOCK_TRANSACTIONS
}

function persistTransactions(txns) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(txns))
  } catch (_) { /* ignore if storage full */ }
}

export function useTransactions() {
  const [transactions, setTransactions] = useState(loadTransactions)
  const [filter, setFilter]             = useState({ type: 'all', search: '' })
  const [sort, setSort]                 = useState({ column: 'date', direction: 'desc' })

  // Persist to localStorage whenever transactions change
  const updateTransactions = useCallback((updater) => {
    setTransactions(prev => {
      const next = typeof updater === 'function' ? updater(prev) : updater
      persistTransactions(next)
      return next
    })
  }, [])

  // ── CRUD ──────────────────────────────────────────────────────────────────

  const addTransaction = useCallback((txn) => {
    updateTransactions(prev => [
      ...prev,
      { ...txn, id: Date.now() },
    ])
  }, [updateTransactions])

  const updateTransaction = useCallback((id, updates) => {
    updateTransactions(prev =>
      prev.map(t => t.id === id ? { ...t, ...updates } : t)
    )
  }, [updateTransactions])

  const deleteTransaction = useCallback((id) => {
    updateTransactions(prev => prev.filter(t => t.id !== id))
  }, [updateTransactions])

  const resetToSeed = useCallback(() => {
    updateTransactions(MOCK_TRANSACTIONS)
  }, [updateTransactions])

  // ── Sorting ───────────────────────────────────────────────────────────────

  const toggleSort = useCallback((column) => {
    setSort(prev => ({
      column,
      direction: prev.column === column && prev.direction === 'desc' ? 'asc' : 'desc',
    }))
  }, [])

  // ── Derived/Filtered List ─────────────────────────────────────────────────

  const filteredTransactions = useMemo(() => {
    const filtered = filterTransactions(transactions, filter)
    return sortTransactions(filtered, sort)
  }, [transactions, filter, sort])

  return {
    transactions,
    filteredTransactions,
    filter,
    setFilter,
    sort,
    toggleSort,
    addTransaction,
    updateTransaction,
    deleteTransaction,
    resetToSeed,
  }
}
