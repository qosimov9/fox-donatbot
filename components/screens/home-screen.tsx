"use client"

import { HeroCarousel } from "@/components/hero-carousel"
import { GameTile } from "@/components/game-tile"
import { games, type Game } from "@/lib/games-data"

export function HomeScreen({
  onSelectGame,
}: {
  onSelectGame: (game: Game) => void
}) {
  return (
    <div className="flex flex-col gap-5 pb-4">
      <HeroCarousel />

      <section className="px-5" aria-label="Каталог игр">
        <div className="grid grid-cols-3 gap-x-4 gap-y-5">
          {games.map((game) => (
            <GameTile key={game.id} game={game} onSelect={onSelectGame} />
          ))}
        </div>
      </section>
    </div>
  )
}
