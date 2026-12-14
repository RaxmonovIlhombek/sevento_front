import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router'
import type { Operation } from '../types'
import {
  useAccountStatementCustomers,
  useCustomerCard,
  useOperations,
  useStatement,
} from '../hooks'
import { useAllBranches } from '@/features/settings'
import { useAccountStatementStore } from '../store'
import { CustomerCardView } from '../components/CustomerCard'
import { StatementSummary } from '../components/StatementSummary'
import { OperationsTable } from '../components/OperationsTable'
import { Button, Card, Combobox, Input, Select } from '@/shared/ui'

export function AccountStatementPage() {
  const { t } = useTranslation('account-statement')
  const navigate = useNavigate()

  const filters = useAccountStatementStore((s) => s.filters)
  const setFilters = useAccountStatementStore((s) => s.setFilters)

  const customers = useAccountStatementCustomers({ search: '', page: 1, page_size: 50 }, true)
  const branches = useAllBranches()
  const branchList = branches.data ?? []

  const statement = useStatement({
    customer: filters.customer ?? 0,
    branch: filters.branch ?? undefined,
    date_from: filters.date_from ?? '',
    date_to: filters.date_to ?? '',
  })

  const operations = useOperations({
    customer: filters.customer ?? 0,
    branch: filters.branch ?? undefined,
    date_from: filters.date_from ?? '',
    date_to: filters.date_to ?? '',
  })

  const customerData = Array.isArray(customers.data)
    ? customers.data
    : (customers.data?.results ?? [])
  const customer = customerData.find((c) => c.id === filters.customer) ?? null
  const customerCard = useCustomerCard(filters.customer, filters.branch)

  const handleOpenInvoice = (op: Operation) => {
    if (op.document_type === 'sale' && op.document_id) {
      navigate(`/sales/${op.document_id}`)
    }
  }

  return (
    <div className="mx-auto max-w-7xl space-y-4">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
        <div className="flex flex-col gap-1">
          <h1 className="text-xl font-semibold">Aktsiverka</h1>
          <p className="text-sm text-slate-500">
            Mijozlar bilan o‘zaro hisob-kitoblarni solishtirish
          </p>
        </div>
      </div>

      {/* Filtrlar */}
      <Card className="p-4">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5 items-end">
          <div className="flex flex-col gap-1">
            <span className="text-xs font-medium text-slate-600">Mijoz</span>
            <Combobox
              aria-label="Mijoz"
              value={customer}
              onChange={(c) => setFilters({ customer: c ? c.id : null })}
              options={customerData}
              getKey={(c) => c.id}
              getLabel={(c) => c.name}
              placeholder="Mijozni tanlang"
              className="w-full"
            />
          </div>
          <div className="flex flex-col gap-1">
            <label
              htmlFor="account-statement-branch"
              className="text-xs font-medium text-slate-600"
            >
              Filial
            </label>
            <Select
              id="account-statement-branch"
              value={filters.branch?.toString() ?? ''}
              onChange={(e) => setFilters({ branch: Number(e.target.value) || null })}
              className="w-full"
            >
              <option value="">Barcha filiallar</option>
              {branchList.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.name}
                </option>
              ))}
            </Select>
          </div>
          <div className="flex flex-col gap-1">
            <label
              htmlFor="account-statement-date-from"
              className="text-xs font-medium text-slate-600"
            >
              Boshlanish sanasi
            </label>
            <Input
              id="account-statement-date-from"
              type="date"
              value={filters.date_from ?? ''}
              onChange={(e) => setFilters({ date_from: e.target.value || null })}
              className="w-full"
            />
          </div>
          <div className="flex flex-col gap-1">
            <label
              htmlFor="account-statement-date-to"
              className="text-xs font-medium text-slate-600"
            >
              Tugash sanasi
            </label>
            <Input
              id="account-statement-date-to"
              type="date"
              value={filters.date_to ?? ''}
              onChange={(e) => setFilters({ date_to: e.target.value || null })}
              className="w-full"
            />
          </div>
          <div className="flex flex-col gap-1">
            <Button
              variant="secondary"
              className="w-full"
              onClick={() =>
                setFilters({ customer: null, branch: null, date_from: null, date_to: null })
              }
            >
              Tozalash
            </Button>
          </div>
        </div>
      </Card>

      {filters.customer && (
        <>
          {customerCard.isPending ? (
            <div className="flex h-32 items-center justify-center">
              <span className="text-slate-500">{t('loading')}</span>
            </div>
          ) : customerCard.data ? (
            <CustomerCardView card={customerCard.data} />
          ) : null}

          {statement.isPending ? (
            <div className="h-32 flex items-center justify-center">
              <span className="text-slate-500">{t('loading')}</span>
            </div>
          ) : (
            <Card className="p-4">
              <StatementSummary statement={statement.data!} />
            </Card>
          )}

          <Card>
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-sm font-semibold">Operatsiyalar tarixi</h2>
            </div>
            <OperationsTable
              rows={
                Array.isArray(operations.data)
                  ? operations.data
                  : ((operations.data as unknown as { results?: Operation[] })?.results ?? [])
              }
              loading={operations.isFetching}
              onRowClick={handleOpenInvoice}
            />
          </Card>
        </>
      )}

      {!filters.customer && (
        <div className="flex items-center justify-center h-96 rounded-xl border border-dashed border-slate-200 bg-slate-50 p-8 text-center">
          <p className="text-slate-500">{t('selectCustomerToStart')}</p>
        </div>
      )}
    </div>
  )
}
