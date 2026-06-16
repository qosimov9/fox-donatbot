"use client"

import { useEffect, useState } from "react"
import { CheckCircle2 } from "lucide-react"
import { AppHeader } from "@/components/app-header"
import { BottomNav, type Tab } from "@/components/bottom-nav"
import { HomeScreen } from "@/components/screens/home-screen"
import { GamesScreen } from "@/components/screens/games-screen"
import { HistoryScreen } from "@/components/screens/history-screen"
import { TopUpScreen } from "@/components/screens/topup-screen"
import { SettingsScreen } from "@/components/screens/settings-screen"
import { GameDetail } from "@/components/screens/game-detail"
import { CheckoutFlow, type CheckoutPack } from "@/components/screens/checkout-flow"
import type { Game } from "@/lib/games-data"

export default function Page() {
  const [tab, setTab] = useState<Tab>("home")
  const [balance, setBalance] = useState(0)
  const [activeGame, setActiveGame] = useState<Game | null>(null)
  const [checkout, setCheckout] = useState<{ game: Game; pack: CheckoutPack } | null>(
    null,
  )
  const [toast, setToast] = useState<string | null>(null)

  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => setToast(null), 2600)
    return () => clearTimeout(timer)
  }, [toast])

  function selectGame(game: Game) {
    setActiveGame(game)
  }

  function startCheckout(game: Game, pack: CheckoutPack) {
    setCheckout({ game, pack })
    setActiveGame(null)
  }

  function completePurchase() {
    if (!checkout) return
    const { game, pack } = checkout
    if (pack.price <= balance) {
      setBalance((b) => b - pack.price)
    }
    setToast(`Заказ оформлен: ${pack.amount} в ${game.name}`)
    setCheckout(null)
    setTab("history")
  }

  function handleTopUp(amount: number) {
    setBalance((b) => b + amount)
    setToast(`Баланс пополнен на ${amount.toLocaleString("ru-RU")} UZS`)
    setTab("home")
  }

  function changeTab(next: Tab) {
    setActiveGame(null)
    setCheckout(null)
    setTab(next)
  }

  return (
    <main className="flex min-h-dvh justify-center bg-gradient-to-b from-[oklch(0.22_0.06_45)] to-background sm:py-6">
      <div className="relative flex w-full max-w-[440px] flex-col overflow-hidden bg-background shadow-2xl sm:min-h-[860px] sm:rounded-[2.5rem] sm:border sm:border-border">
        {checkout ? (
          <div className="flex-1 overflow-y-auto">
            <CheckoutFlow
              game={checkout.game}
              pack={checkout.pack}
              balance={balance}
              onClose={() => setCheckout(null)}
              onPaid={completePurchase}
              onGoToOrders={() => {
                setCheckout(null)
                setTab("history")
              }}
              notify={(m) => setToast(m)}
            />
          </div>
        ) : activeGame ? (
          <div className="flex-1 overflow-y-auto pb-28">
            <GameDetail
              game={activeGame}
              onBack={() => setActiveGame(null)}
              onContinue={startCheckout}
            />
          </div>
        ) : (
          <>
            {tab === "home" && (
              <AppHeader
                balance={balance}
                onProfile={() => changeTab("settings")}
                onTopUp={() => changeTab("topup")}
              />
            )}
            <div className="flex-1 overflow-y-auto pb-28">
              {tab === "home" && <HomeScreen onSelectGame={selectGame} />}
              {tab === "games" && <GamesScreen onSelectGame={selectGame} />}
              {tab === "history" && <HistoryScreen />}
              {tab === "topup" && (
                <TopUpScreen balance={balance} onTopUp={handleTopUp} />
              )}
              {tab === "settings" && <SettingsScreen />}
            </div>
          </>
        )}

        {toast && (
          <div
            role="status"
            className="absolute inset-x-4 bottom-24 z-20 flex items-center gap-2 rounded-xl border border-border bg-popover/95 px-4 py-3 text-sm font-medium shadow-lg backdrop-blur-md"
          >
            <CheckCircle2
              className="size-5 shrink-0 text-primary"
              aria-hidden="true"
            />
            <span>{toast}</span>
          </div>
        )}

        {!checkout && (
          <div className="absolute inset-x-0 bottom-0 z-10">
            <BottomNav active={tab} onChange={changeTab} />
          </div>
        )}
      </div>
    </main>
  )
}
