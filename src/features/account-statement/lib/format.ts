import { formatNumber } from '@/shared/lib/money'

export function formatMoney(value: string | number, decimals = 2): string {
  return formatNumber(String(value), decimals)
}
