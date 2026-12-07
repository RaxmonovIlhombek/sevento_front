/** Aktsiverka moduli uchun TypeScript tiplari (backend serializerlarga mos). */

export interface CustomerCardListItem {
  id: number
  name: string
  phone: string
  primary_branch_name: string | null
  outstanding_debt: string
  debt_base: string
}

export interface CustomerCard {
  id: number
  name: string
  phone: string
  address: string
  tin: string
  primary_branch_id: number | null
  primary_branch_name: string | null
  is_active: boolean
  total_sales: string
  total_payments: string
  total_returns: string
  outstanding_debt: string
  debt_base: string
}

export interface Statement {
  opening_balance: string
  total_sales: string
  total_payments: string
  total_returns: string
  closing_balance: string
  total_debt: string
}

export interface Operation {
  id: number
  date: string
  type: 'SALE' | 'PAYMENT' | 'RETURN'
  number: string
  info: string
  branch_id: number
  branch_name: string
  currency_code: string
  debit: string
  credit: string
  balance_after: string
  document_type: 'sale' | 'payment' | 'sale_return'
  document_id: number | null
}

export interface InvoiceItem {
  position: number
  product: number
  product_name: string
  product_sku: string
  unit_code: string
  quantity: string
  unit_price: string
  discount_amount: string
  line_total: string
}

export interface Invoice {
  number: string
  status: string
  branch: number
  branch_name: string
  seller: number
  seller_name: string
  customer: number | null
  customer_name: string | null
  currency: number
  currency_code: string
  subtotal: string
  discount_total: string
  total: string
  total_base: string
  paid_total: string
  debt_amount: string
  returned_total: string
  due_date: string | null
  completed_at: string
  note: string
  items: InvoiceItem[]
}

export interface StatementFilters {
  customer: number | null
  branch: number | null
  date_from: string | null
  date_to: string | null
}
