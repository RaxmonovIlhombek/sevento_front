import { Inbox } from 'lucide-react'
import type { ReactNode } from 'react'

export function EmptyState({ text, action }: { text: string; action?: ReactNode }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-6 text-center text-slate-500">
      <div className="flex size-12 items-center justify-center rounded-full bg-slate-100">
        <Inbox className="size-5 text-slate-400" />
      </div>
      <p className="text-sm">{text}</p>
      {action}
    </div>
  )
}
