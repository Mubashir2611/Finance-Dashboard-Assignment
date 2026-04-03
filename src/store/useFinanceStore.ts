import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { mockTransactions } from '../data/mockTransactions'
import type { Filters, Role, Theme, Transaction } from '../types/finance'

const defaultFilters: Filters = {
  search: '',
  type: 'all',
  category: 'all',
  dateFrom: '',
  dateTo: '',
  sortBy: 'date-desc',
}

type FinanceState = {
  role: Role
  theme: Theme
  transactions: Transaction[]
  filters: Filters
  setRole: (role: Role) => void
  toggleTheme: () => void
  setFilters: (patch: Partial<Filters>) => void
  resetFilters: () => void
  addTransaction: (transaction: Omit<Transaction, 'id'>) => void
  editTransaction: (id: string, patch: Omit<Transaction, 'id'>) => void
  deleteTransaction: (id: string) => void
}

export const useFinanceStore = create<FinanceState>()(
  persist(
    (set) => ({
      role: 'viewer',
      theme: 'dark',
      transactions: mockTransactions,
      filters: defaultFilters,
      setRole: (role) => set({ role }),
      toggleTheme: () =>
        set((state) => ({
          theme: state.theme === 'light' ? 'dark' : 'light',
        })),
      setFilters: (patch) =>
        set((state) => ({
          filters: { ...state.filters, ...patch },
        })),
      resetFilters: () => set({ filters: defaultFilters }),
      addTransaction: (transaction) =>
        set((state) => ({
          transactions: [
            { ...transaction, id: crypto.randomUUID() },
            ...state.transactions,
          ],
        })),
      editTransaction: (id, patch) =>
        set((state) => ({
          transactions: state.transactions.map((item) =>
            item.id === id ? { ...item, ...patch } : item,
          ),
        })),
      deleteTransaction: (id) =>
        set((state) => ({
          transactions: state.transactions.filter((item) => item.id !== id),
        })),
    }),
    {
      name: 'finance-dashboard-storage',
      partialize: (state) => ({
        role: state.role,
        theme: state.theme,
        transactions: state.transactions,
      }),
    },
  ),
)
