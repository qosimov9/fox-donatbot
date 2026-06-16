"use client"

import { useState } from "react"
import { Wallet, Check } from "lucide-react"
import { topUpMethods, topUpPresets } from "@/lib/games-data"
import { cn } from "@/lib/utils"

export function TopUpScreen({
  balance,
  onTopUp,
}: {
  balance: number
  onTopUp: (amount: number) => void
}) {
  const [amount, setAmount] = useState<number>(50000)
  const [method, setMethod] = useState(topUpMethods[0].id)

  return (
    <div className="flex flex-col gap-5 px-5 pb-4 pt-3">
      <div>
        <h1 className="text-2xl font-extrabold">Пополнить баланс</h1>
        <p className="text-sm text-muted-foreground">
          Средства мгновенно зачислятся на счёт
        </p>
      </div>

      <div className="flex items-center gap-3 rounded-2xl border border-border bg-card p-4">
        <span className="flex size-11 items-center justify-center rounded-xl bg-primary/15 text-primary">
          <Wallet className="size-5" aria-hidden="true" />
        </span>
        <div>
          <p className="text-xs text-muted-foreground">Текущий баланс</p>
          <p className="text-lg font-extrabold tabular-nums">
            {balance.toLocaleString("ru-RU")} UZS
          </p>
        </div>
      </div>

      <div>
        <h2 className="mb-3 text-sm font-semibold">Сумма пополнения</h2>
        <div className="grid grid-cols-3 gap-3">
          {topUpPresets.map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => setAmount(preset)}
              className={cn(
                "rounded-xl border py-3 text-sm font-bold tabular-nums transition-colors",
                amount === preset
                  ? "border-primary bg-primary/10 text-primary"
                  : "border-border bg-card hover:bg-secondary",
              )}
            >
              {preset.toLocaleString("ru-RU")}
            </button>
          ))}
        </div>
        <input
          inputMode="numeric"
          value={amount ? amount.toString() : ""}
          onChange={(e) => setAmount(Number(e.target.value.replace(/\D/g, "")))}
          placeholder="Другая сумма"
          aria-label="Сумма пополнения"
          className="mt-3 w-full rounded-xl border border-border bg-input px-4 py-3 text-sm tabular-nums outline-none ring-primary/50 placeholder:text-muted-foreground focus:ring-2"
        />
      </div>

      <div>
        <h2 className="mb-3 text-sm font-semibold">Способ оплаты</h2>
        <ul className="flex flex-col gap-2">
          {topUpMethods.map((m) => {
            const isActive = method === m.id
            return (
              <li key={m.id}>
                <button
                  type="button"
                  onClick={() => setMethod(m.id)}
                  className={cn(
                    "flex w-full items-center justify-between rounded-xl border px-4 py-3 text-left transition-colors",
                    isActive
                      ? "border-primary bg-primary/10"
                      : "border-border bg-card hover:bg-secondary",
                  )}
                >
                  <span>
                    <span className="block text-sm font-semibold">{m.name}</span>
                    <span className="block text-xs text-muted-foreground">
                      {m.hint}
                    </span>
                  </span>
                  {isActive && (
                    <span className="flex size-5 items-center justify-center rounded-full bg-primary text-primary-foreground">
                      <Check className="size-3.5" aria-hidden="true" />
                    </span>
                  )}
                </button>
              </li>
            )
          })}
        </ul>
      </div>

      <button
        type="button"
        disabled={!amount || amount <= 0}
        onClick={() => onTopUp(amount)}
        className="w-full rounded-xl bg-primary py-3.5 text-sm font-bold text-primary-foreground transition-opacity disabled:opacity-40"
      >
        Пополнить на {amount ? amount.toLocaleString("ru-RU") : 0} UZS
      </button>
    </div>
  )
}
