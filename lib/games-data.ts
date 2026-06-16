export type Game = {
  id: string
  name: string
  image: string
  category: string
  popular?: boolean
}

export const games: Game[] = [
  {
    id: "mobile-legends",
    name: "MOBILE LEGENDS",
    image: "/games/moba.png",
    category: "MOBA",
    popular: true,
  },
  {
    id: "pubg-mobile",
    name: "PUBG MOBILE",
    image: "/games/battle-royale.png",
    category: "Battle Royale",
    popular: true,
  },
  {
    id: "standoff-2",
    name: "STANDOFF 2",
    image: "/games/fps.png",
    category: "Шутер",
    popular: true,
  },
  {
    id: "roblox",
    name: "ROBLOX",
    image: "/games/sandbox.png",
    category: "Песочница",
  },
  {
    id: "free-fire",
    name: "FREE FIRE",
    image: "/games/survival.png",
    category: "Battle Royale",
    popular: true,
  },
  {
    id: "clash-of-clans",
    name: "CLASH OF CLANS",
    image: "/games/strategy.png",
    category: "Стратегия",
  },
  {
    id: "e-football",
    name: "E FOOTBAL",
    image: "/games/football.png",
    category: "Спорт",
  },
  {
    id: "steam",
    name: "STEAM",
    image: "/games/store.png",
    category: "Платформа",
  },
]

export const heroSlides = [
  {
    id: "ml",
    image: "/games/hero-banner.png",
    title: "MOBILE LEGENDS",
    subtitle: "Скидка 10% на алмазы",
  },
  {
    id: "ff",
    image: "/games/survival.png",
    title: "FREE FIRE",
    subtitle: "Бонус +5% на первый донат",
  },
  {
    id: "so2",
    image: "/games/fps.png",
    title: "STANDOFF 2",
    subtitle: "Золото по лучшей цене",
  },
]

export type Transaction = {
  id: string
  game: string
  item: string
  amount: number
  status: "Успешно" | "В обработке" | "Отменён"
  date: string
}

export const transactions: Transaction[] = [
  {
    id: "TX-10428",
    game: "MOBILE LEGENDS",
    item: "275 алмазов",
    amount: 38000,
    status: "Успешно",
    date: "16 июня, 14:22",
  },
  {
    id: "TX-10427",
    game: "PUBG MOBILE",
    item: "600 UC",
    amount: 124000,
    status: "Успешно",
    date: "15 июня, 19:05",
  },
  {
    id: "TX-10426",
    game: "STANDOFF 2",
    item: "1000 золота",
    amount: 56000,
    status: "В обработке",
    date: "15 июня, 11:48",
  },
  {
    id: "TX-10425",
    game: "FREE FIRE",
    item: "520 алмазов",
    amount: 72000,
    status: "Успешно",
    date: "13 июня, 09:30",
  },
  {
    id: "TX-10424",
    game: "ROBLOX",
    item: "800 Robux",
    amount: 95000,
    status: "Отменён",
    date: "11 июня, 22:14",
  },
]

export const topUpMethods = [
  { id: "humo", name: "HUMO", hint: "Карта Узбекистана" },
  { id: "uzcard", name: "UZCARD", hint: "Карта Узбекистана" },
  { id: "payme", name: "Payme", hint: "Электронный кошелёк" },
  { id: "click", name: "Click", hint: "Электронный кошелёк" },
  { id: "visa", name: "Visa / Mastercard", hint: "Международная карта" },
]

export const topUpPresets = [10000, 25000, 50000, 100000, 250000, 500000]

export type PaymentMethod = {
  id: string
  name: string
  hint: string
  badge?: { label: string; tone: "active" | "operator" }
  needsBalance?: boolean
}

export const checkoutMethods: PaymentMethod[] = [
  {
    id: "balance",
    name: "Оплатить с баланса",
    hint: "Доступный баланс: {balance} UZS",
    needsBalance: true,
  },
  {
    id: "uzcard",
    name: "UZCARD / HUMO",
    hint: "Оплатите на любую из активных карт",
    badge: { label: "Активно", tone: "active" },
  },
  {
    id: "atm",
    name: "Банкомат",
    hint: "Продолжение через оператора или поддержку",
    badge: { label: "Оператор", tone: "operator" },
  },
  {
    id: "abroad",
    name: "Из-за границы",
    hint: "Продолжение через оператора или поддержку",
    badge: { label: "Оператор", tone: "operator" },
  },
]

export const mockCard = {
  brand: "UZCARD",
  number: "5614 6885 1351 2557",
  holder: "MUHAMMADOVA DILSOZ",
}

export const howToPaySteps = [
  "Сделайте перевод на указанную карту в течение заданного времени",
  "Укажите сумму ровно (как ваша уникальная сумма)",
  'После оплаты нажмите кнопку «Я оплатил»',
  "Если вы укажете неверную сумму, ваш платёж не будет найден в системе",
  'Если срок брони истёк, нажмите «Получить новую сумму»',
]
