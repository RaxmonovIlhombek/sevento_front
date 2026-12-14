import { useState } from 'react'

import { formatMoney } from '@/shared/lib/money'

import { useCreateDeal, useDeals } from '../api/crm.api'

const STAGE_LABEL: Record<string, string> = {
  prospecting: 'Izlash',
  qualification: 'Malakalash',
  proposal: 'Taklif',
  negotiation: 'Muzokara',
  won: 'Yutildi',
  lost: "Yo'qotildi",
}

export function DealsPage() {
  const { data, isPending } = useDeals({ page: 1, page_size: 50 })
  const create = useCreateDeal()
  const [name, setName] = useState('')
  const [stage, setStage] = useState('proposal')
  const [amount, setAmount] = useState('')
  const rows = data?.results ?? []
  return (
    <div className="p-4">
      <h1 className="text-xl font-bold mb-4">Bitimlar (Deal)</h1>
      <form
        className="mb-4 flex flex-wrap gap-2"
        onSubmit={(e) => {
          e.preventDefault()
          if (!name.trim()) return
          create.mutate(
            { name: name.trim(), stage, amount: amount.trim() || '0' },
            {
              onSuccess: () => {
                setName('')
                setAmount('')
              },
            },
          )
        }}
      >
        <input
          className="border px-2 py-1"
          placeholder="Bitim nomi"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <select
          className="border px-2 py-1"
          value={stage}
          onChange={(e) => setStage(e.target.value)}
        >
          {Object.entries(STAGE_LABEL).map(([k, v]) => (
            <option key={k} value={k}>
              {v}
            </option>
          ))}
        </select>
        <input
          className="border px-2 py-1"
          placeholder="Summa ($)"
          type="number"
          step="0.01"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        <button
          type="submit"
          disabled={create.isPending}
          className="rounded bg-blue-600 px-3 py-1 text-white disabled:opacity-50"
        >
          Qo'shish
        </button>
      </form>
      {isPending && <p>Yuklanmoqda...</p>}
      <table className="w-full border">
        <thead>
          <tr className="bg-gray-100">
            <th className="border px-2">Nomi</th>
            <th className="border px-2">Bosqich</th>
            <th className="border px-2">Summa</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((d) => (
            <tr key={d.id}>
              <td className="border px-2">{d.name}</td>
              <td className="border px-2">{STAGE_LABEL[d.stage ?? ''] ?? d.stage ?? ''}</td>
              <td className="border px-2">{formatMoney(d.amount, '$')}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
