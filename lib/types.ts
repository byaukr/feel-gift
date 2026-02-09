export interface Product {
  id: string
  name: string
  price: number | null // null = "price on request"
  image: string
  description?: string
  visible: boolean
}

export interface ConstructorItem {
  id: string
  name: string
  category: 'meat' | 'cheese' | 'fish' | 'candy'
  visible: boolean
}

export interface CompositionType {
  id: string
  name: string
  image: string
  visible: boolean
}

export interface DrinkOption {
  id: string
  name: string
  subcategory: 'beer' | 'wine' | 'spirits' | 'mineral' | 'sweet'
  parentCategory: 'alcoholic' | 'non-alcoholic'
  visible: boolean
}

export type OrderType = 'ready' | 'custom'
export type CompositionForm = 'bouquet' | 'basket' | 'bag'
export type DrinkCategory = 'alcoholic' | 'non-alcoholic'
export type SetType = 'meat' | 'fish' | 'candy'

export interface CustomOrder {
  compositionForm: CompositionForm | null
  drinkCategory: DrinkCategory | null
  setType: SetType | null
  drinkSubcategory: string | null
  drinkNote: string
  selectedItems: string[]
  wishes: string
}

export interface Order {
  id: number
  type: OrderType
  productId?: string
  customOrder?: CustomOrder
  customerName: string
  customerPhone: string
  date: string
  status: 'new' | 'in-progress' | 'completed'
  managerNote: string
}

export interface SiteSettings {
  logoText: string
  heroTitle: string
  heroSubtitle: string
  contactPhone: string
  contactInstagram: string
  contactTiktok: string
  notificationEmail: string
  notificationTelegram: string
  emailEnabled: boolean
  telegramEnabled: boolean
  maxSelections: number
}
