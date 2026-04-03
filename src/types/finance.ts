export type Role = 'viewer' | 'admin'
export type Theme = 'light' | 'dark'

export type TransactionType = 'income' | 'expense'

export type Category =
  | 'Salary'
  | 'Freelance'
  | 'Food'
  | 'Rent'
  | 'Utilities'
  | 'Shopping'
  | 'Transport'
  | 'Healthcare'

export interface Transaction {
  id: string
  date: string
  title: string
  category: Category
  type: TransactionType
  amount: number
}

export interface Filters {
  search: string
  type: 'all' | TransactionType
  category: 'all' | Category
  dateFrom: string
  dateTo: string
  sortBy: 'date-desc' | 'date-asc' | 'amount-desc' | 'amount-asc'
}
