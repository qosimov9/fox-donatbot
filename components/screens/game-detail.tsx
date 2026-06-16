"use client"

import { useMemo, useState } from "react"
import Image from "next/image"
import { ChevronLeft, Check } from "lucide-react"
import type { Game } from "@/lib/games-data"
import { cn } from "@/lib/utils"

type Pack = { id: string; amount: string; price: number; bonus?: string }

function packsFor(game: Game): Pack[] {
  const unit =
    game.id === "pubg-mobile"
      ? "UC"
      : game.id === "roblox"
        ? "Robux"
        : game.id === "standoff-2" || game.id === "clash-of-clans"
          ? "золота"
          : game.id === "steam"
            ? "UZS на кошелёк"
            : "алмазов"

  const base = [
    { qty: 60, price: 11000 },
    { qty: 120, price: 21000, bonus: "+5%" },
    { qty: 275, price: 38000 },
    { qty: 565, price: 74000, bonus: "+10%" },
    { qty: 1100, price: 138000 },
    { qty: 2200, price: 268000, bonus: "+15%" },
  ]

  return base.map((b, i) => ({
    id: `${game.id}-${i}`,
    amount: `${b.qty} ${unit}`,
    price: b.price,
    bonus: b.bonus,
  }))
}

export function GameDetail({
  game,
  onBack,
  onContinue,
}: {
  game: Game
  onBack: () => void
  onContinue: (
    game: Game,
    pack: { amount: string; price: number; bonus?: string },
  ) => void
}) {
  const packs = useMemo(() => packsFor(game), [game])
  const [selected, setSelected] = useState<string | null>(null)

  const chosen = packs.find((p) => p.id === selected)

  return (
    <div className="flex flex-col gap-5 pb-4">
      <header className="px-5 pt-3">
        <button
          type="button"
          onClick={onBack}
          className="flex items-center gap-1 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <ChevronLeft className="size-5" aria-hidden="true" />
          Назад
        </button>
      </header>

      <section className="flex items-center gap-4 px-5">
        <span className="relative size-20 shrink-0 overflow-hidden rounded-2xl border border-border bg-card">
          <Image
            src={game.image || "/placeholder.svg"}
            alt={game.name}
            fill
            sizes="80px"
            className="object-cover"
          />
        </span>
        <div>
          <h1 className="text-xl font-extrabold uppercase tracking-wide">
            {game.name}
          </h1>
          <p className="text-sm text-muted-foreground">{game.category}</p>
        </div>
      </section>

      <section className="px-5" aria-label="Пакеты доната">
        <h2 className="mb-3 text-sm font-semibold">Выберите пакет</h2>
        <div className="grid grid-cols-2 gap-3">
          {packs.map((pack) => {
            const isActive = selected === pack.id
            return (
              <button
                key={pack.id}
                type="button"
                onClick={() => setSelected(pack.id)}
                className={cn(
                  "relative flex flex-col gap-1 rounded-xl border p-3 text-left transition-colors",
                  isActive
                    ? "border-primary bg-primary/10"
                    : "border-border bg-card hover:bg-secondary",
                )}
              >
                {pack.bonus && (
                  <span className="absolute right-2 top-2 rounded-full bg-primary px-1.5 py-0.5 text-[10px] font-bold text-primary-foreground">
                    {pack.bonus}
                  </span>
                )}
                {isActive && (
                  <span className="absolute right-2 top-2 flex size-5 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <Check className="size-3.5" aria-hidden="true" />
                  </span>
                )}
                <span className="text-sm font-bold">{pack.amount}</span>
                <span className="text-xs text-muted-foreground">
                  {pack.price.toLocaleString("ru-RU")} UZS
                </span>
              </button>
            )
          })}
        </div>
      </section>

      <section className="px-5">
        <button
          type="button"
          disabled={!chosen}
          onClick={() =>
            chosen &&
            onContinue(game, {
              amount: chosen.amount,
              price: chosen.price,
              bonus: chosen.bonus,
            })
          }
          className="w-full rounded-xl bg-primary py-3.5 text-sm font-bold text-primary-foreground transition-opacity disabled:opacity-40"
        >
          {chosen
            ? `Продолжить · ${chosen.price.toLocaleString("ru-RU")} UZS`
            : "Выберите пакет"}
        </button>
      </section>
    </div>
  )
}
