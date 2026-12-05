import { products, sections, whatsapp, type Product, type Section } from './catalog'
import { languages, type Language } from './copy'

export type Page = 'home' | 'menu' | 'ritiro' | 'eventi' | 'contatti'
export type Filter = 'all' | Section
export type Pick = { id: string; size: 50 | 100 | null; quantity: number }
const cartKey = 'taverna-pickup-v1'

export function readRoute(): { page: Page; filter: Filter } {
  const [page, filter] = window.location.hash.slice(1).split('/')
  if (page === 'menu') {
    return { page, filter: sections.find(section => section === filter) ?? 'all' }
  }
  if (page === 'ritiro' || page === 'eventi' || page === 'contatti') return { page, filter: 'all' }
  return { page: 'home', filter: 'all' }
}

export function getLanguage(): Language {
  const requested = new URLSearchParams(location.search).get('lang')
  return languages.find(language => language === requested) ?? 'it'
}

export function normalize(value: string) {
  return value.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().replace(/[^\p{Letter}\p{Number}]+/gu, ' ').trim()
}

export const availableForPickup = new Map(
  products.filter(product => product.pickup).map(product => [product.id, product]),
)

export function loadSelection(): Pick[] {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(cartKey) ?? '[]')
    if (!Array.isArray(saved)) return []
    return saved.filter((item: unknown): item is Pick => {
      if (!item || typeof item !== 'object' || !('id' in item) || typeof item.id !== 'string'
        || !('size' in item) || !('quantity' in item) || typeof item.quantity !== 'number') return false
      const product = availableForPickup.get(item.id)
      return Boolean(product)
        && (product?.pickup === 'te' ? item.size === 50 || item.size === 100 : item.size === null)
        && Number.isInteger(item.quantity) && item.quantity >= 1 && item.quantity <= 24
    })
  } catch {
    return []
  }
}

export function storeSelection(picks: Pick[]) {
  try {
    localStorage.setItem(cartKey, JSON.stringify(picks))
  } catch {
    // The current selection still works when local storage is unavailable.
  }
}

export function changeQuantity(selection: Pick[], product: Product, size: Pick['size'], change: 1 | -1) {
  if (!product.pickup || (product.pickup === 'te' ? size === null : size !== null)) return selection
  const existing = selection.find(pick => pick.id === product.id && pick.size === size)
  if (!existing) return change === 1 ? [...selection, { id: product.id, size, quantity: 1 }] : selection
  return selection.map(pick => pick === existing ? { ...pick, quantity: Math.min(24, pick.quantity + change) } : pick)
    .filter(pick => pick.quantity > 0)
}

export function pickupMessage(selection: Pick[], note: string) {
  const lines = selection.flatMap(pick => {
    const product = availableForPickup.get(pick.id)
    if (!product) return []
    const format = pick.size ? ` · ${pick.size} g` : product.detail ? ` · ${product.detail}` : ''
    return [`• ${pick.quantity} × ${product.name}${format}`]
  })
  return [
    'Ciao Taverna dal Conte, vorrei chiedere la disponibilità per il ritiro di:',
    ...lines,
    ...(note.trim() ? [`Note: ${note.trim()}`] : []),
    'Mi confermate prezzo e orario di ritiro? Grazie!',
  ].join('\n')
}

export function openWhatsappLink(message: string) {
  return `${whatsapp}?text=${encodeURIComponent(message)}`
}
