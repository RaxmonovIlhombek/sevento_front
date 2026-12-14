import { api } from '@/shared/api/client'
import type { ListParams } from '@/shared/api/types'
import type {
  CustomerCard,
  CustomerCardListItem,
  Statement,
  Operation,
  Invoice,
  StatementFilters,
} from './types'

export const accountStatementApi = {
  customers: (params: ListParams) =>
    api.get<PaginatedResponse<CustomerCardListItem>>('/account-statement/customers/', params),

  customerCard: (id: number | string, query?: { branch?: number | null }) =>
    api.get<CustomerCard>(`/account-statement/customers/${id}/card/`, query),

  statement: (params: {
    customer: number
    branch?: number | null
    date_from: string
    date_to: string
  }) => api.get<Statement>('/account-statement/statement/', params),

  operations: (params: {
    customer: number
    branch?: number | null
    date_from: string
    date_to: string
  }) => api.get<Operation[]>('/account-statement/operations/', params),

  invoice: (id: number | string) => api.get<Invoice>(`/account-statement/invoices/${id}/`),

  /** Faktura PDF (blob). */
  invoicePdf: (id: number | string) => api.blob(`/account-statement/invoices/${id}/pdf/`),

  /** Hisobot Excel (blob). */
  statementExcel: (params: StatementFilters) =>
    api.file('/account-statement/statement/excel/', {
      customer: params.customer,
      branch: params.branch,
      date_from: params.date_from,
      date_to: params.date_to,
    }),
}

export interface PaginatedResponse<T> {
  count: number
  next: string | null
  previous: string | null
  results: T[]
}
