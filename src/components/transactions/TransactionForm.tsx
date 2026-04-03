import { useMemo, useState } from 'react'
import { useFinanceStore } from '../../store/useFinanceStore'
import type { Category, Transaction } from '../../types/finance'

type Props = {
  initial?: Transaction
  onClose: () => void
}

const categories: Category[] = [
  'Salary',
  'Freelance',
  'Food',
  'Rent',
  'Utilities',
  'Shopping',
  'Transport',
  'Healthcare',
]

export function TransactionForm({ initial, onClose }: Props) {
  const addTransaction = useFinanceStore((state) => state.addTransaction)
  const editTransaction = useFinanceStore((state) => state.editTransaction)

  const [form, setForm] = useState(() => ({
    date: initial?.date ?? new Date().toISOString().slice(0, 10),
    title: initial?.title ?? '',
    category: initial?.category ?? ('Food' as Category),
    type: initial?.type ?? ('expense' as const),
    amount: initial?.amount?.toString() ?? '',
  }))

  const isValid = useMemo(() => {
    return (
      form.title.trim().length > 1 &&
      Number(form.amount) > 0 &&
      form.date.length > 0
    )
  }, [form])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!isValid) return

    const payload = {
      date: form.date,
      title: form.title.trim(),
      category: form.category,
      type: form.type,
      amount: Number(form.amount),
    }

    if (initial) {
      editTransaction(initial.id, payload)
    } else {
      addTransaction(payload)
    }

    onClose()
  }

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-ink/45 p-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-xl rounded-2xl bg-white p-5 shadow-card dark:bg-slate-900"
      >
        <h3 className="font-heading text-2xl text-ink dark:text-slate-100">
          {initial ? 'Edit Transaction' : 'Add Transaction'}
        </h3>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <label className="text-sm font-medium text-ink dark:text-slate-100">
            Date
            <input
              type="date"
              value={form.date}
              onChange={(e) => setForm((prev) => ({ ...prev, date: e.target.value }))}
              className="mt-1 w-full rounded-lg border border-ink/20 bg-white px-3 py-2 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
              required
            />
          </label>

          <label className="text-sm font-medium text-ink dark:text-slate-100">
            Type
            <select
              value={form.type}
              onChange={(e) =>
                setForm((prev) => ({
                  ...prev,
                  type: e.target.value as 'income' | 'expense',
                }))
              }
              className="mt-1 w-full rounded-lg border border-ink/20 bg-white px-3 py-2 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
            >
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>
          </label>

          <label className="text-sm font-medium text-ink dark:text-slate-100 sm:col-span-2">
            Title
            <input
              type="text"
              value={form.title}
              onChange={(e) => setForm((prev) => ({ ...prev, title: e.target.value }))}
              placeholder="e.g. Grocery shopping"
              className="mt-1 w-full rounded-lg border border-ink/20 bg-white px-3 py-2 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
              required
            />
          </label>

          <label className="text-sm font-medium text-ink dark:text-slate-100">
            Category
            <select
              value={form.category}
              onChange={(e) =>
                setForm((prev) => ({
                  ...prev,
                  category: e.target.value as Category,
                }))
              }
              className="mt-1 w-full rounded-lg border border-ink/20 bg-white px-3 py-2 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </label>

          <label className="text-sm font-medium text-ink dark:text-slate-100">
            Amount
            <input
              type="number"
              min="1"
              value={form.amount}
              onChange={(e) => setForm((prev) => ({ ...prev, amount: e.target.value }))}
              className="mt-1 w-full rounded-lg border border-ink/20 bg-white px-3 py-2 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
              required
            />
          </label>
        </div>

        <div className="mt-6 flex justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-ink/20 px-4 py-2 font-semibold text-ink dark:border-slate-600 dark:text-slate-100"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={!isValid}
            className="rounded-lg bg-ink px-4 py-2 font-semibold text-white disabled:cursor-not-allowed disabled:opacity-50 dark:bg-slate-100 dark:text-slate-900"
          >
            {initial ? 'Save Changes' : 'Add Transaction'}
          </button>
        </div>
      </form>
    </div>
  )
}
