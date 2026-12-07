import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router'
import type { Operation } from '../types'
import { useAccountStatementCustomers } from '../hooks'
import { useStatement } from '../hooks'
import { useOperations } from '../hooks'
import { useBranches } from '@/features/settings/api/branches.api'
import { useAccountStatementStore } from '../store'
import { CustomerCardView } from '../components/CustomerCard'
import { StatementSummary } from '../components/StatementSummary'
import { OperationsTable } from '../components/OperationsTable'
import { InvoiceModal } from '../components/InvoiceModal'
import {
  Button,
  Card,
  Combobox,
  Input,
  Modal,
  Select,
} from '@/shared/ui'

export function AccountStatementPage() {
  const { t } = useTranslation('account-statement')
  const navigate = useNavigate()
  const [invoice, setInvoice] = useState<import('../types').Invoice | null>(null)
  const [invoiceOpen, setInvoiceOpen] = useState(false)

  const filters = useAccountStatementStore((s) => s.filters)
  const setFilters = useAccountStatementStore((s) => s.setFilters)

  const customers = useAccountStatementCustomers(
    { search: '', page: 1, page_size: 50 },
    true
  )
  const branches = useBranches({ page_size: 100 })
  const branchList = branches.data?.results ?? []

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

  const handleCustomerSelect = (value: string) => {
    const id = Number(value)
    setFilters({ customer: Number.isNaN(id) ? null : id })
  }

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
          <p className="text-sm text-slate-500">Mijozlar bilan o‘zaro hisob-kitoblarni solishtirish</p>
        </div>
      </div>

      {/* Filtrlar */}
      <Card className="p-4">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5 items-end">
          <div className="flex flex-col gap-1">
            <label className="text-xs font-medium text-slate-600">Mijoz</label>
            <Combobox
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
            <label className="text-xs font-medium text-slate-600">Filial</label>
            <Select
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
            <label className="text-xs font-medium text-slate-600">Boshlanish sanasi</label>
            <Input
              type="date"
              value={filters.date_from ?? ''}
              onChange={(e) => setFilters({ date_from: e.target.value || null })}
              className="w-full"
            />
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-xs font-medium text-slate-600">Tugash sanasi</label>
            <Input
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
              onClick={() => setFilters({ customer: null, branch: null, date_from: null, date_to: null })}
            >
              Tozalash
            </Button>
          </div>
        </div>
      </Card>

      {filters.customer && (
        <>
          <CustomerCardView card={customer as import('../types').CustomerCardListItem} />

          {statement.isPending ? (
            <div className="h-32 flex items-center justify-center"><span className="text-slate-500">{t('loading')}</span></div>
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

          <InvoiceModal
            open={invoiceOpen}
            invoice={invoice}
            onClose={() => setInvoiceOpen(false)}
          />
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
