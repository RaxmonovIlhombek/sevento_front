import type { Statement } from '../types'
import { formatMoney } from '../lib/format'
import { Card } from '@/shared/ui'

export function StatementSummary({ statement }: { statement: Statement }) {
  const closing = Number(statement.closing_balance)
  return (
    <Card className="p-4 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
      <div className="flex flex-col gap-1">
        <span className="text-xs text-slate-500">Davr boshidagi qoldiq</span>
        <span className="text-lg font-semibold tabular-nums">
          {formatMoney(statement.opening_balance)}
        </span>
      </div>
      <div className="flex flex-col gap-1">
        <span className="text-xs text-slate-500">Olgan tovarlari</span>
        <span className="text-lg font-semibold tabular-nums">
          {formatMoney(statement.total_sales)}
        </span>
      </div>
      <div className="flex flex-col gap-1">
        <span className="text-xs text-slate-500">To‘lagan pullari</span>
        <span className="text-lg font-semibold tabular-nums text-emerald-700">
          {formatMoney(statement.total_payments)}
        </span>
      </div>
      <div className="flex flex-col gap-1">
        <span className="text-xs text-slate-500">Qaytargan tovarlari</span>
        <span className="text-lg font-semibold tabular-nums">
          {formatMoney(statement.total_returns)}
        </span>
      </div>
      <div className="flex flex-col gap-1">
        <span className="text-xs text-slate-500">Davr oxiridagi qoldiq</span>
        <span
          className={`text-lg font-semibold tabular-nums ${closing > 0 ? 'text-red-700' : 'text-emerald-700'}`}
        >
          {formatMoney(statement.closing_balance)}
        </span>
      </div>
      <div className="flex flex-col gap-1">
        <span className="text-xs text-slate-500">Jami qarzdorlik</span>
        <span className="text-lg font-semibold tabular-nums">
          {formatMoney(statement.total_debt)}
        </span>
      </div>
    </Card>
  )
}

