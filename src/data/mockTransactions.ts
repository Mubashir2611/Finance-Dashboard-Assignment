import type { Transaction } from '../types/finance'

export const mockTransactions: Transaction[] = [
  { id: 't1', date: '2026-01-02', title: 'January Salary', category: 'Salary', type: 'income', amount: 4100 },
  { id: 't2', date: '2026-01-03', title: 'Apartment Rent', category: 'Rent', type: 'expense', amount: 1300 },
  { id: 't3', date: '2026-01-05', title: 'Groceries', category: 'Food', type: 'expense', amount: 220 },
  { id: 't4', date: '2026-01-08', title: 'Internet + Electricity', category: 'Utilities', type: 'expense', amount: 180 },
  { id: 't5', date: '2026-01-14', title: 'Client Website', category: 'Freelance', type: 'income', amount: 850 },
  { id: 't6', date: '2026-02-02', title: 'February Salary', category: 'Salary', type: 'income', amount: 4100 },
  { id: 't7', date: '2026-02-04', title: 'Apartment Rent', category: 'Rent', type: 'expense', amount: 1300 },
  { id: 't8', date: '2026-02-11', title: 'Pharmacy', category: 'Healthcare', type: 'expense', amount: 95 },
  { id: 't9', date: '2026-02-16', title: 'Weekly Shopping', category: 'Shopping', type: 'expense', amount: 310 },
  { id: 't10', date: '2026-02-18', title: 'Commute Pass', category: 'Transport', type: 'expense', amount: 70 },
  { id: 't11', date: '2026-03-02', title: 'March Salary', category: 'Salary', type: 'income', amount: 4100 },
  { id: 't12', date: '2026-03-03', title: 'Apartment Rent', category: 'Rent', type: 'expense', amount: 1300 },
  { id: 't13', date: '2026-03-09', title: 'Groceries', category: 'Food', type: 'expense', amount: 245 },
  { id: 't14', date: '2026-03-15', title: 'Design Gig', category: 'Freelance', type: 'income', amount: 540 },
  { id: 't15', date: '2026-03-20', title: 'Doctor Visit', category: 'Healthcare', type: 'expense', amount: 160 },
]
