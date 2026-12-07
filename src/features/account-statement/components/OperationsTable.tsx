import { useTranslation } from 'react-i18next'
import type { Operation } from '../types'
import { formatMoney } from '../lib/format'
import { type Column, DataTable, PageSpinner } from '@/shared/ui'

type OperationsTableProps = {
  rows: Operation[] | undefined
  loading: boolean
  onRowClick: (op: Operation) => void
}

const TYPE_LABELS: Record<string, string> = {
  SALE: "Sotuv",
  PAYMENT: "To'lov",
  RETURN: "Qaytarish",
}

export function OperationsTable({ rows, loading, onRowClick }: OperationsTableProps) {
  const { t } = useTranslation('account-statement')

  if (loading) return <PageSpinner />

  const columns: Column<Operation>[] = [
    {
      key: 'date',
      header: 'Sana',
      className: 'whitespace-nowrap',
      cellClassName: 'text-sm',
      render: (op) => op.date,
    },
    {
      key: 'type',
      header: 'Turi',
      className: 'whitespace-nowrap',
      cellClassName: 'text-sm',
      render: (op) => (
        <span className={cnType(op.type)}>{TYPE_LABELS[op.type]}</span>
      ),
    },
    {
      key: 'number',
      header: 'Raqam',
      className: 'whitespace-nowrap font-medium',
      cellClassName: 'text-sm',
      render: (op) => op.number,
    },
    {
      key: 'info',
      header: "Ma'lumot",
      cellClassName: 'text-sm',
      render: (op) => op.info,
    },
    {
      key: 'branch',
      header: 'Filial',
      className: 'whitespace-nowrap',
      cellClassName: 'text-sm text-slate-500',
      render: (op) => op.branch_name,
    },
    {
      key: 'debit',
      header: 'Kirim',
      className: 'text-right tabular-nums whitespace-nowrap',
      cellClassName: 'text-right text-sm tabular-nums',
      render: (op) => (op.debit > 0 ? formatMoney(op.debit) : '—'),
    },
    {
      key: 'credit',
      header: 'Chiqim',
      className: 'text-right tabular-nums whitespace-nowrap',
      cellClassName: 'text-right text-sm tabular-nums',
      render: (op) => (op.credit > 0 ? formatMoney(op.credit) : '—'),
    },
    {
      key: 'balance',
      header: 'Qoldiq',
      className: 'text-right tabular-nums font-medium whitespace-nowrap',
      cellClassName: 'text-right text-sm tabular-nums font-medium',
      render: (op) => formatMoney(op.balance_after),
    },
  ]

  return (
    <DataTable
      columns={columns}
      rows={rows}
      rowKey={(op) => op.id}
      loading={loading}
      emptyText="Operatsiyalar topilmadi"
      onRowClick={onRowClick}
    />
  )
}

function cnType(type: string): string {
  const base = 'inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium'
  if (type === 'SALE') return `${base} bg-amber-50 text-amber-700`
  if (type === 'PAYMENT') return `${base} bg-emerald-50 text-emerald-700`
  return `${base} bg-rose-50 text-rose-700`
}
