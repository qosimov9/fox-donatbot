"use client"

import { CheckCircle2, Clock, XCircle, ScrollText } from "lucide-react"
import { transactions, type Transaction } from "@/lib/games-data"
import { cn } from "@/lib/utils"

function StatusBadge({ status }: { status: Transaction["status"] }) {
  const config = {
    Успешно: { icon: CheckCircle2, className: "text-primary" },
    "В обработке": { icon: Clock, className: "text-muted-foreground" },
    Отменён: { icon: XCircle, className: "text-destructive" },
  }[status]
  const Icon = config.icon
  return (
    <span className={cn("flex items-center gap-1 text-xs font-medium", config.className)}>
      <Icon className="size-3.5" aria-hidden="true" />
      {status}
    </span>
  )
}

export function HistoryScreen() {
  return (
    <div className="flex flex-col gap-4 px-5 pb-4 pt-3">
      <div>
        <h1 className="text-2xl font-extrabold">История</h1>
        <p className="text-sm text-muted-foreground">Ваши покупки и пополнения</p>
      </div>

      {transactions.length > 0 ? (
        <ul className="flex flex-col gap-3">
          {transactions.map((tx) => (
            <li
              key={tx.id}
              className="rounded-2xl border border-border bg-card p-4"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-bold uppercase tracking-wide">
                    {tx.game}
                  </p>
                  <p className="text-sm text-muted-foreground">{tx.item}</p>
                </div>
                <p className="shrink-0 text-sm font-bold tabular-nums">
                  {tx.amount.toLocaleString("ru-RU")} UZS
                </p>
              </div>
              <div className="mt-3 flex items-center justify-between">
                <StatusBadge status={tx.status} />
                <span className="text-xs text-muted-foreground">{tx.date}</span>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <div className="flex flex-col items-center gap-2 py-16 text-center">
          <ScrollText className="size-10 text-muted-foreground" aria-hidden="true" />
          <p className="text-sm text-muted-foreground">Пока нет операций</p>
        </div>
      )}
    </div>
  )
}
