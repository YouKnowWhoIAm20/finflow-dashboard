import { useState, useEffect } from 'react'
import { useTransactions } from './hooks/useTransactions'
import { useToast } from './hooks/useToast'
import Sidebar from './components/layout/Sidebar'
import Topbar from './components/layout/Topbar'
import Dashboard from './pages/Dashboard'
import Transactions from './pages/Transactions'
import Insights from './pages/Insights'
import TransactionModal from './components/transactions/TransactionModal'
import DeleteConfirmModal from './components/transactions/DeleteConfirmModal'
import ToastContainer from './components/ui/ToastContainer'

export default function App() {
  const [page, setPage]               = useState('dashboard')
  const [role, setRole]               = useState('admin')
  const [theme, setTheme]             = useState(() => localStorage.getItem('finflow_theme') || 'light')
  const [modalOpen, setModalOpen]     = useState(false)
  const [editTarget, setEditTarget]   = useState(null)
  const [deleteTarget, setDeleteTarget] = useState(null) // transaction to confirm-delete

  const txnState = useTransactions()
  const { toasts, toast, removeToast } = useToast()

  // ── Theme ─────────────────────────────────────────────────────────────────
  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    localStorage.setItem('finflow_theme', theme)
  }, [theme])

  // ── Role ──────────────────────────────────────────────────────────────────
  function handleRoleChange(r) {
    setRole(r)
    toast(
      r === 'admin' ? 'Admin mode — full access enabled' : 'Viewer mode — read-only access',
      'info'
    )
  }

  // ── Add / Edit modal ──────────────────────────────────────────────────────
  function openAdd() { setEditTarget(null); setModalOpen(true) }
  function openEdit(txn) { setEditTarget(txn); setModalOpen(true) }

  function handleSave(data) {
    if (editTarget) {
      txnState.updateTransaction(editTarget.id, data)
      toast('Transaction updated', 'success')
    } else {
      txnState.addTransaction(data)
      toast('Transaction added', 'success')
    }
    setModalOpen(false)
  }

  // ── Delete with confirmation ───────────────────────────────────────────────
  function requestDelete(id) {
    const txn = txnState.transactions.find(t => t.id === id)
    if (txn) setDeleteTarget(txn)
  }

  function confirmDelete() {
    if (!deleteTarget) return
    txnState.deleteTransaction(deleteTarget.id)
    toast('Transaction deleted', 'error')
    setDeleteTarget(null)
  }

  // ── Routing ───────────────────────────────────────────────────────────────
  const pages = { dashboard: Dashboard, transactions: Transactions, insights: Insights }
  const PageComponent = pages[page] || Dashboard

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <Sidebar currentPage={page} onNavigate={setPage} />

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0, overflow: 'hidden' }}>
        <Topbar
          role={role}
          onRoleChange={handleRoleChange}
          theme={theme}
          onThemeToggle={() => setTheme(t => t === 'light' ? 'dark' : 'light')}
          pageTitle={page.charAt(0).toUpperCase() + page.slice(1)}
        />

        <main style={{ flex: 1, overflowY: 'auto', padding: '28px 28px 40px', background: 'var(--bg)' }}>
          <PageComponent
            transactions={txnState.transactions}
            filteredTransactions={txnState.filteredTransactions}
            filter={txnState.filter}
            setFilter={txnState.setFilter}
            sort={txnState.sort}
            toggleSort={txnState.toggleSort}
            role={role}
            onAdd={openAdd}
            onEdit={openEdit}
            onDelete={requestDelete}
          />
        </main>
      </div>

      {modalOpen && (
        <TransactionModal
          transaction={editTarget}
          onSave={handleSave}
          onClose={() => setModalOpen(false)}
        />
      )}

      {deleteTarget && (
        <DeleteConfirmModal
          transaction={deleteTarget}
          onConfirm={confirmDelete}
          onClose={() => setDeleteTarget(null)}
        />
      )}

      <ToastContainer toasts={toasts} onRemove={removeToast} />
    </div>
  )
}
