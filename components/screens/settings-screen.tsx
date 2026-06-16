"use client"

import { useState } from "react"
import {
  User,
  Bell,
  Globe,
  ShieldCheck,
  HelpCircle,
  Info,
  ChevronRight,
  LogOut,
} from "lucide-react"
import { cn } from "@/lib/utils"

function Toggle({
  checked,
  onChange,
  label,
}: {
  checked: boolean
  onChange: (v: boolean) => void
  label: string
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={cn(
        "relative h-6 w-11 shrink-0 rounded-full transition-colors",
        checked ? "bg-primary" : "bg-muted",
      )}
    >
      <span
        className={cn(
          "absolute top-0.5 size-5 rounded-full bg-foreground transition-transform",
          checked ? "translate-x-[22px]" : "translate-x-0.5",
        )}
      />
    </button>
  )
}

export function SettingsScreen() {
  const [notifications, setNotifications] = useState(true)

  const links = [
    { icon: Globe, label: "Язык", value: "Русский" },
    { icon: ShieldCheck, label: "Безопасность", value: "" },
    { icon: HelpCircle, label: "Поддержка", value: "" },
    { icon: Info, label: "О приложении", value: "v1.0.0" },
  ]

  return (
    <div className="flex flex-col gap-5 px-5 pb-4 pt-3">
      <h1 className="text-2xl font-extrabold">Настройки</h1>

      <div className="flex items-center gap-3 rounded-2xl border border-border bg-card p-4">
        <span className="flex size-12 items-center justify-center rounded-full bg-primary/15 text-primary">
          <User className="size-6" aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <p className="truncate text-base font-bold">Игрок Fox</p>
          <p className="truncate text-sm text-muted-foreground">
            id: 4827193 · +998 90 123 45 67
          </p>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-border bg-card">
        <div className="flex items-center justify-between px-4 py-3.5">
          <span className="flex items-center gap-3">
            <Bell className="size-5 text-muted-foreground" aria-hidden="true" />
            <span className="text-sm font-medium">Уведомления</span>
          </span>
          <Toggle
            checked={notifications}
            onChange={setNotifications}
            label="Уведомления"
          />
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-border bg-card">
        {links.map((link, i) => {
          const Icon = link.icon
          return (
            <button
              key={link.label}
              type="button"
              className={cn(
                "flex w-full items-center justify-between px-4 py-3.5 text-left transition-colors hover:bg-secondary",
                i !== 0 && "border-t border-border",
              )}
            >
              <span className="flex items-center gap-3">
                <Icon
                  className="size-5 text-muted-foreground"
                  aria-hidden="true"
                />
                <span className="text-sm font-medium">{link.label}</span>
              </span>
              <span className="flex items-center gap-1 text-sm text-muted-foreground">
                {link.value}
                <ChevronRight className="size-4" aria-hidden="true" />
              </span>
            </button>
          )
        })}
      </div>

      <button
        type="button"
        className="flex items-center justify-center gap-2 rounded-2xl border border-destructive/40 bg-destructive/10 py-3.5 text-sm font-semibold text-destructive transition-colors hover:bg-destructive/20"
      >
        <LogOut className="size-4" aria-hidden="true" />
        Выйти
      </button>
    </div>
  )
}
