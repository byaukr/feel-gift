import type { Product, ConstructorItem, Order, SiteSettings } from './types'

const STORAGE_KEYS = {
  products: 'feelgift_products',
  constructorItems: 'feelgift_constructor_items',
  orders: 'feelgift_orders',
  settings: 'feelgift_settings',
  orderCounter: 'feelgift_order_counter',
  adminAuth: 'feelgift_admin_auth',
}

// Default products
const defaultProducts: Product[] = [
  { id: '1', name: 'М\'ясний букет "Класичний"', price: 1200, image: '/images/product-meat.jpg', description: 'Букет з ковбас, сирів та декору', visible: true },
  { id: '2', name: 'Подарункова корзина "Святкова"', price: 1800, image: '/images/product-basket.jpg', description: 'Корзина з делікатесами та напоями', visible: true },
  { id: '3', name: 'Сумка "Сирна насолода"', price: 950, image: '/images/product-bag.jpg', description: 'Сумка з добіркою сирів та закусок', visible: true },
  { id: '4', name: 'Букет "Рибний"', price: 1400, image: '/images/product-fish.jpg', description: 'Букет з рибних закусок та пива', visible: true },
  { id: '5', name: 'Коробка солодощів "Солодкий рай"', price: 800, image: '/images/product-candy.jpg', description: 'Коробка з шоколадом та цукерками', visible: true },
  { id: '6', name: 'Корзина "Преміум"', price: 2500, image: '/images/hero-bouquet.jpg', description: 'Преміум корзина з ексклюзивними делікатесами', visible: true },
]

// Default constructor items
const defaultConstructorItems: ConstructorItem[] = [
  // Meat items
  { id: 'm1', name: 'Салямі', category: 'meat', visible: true },
  { id: 'm2', name: 'Прошуто', category: 'meat', visible: true },
  { id: 'm3', name: 'Ковбаса мисливська', category: 'meat', visible: true },
  { id: 'm4', name: 'Балик', category: 'meat', visible: true },
  { id: 'm5', name: 'Бастурма', category: 'meat', visible: true },
  { id: 'm6', name: 'Шинка', category: 'meat', visible: true },
  { id: 'm7', name: 'Ковбаса сирокопчена', category: 'meat', visible: true },
  { id: 'm8', name: 'Пепероні', category: 'meat', visible: true },
  { id: 'm9', name: 'Хамон', category: 'meat', visible: true },
  { id: 'm10', name: 'Сосиски баварські', category: 'meat', visible: true },
  // Cheese items
  { id: 'c1', name: 'Пармезан', category: 'cheese', visible: true },
  { id: 'c2', name: 'Дорблю', category: 'cheese', visible: true },
  { id: 'c3', name: 'Камамбер', category: 'cheese', visible: true },
  { id: 'c4', name: 'Брі', category: 'cheese', visible: true },
  { id: 'c5', name: 'Гауда', category: 'cheese', visible: true },
  { id: 'c6', name: 'Чеддер', category: 'cheese', visible: true },
  { id: 'c7', name: 'Моцарелла', category: 'cheese', visible: true },
  { id: 'c8', name: 'Сулугуні', category: 'cheese', visible: true },
  { id: 'c9', name: 'Маасдам', category: 'cheese', visible: true },
  { id: 'c10', name: 'Рокфор', category: 'cheese', visible: true },
  // Fish items
  { id: 'f1', name: 'Стружка кальмара', category: 'fish', visible: true },
  { id: 'f2', name: 'Сушена риба', category: 'fish', visible: true },
  { id: 'f3', name: 'Копчений лосось', category: 'fish', visible: true },
  { id: 'f4', name: 'Анчоуси', category: 'fish', visible: true },
  { id: 'f5', name: 'Кільки', category: 'fish', visible: true },
  { id: 'f6', name: 'Рибні чіпси', category: 'fish', visible: true },
  { id: 'f7', name: 'Крекери з рибою', category: 'fish', visible: true },
  { id: 'f8', name: 'Шпроти', category: 'fish', visible: true },
  { id: 'f9', name: 'Ікра', category: 'fish', visible: true },
  { id: 'f10', name: 'Тунець в\'ялений', category: 'fish', visible: true },
  { id: 'f11', name: 'Ставрида копчена', category: 'fish', visible: true },
  { id: 'f12', name: 'Кальмар кільця', category: 'fish', visible: true },
  { id: 'f13', name: 'Мідії копчені', category: 'fish', visible: true },
  { id: 'f14', name: 'Скумбрія копчена', category: 'fish', visible: true },
  { id: 'f15', name: 'Оселедець', category: 'fish', visible: true },
  { id: 'f16', name: 'Палички крабові', category: 'fish', visible: true },
  { id: 'f17', name: 'Горіхи до пива', category: 'fish', visible: true },
  { id: 'f18', name: 'Фісташки', category: 'fish', visible: true },
  { id: 'f19', name: 'Чіпси', category: 'fish', visible: true },
  { id: 'f20', name: 'Сухарики', category: 'fish', visible: true },
  // Candy items
  { id: 's1', name: 'Шоколад молочний', category: 'candy', visible: true },
  { id: 's2', name: 'Шоколад чорний', category: 'candy', visible: true },
  { id: 's3', name: 'Цукерки "Рафаелло"', category: 'candy', visible: true },
  { id: 's4', name: 'Цукерки "Ферреро"', category: 'candy', visible: true },
  { id: 's5', name: 'Мармелад', category: 'candy', visible: true },
  { id: 's6', name: 'Зефір', category: 'candy', visible: true },
  { id: 's7', name: 'Макаруни', category: 'candy', visible: true },
  { id: 's8', name: 'Печиво', category: 'candy', visible: true },
  { id: 's9', name: 'Вафлі', category: 'candy', visible: true },
  { id: 's10', name: 'Курага', category: 'candy', visible: true },
  { id: 's11', name: 'Чорнослив', category: 'candy', visible: true },
  { id: 's12', name: 'Інжир сушений', category: 'candy', visible: true },
  { id: 's13', name: 'Фініки', category: 'candy', visible: true },
  { id: 's14', name: 'Горіхи в шоколаді', category: 'candy', visible: true },
  { id: 's15', name: 'Драже', category: 'candy', visible: true },
  { id: 's16', name: 'Халва', category: 'candy', visible: true },
  { id: 's17', name: 'Лукум', category: 'candy', visible: true },
  { id: 's18', name: 'Нуга', category: 'candy', visible: true },
  { id: 's19', name: 'Трюфелі', category: 'candy', visible: true },
  { id: 's20', name: 'Тоффі', category: 'candy', visible: true },
  { id: 's21', name: 'Карамель', category: 'candy', visible: true },
  { id: 's22', name: 'Пряники', category: 'candy', visible: true },
  { id: 's23', name: 'Круасани', category: 'candy', visible: true },
  { id: 's24', name: 'Цукати', category: 'candy', visible: true },
  { id: 's25', name: 'Мед', category: 'candy', visible: true },
  { id: 's26', name: 'Джем', category: 'candy', visible: true },
  { id: 's27', name: 'Кокосові цукерки', category: 'candy', visible: true },
  { id: 's28', name: 'Батончики мюслі', category: 'candy', visible: true },
  { id: 's29', name: 'Шоколадні медальйони', category: 'candy', visible: true },
  { id: 's30', name: 'Ягоди в шоколаді', category: 'candy', visible: true },
]

