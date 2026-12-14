import type { CustomerCard } from '../types'
import { formatMoney } from '../lib/format'
import { Card, Badge } from '@/shared/ui'

export function CustomerCardView({ card }: { card: CustomerCard }) {
  const debt = Number(card.outstanding_debt ?? 0)
  return (
    <Card className="p-4">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="space-y-1">
          <h2 className="text-lg font-semibold">{card.name}</h2>
          <p className="text-sm text-slate-500">
            {[card.phone, card.tin ? `STIR: ${card.tin}` : null, card.address || null]
              .filter(Boolean)
              .join(' · ') || 'Maʼlumot kiritilmagan'}
          </p>
          {card.primary_branch_name && (
            <p className="text-sm text-slate-500">Filial: {card.primary_branch_name}</p>
          )}
        </div>
        <div className="flex flex-wrap items-center gap-4 md:justify-end">
          {card.total_sales !== undefined && (
            <div className="text-right">
              <div className="text-xs text-slate-500">Olgan tovarlari</div>
              <div className="text-sm font-semibold tabular-nums">
                {formatMoney(card.total_sales)}
              </div>
            </div>
          )}
          {card.total_payments !== undefined && (
            <div className="text-right">
              <div className="text-xs text-slate-500">To‘lagan pullari</div>
              <div className="text-sm font-semibold tabular-nums text-emerald-700">
                {formatMoney(card.total_payments)}
              </div>
            </div>
          )}
          <div className="text-right">
            <div className="text-xs text-slate-500">Joriy qarzdorlik</div>
            <div
              className={`text-base font-semibold tabular-nums ${debt > 0 ? 'text-red-700' : 'text-emerald-700'}`}
            >
              {formatMoney(card.outstanding_debt)}
            </div>
          </div>
          <Badge variant={debt > 0 ? 'destructive' : 'secondary'}>
            {debt > 0 ? 'Qarzdor' : 'Qarzi yo‘q'}
          </Badge>
        </div>
      </div>
    </Card>
  )
}

