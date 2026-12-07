import { keepPreviousData, useQuery } from '@tanstack/react-query'

import { accountStatementApi } from './api'
import { queryKeys } from '@/shared/api/queryKeys'
import type { PaginatedResponse } from './api'

export function useAccountStatementCustomers(params: object, enabled = true) {
  return useQuery<PaginatedResponse<import('./types').CustomerCardListItem>>({
    queryKey: ['account-statement', 'customers', params],
    queryFn: () => accountStatementApi.customers(params),
    placeholderData: keepPreviousData,
    enabled,
  })
}

export function useCustomerCard(id: number | string | null | undefined, branch?: number | null) {
  return useQuery({
    queryKey: ['account-statement', 'customer-card', id, branch],
    queryFn: () => accountStatementApi.customerCard(id, { branch }),
    enabled: id !== null && id !== undefined && id !== '',
  })
}

export function useStatement(params: {
  customer: number
  branch?: number | null
  date_from: string
  date_to: string
}) {
  return useQuery({
    queryKey: ['account-statement', 'statement', params],
    queryFn: () => accountStatementApi.statement(params),
    enabled: !!params.customer,
  })
}

export function useOperations(params: {
  customer: number
  branch?: number | null
  date_from: string
  date_to: string
}) {
  return useQuery({
    queryKey: ['account-statement', 'operations', params],
    queryFn: () => accountStatementApi.operations(params),
    enabled: !!params.customer,
  })
}
