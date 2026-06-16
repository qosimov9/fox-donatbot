"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import {
  ChevronLeft,
  ChevronRight,
  Check,
  Copy,
  Clock,
  AlertCircle,
  Wallet,
  CreditCard,
  Landmark,
  Globe,
  HelpCircle,
  X,
  ShoppingBag,
  RefreshCw,
} from "lucide-react"
import type { Game } from "@/lib/games-data"
import { checkoutMethods, mockCard, howToPaySteps } from "@/lib/games-data"
import { cn } from "@/lib/utils"

export type CheckoutPack = { amount: string; price: number; bonus?: string }

type Step = "player" | "method" | "card" | "status"

const addOns = ["50+50", "150+150", "250+250", "500+500"]

const methodIcon: Record<string, typeof Wallet> = {
  balance: Wallet,
  uzcard: CreditCard,
  atm: Landmark,
  abroad: Globe,
}

function formatTime(total: number) {
  const m = Math.floor(total / 60)
    .toString()
    .padStart(2, "0")
  const s = (total % 60).toString().padStart(2, "0")
  return `${m}:${s}`
}

export function CheckoutFlow({
  game,
  pack,
  balance,
  onClose,
  onPaid,
  onGoToOrders,
  notify,
}: {
  game: Game
  pack: CheckoutPack
  balance: number
  onClose: () => void
  onPaid: () => void
  onGoToOrders: () => void
  notify: (message: string) => void
}) {
  const [step, setStep] = useState<Step>("player")
  const [playerId, setPlayerId] = useState("1478597521")
  const [zoneId, setZoneId] = useState("16188")
  const [promo, setPromo] = useState("")
  const [method, setMethod] = useState<string | null>(null)
  const [showHowTo, setShowHowTo] = useState(false)
  const [seconds, setSeconds] = useState(157)
  const [checking, setChecking] = useState(true)

  const idFound = playerId.trim().length >= 6 && zoneId.trim().length >= 3

  // Countdown timer on the card step
  useEffect(() => {
    if (step !== "card") return
    if (seconds <= 0) return
    const t = setInterval(() => setSeconds((s) => Math.max(0, s - 1)), 1000)
    return () => clearInterval(t)
  }, [step, seconds])

  // Simulated payment verification on the status step
  useEffect(() => {
    if (step !== "status") return
    setChecking(true)
    const t = setTimeout(() => setChecking(false), 3500)
    return () => clearTimeout(t)
  }, [step])

  function copy(text: string, label: string) {
    navigator.clipboard?.writeText(text).then(
      () => notify(`${label} скопирована`),
      () => notify("Не удалось скопировать"),
    )
  }

  function selectMethod(id: string) {
    if (id === "balance" && balance < pack.price) {
      notify("Баланс недостаточен. Пополните счёт.")
      return
    }
    setMethod(id)
  }

  function confirmMethod() {
    if (!method) return
    if (method === "balance") {
      onPaid()
      return
    }
    setSeconds(157)
    setStep("card")
  }

  const priceLabel = `${pack.price.toLocaleString("ru-RU")} UZS`

  return (
    <div className="flex min-h-full flex-col">
      <header className="flex items-center justify-between px-5 pb-2 pt-3">
        <button
          type="button"
          onClick={() => {
            if (step === "player") onClose()
            else if (step === "method") setStep("player")
            else if (step === "card") setStep("method")
            else setStep("card")
          }}
          className="flex items-center gap-1 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <ChevronLeft className="size-5" aria-hidden="true" />
          Назад
        </button>
        <button
          type="button"
          onClick={onClose}
          aria-label="Закрыть"
          className="flex size-8 items-center justify-center rounded-full bg-secondary text-muted-foreground transition-colors hover:text-foreground"
        >
          <X className="size-4" aria-hidden="true" />
        </button>
      </header>

      {/* STEP 1 — Player data */}
      {step === "player" && (
        <div className="flex flex-col gap-5 px-5 pb-6">
          <h1 className="text-2xl font-extrabold">Данные игрока</h1>

          <OrderCard game={game} pack={pack} region="GLOBAL" />

          <div className="rounded-2xl border border-primary/60 bg-primary/10 px-4 py-3">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
              Последний ID
            </p>
            <p className="text-base font-bold">
              {playerId} ({zoneId})
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {addOns.map((a) => (
              <span
                key={a}
                className="rounded-full bg-destructive/20 px-2.5 py-1 text-xs font-semibold text-destructive"
              >
                {a}
              </span>
            ))}
          </div>

          <Field label="ID Игрока">
            <input
              inputMode="numeric"
              value={playerId}
              onChange={(e) => setPlayerId(e.target.value)}
              placeholder="Введите ваш игровой ID"
              className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
            />
          </Field>

          <Field label="ID Зоны">
            <input
              inputMode="numeric"
              value={zoneId}
              onChange={(e) => setZoneId(e.target.value)}
              placeholder="Введите ID зоны"
              className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
            />
          </Field>

          {idFound && (
            <div className="flex flex-col items-center gap-2">
              <p className="text-sm font-bold text-primary">ID Игрока найден</p>
              <div className="flex items-center gap-2">
                <span className="rounded-full border border-primary/50 px-3 py-1 text-xs font-semibold text-primary">
                  AIZEN
                </span>
                <span className="rounded-full bg-secondary px-3 py-1 text-xs font-semibold">
                  REGION: UZ
                </span>
              </div>
            </div>
          )}

          <PrimaryButton
            disabled={!idFound}
            onClick={() => setStep("method")}
          >
            Продолжить
          </PrimaryButton>
        </div>
      )}

      {/* STEP 2 — Choose payment method */}
      {step === "method" && (
        <div className="flex flex-col gap-5 px-5 pb-6">
          <h1 className="text-2xl font-extrabold">
            Оплата товара
            <span className="mt-0.5 block text-sm font-medium text-muted-foreground">
              {game.name}
            </span>
          </h1>

          <OrderCard
            game={game}
            pack={pack}
            region={`ID: ${playerId} (${zoneId})`}
          />

          <div>
            <p className="mb-2 text-sm font-semibold">Промокод</p>
            <div className="flex gap-2">
              <input
                value={promo}
                onChange={(e) => setPromo(e.target.value)}
                placeholder="Введите код"
                className="flex-1 rounded-xl border border-border bg-input px-4 py-3 text-sm outline-none ring-primary/50 placeholder:text-muted-foreground focus:ring-2"
              />
              <button
                type="button"
                onClick={() =>
                  notify(
                    promo.trim()
                      ? "Промокод применён"
                      : "Введите промокод",
                  )
                }
                className="rounded-xl bg-primary px-5 text-sm font-bold text-primary-foreground"
              >
                Применить
              </button>
            </div>
          </div>

          <div>
            <p className="mb-3 text-sm font-semibold">Выберите способ оплаты</p>
            <div className="flex flex-col gap-3">
              {checkoutMethods.map((m) => {
                const Icon = methodIcon[m.id] ?? CreditCard
                const isActive = method === m.id
                const disabled = m.needsBalance && balance < pack.price
                const hint = m.hint.replace(
                  "{balance}",
                  balance.toLocaleString("ru-RU"),
                )
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => selectMethod(m.id)}
                    className={cn(
                      "flex flex-col gap-2 rounded-2xl border p-4 text-left transition-colors",
                      isActive
                        ? "border-primary bg-primary/10"
                        : "border-border bg-card hover:bg-secondary",
                    )}
                  >
                    <div className="flex items-start gap-3">
                      <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-secondary">
                        <Icon className="size-5 text-primary" aria-hidden="true" />
                      </span>
                      <div className="flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <p className="font-bold">{m.name}</p>
                          {m.badge && (
                            <span
                              className={cn(
                                "rounded-full px-2 py-0.5 text-[10px] font-bold",
                                m.badge.tone === "active"
                                  ? "bg-primary/20 text-primary"
                                  : "bg-secondary text-muted-foreground",
                              )}
                            >
                              {m.badge.label}
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-muted-foreground">{hint}</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between border-t border-border/60 pt-2 text-xs text-muted-foreground">
                      <span>
                        {disabled
                          ? "Баланс недостаточен"
                          : m.needsBalance
                            ? "Оплата мгновенно"
                            : "Будет выдана одна назначенная карта"}
                      </span>
                      <ChevronRight className="size-4" aria-hidden="true" />
                    </div>
                  </button>
                )
              })}
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-card px-4 py-3">
            <p className="text-xs text-muted-foreground">Итоговая сумма:</p>
            <p className="text-2xl font-extrabold">{priceLabel}</p>
          </div>

          <PrimaryButton disabled={!method} onClick={confirmMethod}>
            Продолжить
          </PrimaryButton>
          <button
            type="button"
            onClick={() => setStep("player")}
            className="w-full rounded-xl border border-border bg-secondary py-3 text-sm font-bold transition-colors hover:bg-card"
          >
            Назад к данным игрока
          </button>
        </div>
      )}

      {/* STEP 3 — Card payment */}
      {step === "card" && (
        <div className="flex flex-col gap-4 px-5 pb-6">
          <h1 className="text-2xl font-extrabold">Оплата картой</h1>

          <div className="flex items-start gap-3 rounded-2xl border border-destructive/50 bg-destructive/15 px-4 py-3">
            <AlertCircle
              className="mt-0.5 size-5 shrink-0 text-destructive"
              aria-hidden="true"
            />
            <div>
              <p className="font-bold text-destructive">Важно!</p>
              <p className="text-sm text-foreground/90">
                Переведите точную сумму, иначе платёж не будет найден
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between rounded-2xl border border-border bg-card px-4 py-3">
            <span className="flex items-center gap-2 text-sm text-muted-foreground">
              <Clock className="size-5" aria-hidden="true" />
              {seconds > 0 ? "Слот активен" : "Слот истёк"}
            </span>
            <span
              className={cn(
                "font-mono text-3xl font-extrabold tabular-nums",
                seconds <= 30 && seconds > 0 && "text-destructive",
              )}
            >
              {formatTime(seconds)}
            </span>
          </div>

          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold text-muted-foreground">
              Назначенная карта для перевода
            </p>
            <button
              type="button"
              onClick={() => setShowHowTo(true)}
              className="flex items-center gap-1 text-sm font-bold text-primary"
            >
              <HelpCircle className="size-4" aria-hidden="true" />
              Как оплатить?
            </button>
          </div>

          <div className="rounded-2xl border border-border bg-gradient-to-br from-secondary to-card p-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              {mockCard.brand}
            </p>
            <p className="mt-3 font-mono text-xl font-bold tracking-wider sm:text-2xl">
              {mockCard.number}
            </p>
            <div className="mt-4 flex items-center justify-between">
              <p className="text-sm font-medium text-muted-foreground">
                {mockCard.holder}
              </p>
              <button
                type="button"
                onClick={() => copy(mockCard.number.replace(/\s/g, ""), "Карта")}
                aria-label="Скопировать номер карты"
                className="flex size-10 items-center justify-center rounded-xl border border-primary/50 text-primary transition-colors hover:bg-primary/10"
              >
                <Copy className="size-5" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between rounded-2xl border border-border bg-card px-4 py-3">
            <p className="text-lg font-extrabold">
              {`${pack.price.toLocaleString("ru-RU")} so'm`}
            </p>
            <button
              type="button"
              onClick={() => copy(String(pack.price), "Сумма")}
              className="rounded-xl border border-border bg-secondary px-4 py-2 text-sm font-semibold transition-colors hover:bg-card"
            >
              Скопировать сумму
            </button>
          </div>

          <PrimaryButton
            disabled={seconds <= 0}
            onClick={() => setStep("status")}
          >
            Я оплатил
          </PrimaryButton>
          {seconds <= 0 && (
            <button
              type="button"
              onClick={() => setSeconds(157)}
              className="w-full rounded-xl border border-border bg-secondary py-3 text-sm font-bold transition-colors hover:bg-card"
            >
              Получить новую сумму
            </button>
          )}
        </div>
      )}

      {/* STEP 4 — Payment status */}
      {step === "status" && (
        <div className="flex flex-1 flex-col items-center justify-center gap-5 px-6 pb-10 text-center">
          <span
            className={cn(
              "flex size-20 items-center justify-center rounded-2xl",
              checking ? "bg-primary/15 text-primary" : "bg-primary text-primary-foreground",
            )}
          >
            {checking ? (
              <Clock className="size-10" aria-hidden="true" />
            ) : (
              <Check className="size-10" aria-hidden="true" />
            )}
          </span>

          {checking ? (
            <>
              <p className="text-sm text-muted-foreground">Пожалуйста, ожидайте</p>
              <h1 className="text-2xl font-extrabold">Проверяем оплату</h1>
              <p className="text-sm text-muted-foreground">
                Это займёт несколько минут
              </p>
            </>
          ) : (
            <>
              <h1 className="text-2xl font-extrabold">Оплата подтверждена</h1>
              <p className="text-sm text-muted-foreground">
                {pack.amount} в {game.name} зачислено
              </p>
            </>
          )}

          <div className="mt-2 flex w-full flex-col gap-3">
            {checking ? (
              <PrimaryButton
                onClick={() => {
                  setChecking(false)
                  notify("Оплата подтверждена")
                }}
              >
                <RefreshCw className="size-4" aria-hidden="true" />
                Обновить статус
              </PrimaryButton>
            ) : (
              <PrimaryButton onClick={onPaid}>Готово</PrimaryButton>
            )}
            <button
              type="button"
              onClick={onGoToOrders}
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-border bg-secondary py-3.5 text-sm font-bold transition-colors hover:bg-card"
            >
              <ShoppingBag className="size-4" aria-hidden="true" />В мои заказы
            </button>
          </div>
        </div>
      )}

      {/* How to pay modal */}
      {showHowTo && (
        <div className="absolute inset-0 z-30 flex items-end justify-center bg-background/70 p-4 backdrop-blur-sm">
          <div className="w-full rounded-3xl border border-border bg-popover p-5">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-xl font-extrabold">Как оплатить?</h2>
              <button
                type="button"
                onClick={() => setShowHowTo(false)}
                aria-label="Закрыть"
                className="flex size-8 items-center justify-center rounded-full bg-secondary text-muted-foreground"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            </div>
            <ol className="flex flex-col gap-3">
              {howToPaySteps.map((s, i) => (
                <li
                  key={i}
                  className="flex gap-3 rounded-xl bg-secondary/60 px-3 py-2.5 text-sm"
                >
                  <span className="font-bold text-primary">{i + 1}.</span>
                  <span className="text-foreground/90">{s}</span>
                </li>
              ))}
            </ol>
            <PrimaryButton
              className="mt-5"
              onClick={() => setShowHowTo(false)}
            >
              Понятно
            </PrimaryButton>
          </div>
        </div>
      )}
    </div>
  )
}

