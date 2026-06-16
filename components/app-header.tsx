"use client"

import { Plus, User } from "lucide-react"

export function AppHeader({
  balance,
  onProfile,
  onTopUp,
}: {
  balance: number
  onProfile: () => void
  onTopUp: () => void
}) {
  return (
    <header className="px-5 pb-2 pt-3">
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={onProfile}
          aria-label="Профиль"
          className="flex size-9 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:bg-secondary"
        >
          <User className="size-5" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={onTopUp}
          className="flex items-center gap-2 rounded-full border border-border bg-card py-1 pl-3 pr-1 text-sm font-semibold"
        >
          <span className="tabular-nums">{balance.toLocaleString("ru-RU")}</span>
          <span className="text-xs text-muted-foreground">UZS</span>
          <span className="flex size-6 items-center justify-center rounded-full bg-primary text-primary-foreground">
            <Plus className="size-4" aria-hidden="true" />
          </span>
        </button>
      </div>

      <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-balance">
        FOX <span className="text-primary">DONAT</span>
      </h1>
    </header>
  )
}
