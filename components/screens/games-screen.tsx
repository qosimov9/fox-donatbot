"use client"

import { useMemo, useState } from "react"
import { Search } from "lucide-react"
import { GameTile } from "@/components/game-tile"
import { games, type Game } from "@/lib/games-data"

export function GamesScreen({
  onSelectGame,
}: {
  onSelectGame: (game: Game) => void
}) {
  const [query, setQuery] = useState("")

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return games
    return games.filter(
      (g) =>
        g.name.toLowerCase().includes(q) ||
        g.category.toLowerCase().includes(q),
    )
  }, [query])

  return (
    <div className="flex flex-col gap-5 px-5 pb-4 pt-3">
      <div>
        <h1 className="text-2xl font-extrabold">Все игры</h1>
        <p className="text-sm text-muted-foreground">
          Выберите игру для пополнения
        </p>
      </div>

      <div className="relative">
        <Search
          className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
          aria-hidden="true"
        />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Поиск игры"
          aria-label="Поиск игры"
          className="w-full rounded-xl border border-border bg-input py-3 pl-9 pr-4 text-sm outline-none ring-primary/50 placeholder:text-muted-foreground focus:ring-2"
        />
      </div>

      {filtered.length > 0 ? (
        <div className="grid grid-cols-3 gap-x-4 gap-y-5">
          {filtered.map((game) => (
            <GameTile key={game.id} game={game} onSelect={onSelectGame} />
          ))}
        </div>
      ) : (
        <p className="py-10 text-center text-sm text-muted-foreground">
          Ничего не найдено
        </p>
      )}
    </div>
  )
}
