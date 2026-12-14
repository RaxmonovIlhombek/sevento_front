import { useTranslation } from 'react-i18next'
import type { Invoice, InvoiceItem } from '../types'
import { formatMoney } from '../lib/format'
import { Button, Card, type Column, DataTable, Modal } from '@/shared/ui'

type InvoiceModalProps = {
  open: boolean
  invoice: Invoice | null
  onClose: () => void
  onPrint?: () => void
}

export function InvoiceModal({ open, invoice, onClose, onPrint }: InvoiceModalProps) {
  const { t } = useTranslation('account-statement')

  if (!open || !invoice) return null

  const columns: Column<InvoiceItem>[] = [
    {
      key: 'position',
      header: t('position'),
      cellClassName: 'text-center text-sm',
      render: (i) => i.position,
    },
    {
      key: 'product',
      header: t('product'),
      cellClassName: 'text-sm',
      render: (i) => `${i.product_name} (${i.product_sku})`,
    },
    {
      key: 'unit',
      header: t('unit'),
      cellClassName: 'text-sm text-slate-500',
      render: (i) => i.unit_code,
    },
    {
      key: 'qty',
      header: t('quantity'),
      className: 'text-right',
      cellClassName: 'text-right text-sm',
      render: (i) => i.quantity,
    },
    {
      key: 'price',
      header: t('unitPrice'),
      className: 'text-right',
      cellClassName: 'text-right text-sm',
      render: (i) => formatMoney(i.unit_price),
    },
    {
      key: 'discount',
      header: t('discount'),
      className: 'text-right',
      cellClassName: 'text-right text-sm',
      render: (i) => formatMoney(i.discount_amount),
    },
    {
      key: 'total',
      header: t('lineTotal'),
      className: 'text-right font-medium',
      cellClassName: 'text-right text-sm font-medium',
      render: (i) => formatMoney(i.line_total),
    },
  ]

  return (
    <Modal open={open} onClose={onClose} title={t('invoice', { number: invoice.number })}>
      <div className="space-y-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-sm">
          <div>
            <span className="text-slate-500">{t('invoiceNumber')}</span>
            <div className="font-mono font-semibold">{invoice.number}</div>
          </div>
          <div>
            <span className="text-slate-500">{t('date')}</span>
            <div>{invoice.completed_at}</div>
          </div>
          <div>
            <span className="text-slate-500">{t('customer')}</span>
            <div>{invoice.customer_name || t('noCustomer')}</div>
          </div>
          <div>
            <span className="text-slate-500">{t('branch')}</span>
            <div>{invoice.branch_name}</div>
          </div>
          <div>
            <span className="text-slate-500">{t('seller')}</span>
            <div>{invoice.seller_name}</div>
          </div>
          <div>
            <span className="text-slate-500">{t('currency')}</span>
            <div>{invoice.currency_code}</div>
          </div>
          <div>
            <span className="text-slate-500">{t('total')}</span>
            <div className="font-semibold tabular-nums">{formatMoney(invoice.total)}</div>
          </div>
        </div>

        <Card>
          <h3 className="mb-2 text-sm font-semibold">{t('items')}</h3>
          <DataTable columns={columns} rows={invoice.items} rowKey={(i) => i.position} />
        </Card>

        <div className="flex justify-end pt-3 border-t">
          <Button variant="outline" onClick={onClose}>
            {t('actions.close')}
          </Button>
          {onPrint && <Button onClick={onPrint}>{t('actions.print')}</Button>}
        </div>
      </div>
    </Modal>
  )
}

