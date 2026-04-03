import { useMemo, useState } from 'react'
import { useFinanceStore } from '../../store/useFinanceStore'
import type { Transaction } from '../../types/finance'
import { EmptyState } from '../ui/EmptyState'
import { TransactionForm } from './TransactionForm'

type Props = {
  rows: Transaction[]
}

function downloadFile(filename: string, mimeType: string, content: string) {
  const blob = new Blob([content], { type: mimeType })
  const url = URL.createObjectURL(blob)
  const anchor = document.createElement('a')
  anchor.href = url
  anchor.download = filename
  anchor.click()
  URL.revokeObjectURL(url)
}

export function TransactionsTable({ rows }: Props) {
  const role = useFinanceStore((state) => state.role)
  const deleteTransaction = useFinanceStore((state) => state.deleteTransaction)

  const [showAddForm, setShowAddForm] = useState(false)
  const [editing, setEditing] = useState<Transaction | null>(null)

  const totalRows = useMemo(() => rows.length, [rows])

  const exportCsv = () => {
    const header = ['date', 'title', 'category', 'type', 'amount']
    const csvRows = rows.map((row) =>
      [row.date, row.title, row.category, row.type, row.amount]
        .map((value) => `"${String(value).replace(/"/g, '""')}"`)
        .join(','),
    )
    const csv = [header.join(','), ...csvRows].join('\n')
    downloadFile('transactions.csv', 'text/csv;charset=utf-8', csv)
  }

  const exportJson = () => {
    const json = JSON.stringify(rows, null, 2)
    downloadFile('transactions.json', 'application/json;charset=utf-8', json)
  }

  return (
    <section className="rounded-2xl border border-white/80 bg-white/80 p-4 shadow-card dark:border-slate-700 dark:bg-slate-900/80">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <h2 className="font-heading text-xl text-ink dark:text-slate-100">Transactions</h2>
          <p className="text-sm text-ink/60 dark:text-slate-300">{totalRows} records found</p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={exportCsv}
            className="rounded-lg border border-ink/20 px-3 py-2 text-sm font-semibold text-ink dark:border-slate-600 dark:text-slate-100"
          >
            Export CSV
          </button>
          <button
            onClick={exportJson}
            className="rounded-lg border border-ink/20 px-3 py-2 text-sm font-semibold text-ink dark:border-slate-600 dark:text-slate-100"
          >
            Export JSON
          </button>

          {role === 'admin' && (
            <button
              onClick={() => setShowAddForm(true)}
              className="rounded-lg bg-ink px-4 py-2 font-semibold text-white transition hover:scale-[1.02] dark:bg-slate-100 dark:text-slate-900"
            >
              Add Transaction
            </button>
          )}
        </div>
      </div>

      {rows.length === 0 ? (
        <EmptyState
          title="No transactions match your filters"
          description="Try changing filters or adding a new transaction as Admin."
        />
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead>
              <tr className="border-b border-ink/10 text-left text-ink/70 dark:border-slate-700 dark:text-slate-300">
                <th className="py-3">Date</th>
                <th className="py-3">Title</th>
                <th className="py-3">Category</th>
                <th className="py-3">Type</th>
                <th className="py-3 text-right">Amount</th>
                {role === 'admin' && <th className="py-3 text-right">Actions</th>}
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.id} className="border-b border-ink/10 last:border-0 dark:border-slate-800">
                  <td className="py-3 text-ink/80 dark:text-slate-300">{row.date}</td>
                  <td className="py-3 font-medium text-ink dark:text-slate-100">{row.title}</td>
                  <td className="py-3 text-ink/80 dark:text-slate-300">{row.category}</td>
                  <td className="py-3">
                    <span
                      className={`rounded-full px-2 py-1 text-xs font-semibold ${
                        row.type === 'income'
                          ? 'bg-mint/15 text-mint'
                          : 'bg-coral/15 text-coral'
                      }`}
                    >
                      {row.type}
                    </span>
                  </td>
                  <td
                    className={`py-3 text-right font-semibold ${
                      row.type === 'income' ? 'text-mint' : 'text-coral'
                    }`}
                  >
                    ${row.amount.toFixed(0)}
                  </td>

                  {role === 'admin' && (
                    <td className="py-3">
                      <div className="flex justify-end gap-2">
                        <button
                          onClick={() => setEditing(row)}
                          className="rounded-lg border border-ink/20 px-3 py-1 font-semibold text-ink dark:border-slate-600 dark:text-slate-100"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => deleteTransaction(row.id)}
                          className="rounded-lg border border-coral/30 px-3 py-1 font-semibold text-coral"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {showAddForm && <TransactionForm onClose={() => setShowAddForm(false)} />}
      {editing && <TransactionForm initial={editing} onClose={() => setEditing(null)} />}
    </section>
  )
}
