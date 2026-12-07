import { create } from 'zustand'
import type { StatementFilters } from './types'

interface AccountStatementStore {
  filters: StatementFilters
  setFilters: (filters: Partial<StatementFilters>) => void
  resetFilters: () => void
}

const today = new Date()
const yyyy = today.getFullYear()
const mm = String(today.getMonth() + 1).padStart(2, '0')
const dd = String(today.getDate()).padStart(2, '0')

const initial: StatementFilters = {
  customer: null,
  branch: null,
  date_from: `${yyyy}-${mm}-01`,
  date_to: `${yyyy}-${mm}-${dd}`,
}

export const useAccountStatementStore = create<AccountStatementStore>((set) => ({
  filters: initial,
  setFilters: (partial) =>
    set((state) => ({ filters: { ...state.filters, ...partial } })),
  resetFilters: () => set({ filters: initial }),
}))