const defaultSettings: SiteSettings = {
  logoText: 'Feel Gift',
  heroTitle: 'Подаруй емоції',
  heroSubtitle: 'Їстівні букети, корзини та сумки ручної роботи',
  contactPhone: '+380 (93) 152 78 20',
  contactInstagram: 'https://www.instagram.com/feel_gift_ua',
  contactTiktok: 'https://www.tiktok.com/@yulichka_hajdaj',
  notificationEmail: '',
  notificationTelegram: '',
  emailEnabled: false,
  telegramEnabled: false,
  maxSelections: 8,
}

function getItem<T>(key: string, defaultValue: T): T {
  if (typeof window === 'undefined') return defaultValue
  try {
    const stored = localStorage.getItem(key)
    return stored ? JSON.parse(stored) : defaultValue
  } catch {
    return defaultValue
  }
}

function setItem<T>(key: string, value: T): void {
  if (typeof window === 'undefined') return
  localStorage.setItem(key, JSON.stringify(value))
}

// Products
export function getProducts(): Product[] {
  return getItem(STORAGE_KEYS.products, defaultProducts)
}

export function saveProducts(products: Product[]): void {
  setItem(STORAGE_KEYS.products, products)
}

// Constructor items
export function getConstructorItems(): ConstructorItem[] {
  return getItem(STORAGE_KEYS.constructorItems, defaultConstructorItems)
}

export function saveConstructorItems(items: ConstructorItem[]): void {
  setItem(STORAGE_KEYS.constructorItems, items)
}

// Orders
export function getOrders(): Order[] {
  return getItem(STORAGE_KEYS.orders, [])
}

export function saveOrders(orders: Order[]): void {
  setItem(STORAGE_KEYS.orders, orders)
}

export function getNextOrderId(): number {
  const counter = getItem(STORAGE_KEYS.orderCounter, 1000)
  const next = counter + 1
  setItem(STORAGE_KEYS.orderCounter, next)
  return next
}

// Settings
export function getSettings(): SiteSettings {
  return getItem(STORAGE_KEYS.settings, defaultSettings)
}

export function saveSettings(settings: SiteSettings): void {
  setItem(STORAGE_KEYS.settings, settings)
}

// Admin auth
const ADMIN_CREDENTIALS = { email: 'admin@feelgift.ua', password: 'feelgift2024' }

export function adminLogin(email: string, password: string): boolean {
  if (email === ADMIN_CREDENTIALS.email && password === ADMIN_CREDENTIALS.password) {
    setItem(STORAGE_KEYS.adminAuth, true)
    return true
  }
  return false
}

export function isAdminLoggedIn(): boolean {
  return getItem(STORAGE_KEYS.adminAuth, false)
}

export function adminLogout(): void {
  setItem(STORAGE_KEYS.adminAuth, false)
}