function OrderCard({
  game,
  pack,
  region,
}: {
  game: Game
  pack: CheckoutPack
  region: string
}) {
  return (
    <div className="flex items-center gap-4 rounded-2xl border border-border bg-card p-4">
      <span className="relative size-16 shrink-0 overflow-hidden rounded-xl border border-border">
        <Image
          src={game.image || "/placeholder.svg"}
          alt={game.name}
          fill
          sizes="64px"
          className="object-cover"
        />
      </span>
      <div className="min-w-0">
        <p className="text-lg font-extrabold">{pack.amount}</p>
        <p className="truncate text-xs uppercase text-muted-foreground">
          {region}
        </p>
        <p className="font-bold">{pack.price.toLocaleString("ru-RU")} UZS</p>
      </div>
    </div>
  )
}

function Field({
  label,
  children,
}: {
  label: string
  children: React.ReactNode
}) {
  return (
    <div>
      <p className="mb-2 text-sm font-semibold">{label}</p>
      <div className="flex items-center gap-2 rounded-xl border border-border bg-input px-4 py-3 ring-primary/50 focus-within:ring-2">
        {children}
        <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-secondary text-muted-foreground">
          <HelpCircle className="size-4" aria-hidden="true" />
        </span>
      </div>
    </div>
  )
}

function PrimaryButton({
  children,
  onClick,
  disabled,
  className,
}: {
  children: React.ReactNode
  onClick: () => void
  disabled?: boolean
  className?: string
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={cn(
        "flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-3.5 text-sm font-bold text-primary-foreground transition-opacity disabled:opacity-40",
        className,
      )}
    >
      {children}
    </button>
  )
}
