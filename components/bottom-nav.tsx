"use client"

import { Home, LayoutGrid, ScrollText, Plus, Settings } from "lucide-react"
import { cn } from "@/lib/utils"

export type Tab = "home" | "games" | "history" | "topup" | "settings"

const items: { id: Tab; label: string; icon: typeof Home }[] = [
  { id: "home", label: "Главная", icon: Home },
  { id: "games", label: "Игры", icon: LayoutGrid },
  { id: "history", label: "История", icon: ScrollText },
  { id: "topup", label: "Пополнить", icon: Plus },
  { id: "settings", label: "Настройка", icon: Settings },
]

export function BottomNav({
  active,
  onChange,
}: {
  active: Tab
  onChange: (tab: Tab) => void
}) {
  return (
    <nav className="pointer-events-auto mx-3 mb-3 rounded-2xl border border-border bg-popover/90 px-2 py-2 shadow-lg backdrop-blur-md">
      <ul className="flex items-center justify-between gap-1">
        {items.map((item) => {
          const Icon = item.icon
          const isActive = active === item.id
          return (
            <li key={item.id} className="flex-1">
              <button
                type="button"
                onClick={() => onChange(item.id)}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "flex w-full flex-col items-center gap-1 rounded-xl px-1 py-1.5 transition-colors",
                  isActive
                    ? "bg-primary/15 text-primary"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                <Icon
                  className="size-5 shrink-0"
                  strokeWidth={isActive ? 2.4 : 2}
                  aria-hidden="true"
                />
                <span className="text-[10px] font-medium leading-none">
                  {item.label}
                </span>
              </button>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
