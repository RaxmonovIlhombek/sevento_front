import { useParams } from 'react-router'
import { useTranslation } from 'react-i18next'
import { useCustomerCard } from '../hooks'
import { useAccountStatementStore } from '../store'
import { CustomerCardView } from '../components/CustomerCard'
import { StatementSummary } from '../components/StatementSummary'
import { OperationsTable } from '../components/OperationsTable'
import { Card } from '@/shared/ui'

export function CustomerCardPage() {
  const { t } = useTranslation('account-statement')
  const { id } = useParams()
  const setFilters = useAccountStatementStore((s) => s.setFilters)

  const customer = useCustomerCard(id ?? undefined, undefined)

  if (customer.isPending)
    return <div className="flex items-center justify-center h-64">{t('loading')}</div>
  if (!customer.data)
    return <div className="flex items-center justify-center h-64">{t('customerNotFound')}</div>

  const c = customer.data
  setFilters({ customer: c.id })

  return (
    <div className="mx-auto max-w-6xl space-y-4">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
        <div className="flex flex-col gap-1">
          <h1 className="text-xl font-semibold">{t('customerCard', { name: c.name })}</h1>
          <p className="text-sm text-slate-500">
            {c.phone} · {c.tin || t('noTin')} · {c.address || t('noAddress')}
          </p>
        </div>
      </div>

      <Card className="p-4">
        <CustomerCardView card={c} />
      </Card>

      <Card className="p-4">
        <h2 className="mb-2 text-sm font-semibold">{t('statement')}</h2>
        <StatementSummary
          statement={{
            opening_balance: '0',
            total_sales: c.total_sales,
            total_payments: c.total_payments,
            total_returns: c.total_returns,
            closing_balance: c.outstanding_debt,
            total_debt: c.outstanding_debt,
          }}
        />
      </Card>

      <Card>
        <h2 className="mb-2 text-sm font-semibold">{t('operations')}</h2>
        <OperationsTable rows={[]} loading={false} onRowClick={() => {}} />
      </Card>
    </div>
  )
}

