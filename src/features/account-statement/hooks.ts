import { keepPreviousData, useQuery } from '@tanstack/react-query'

import { accountStatementApi } from './api'
import type { CustomerCardListItem } from './types'
import type { ListParams } from '@/shared/api/types'
import type { PaginatedResponse } from './api'

export function useAccountStatementCustomers(params: ListParams, enabled = true) {
  return useQuery<PaginatedResponse<CustomerCardListItem>>({
    queryKey: ['account-statement', 'customers', params],
    queryFn: () => accountStatementApi.customers(params),
    placeholderData: keepPreviousData,
    enabled,
  })
}

export function useCustomerCard(id: number | string | null | undefined, branch?: number | null) {
  const customerId = id
  return useQuery({
    queryKey: ['account-statement', 'customer-card', customerId, branch],
    queryFn: () => accountStatementApi.customerCard(customerId as number | string, { branch }),
    enabled: customerId !== null && customerId !== undefined && customerId !== '',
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
