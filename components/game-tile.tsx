"use client"

import Image from "next/image"
import type { Game } from "@/lib/games-data"

export function GameTile({
  game,
  onSelect,
}: {
  game: Game
  onSelect: (game: Game) => void
}) {
  return (
    <button
      type="button"
      onClick={() => onSelect(game)}
      className="group flex flex-col items-center gap-2 text-center"
    >
      <span className="relative aspect-square w-full overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-transform group-active:scale-95">
        <Image
          src={game.image || "/placeholder.svg"}
          alt={game.name}
          fill
          sizes="(max-width: 480px) 33vw, 140px"
          className="object-cover"
        />
      </span>
      <span className="text-[11px] font-bold uppercase leading-tight tracking-wide text-foreground">
        {game.name}
      </span>
    </button>
  )
}
