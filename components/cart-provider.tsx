"use client"

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react"
import { getProduct, type Product } from "@/lib/products"

export type CartLine = { id: string; qty: number }
export type CartItem = { product: Product; qty: number }

type CartContextValue = {
  lines: CartLine[]
  items: CartItem[]
  count: number
  total: number
  hydrated: boolean
  add: (id: string, qty?: number) => void
  remove: (id: string) => void
  setQty: (id: string, qty: number) => void
  clear: () => void
}

const CartContext = createContext<CartContextValue | null>(null)
const STORAGE_KEY = "marclink-cart-v1"

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([])
  const [hydrated, setHydrated] = useState(false)

  // Restore cart from the browser after mount so server and client markup match.
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY)
      if (raw) {
        const parsed: unknown = JSON.parse(raw)
        if (Array.isArray(parsed)) {
          const clean = parsed
            .filter((line): line is CartLine =>
              Boolean(line) && typeof line === "object" && typeof (line as CartLine).id === "string",
            )
            .map((line) => ({ id: line.id, qty: Math.max(1, Number(line.qty) || 1) }))
            .filter((line) => Boolean(getProduct(line.id)))
          setLines(clean)
        }
      }
    } catch {
      // Corrupt or unavailable storage - start with an empty cart.
    }
    setHydrated(true)
  }, [])

  useEffect(() => {
    if (!hydrated) return
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lines))
    } catch {
      // Storage may be full or blocked - the cart still works in memory.
    }
  }, [lines, hydrated])

  const add = useCallback((id: string, qty = 1) => {
    if (!getProduct(id)) return
    setLines((current) => {
      const existing = current.find((line) => line.id === id)
      if (existing) {
        return current.map((line) => (line.id === id ? { ...line, qty: line.qty + qty } : line))
      }
      return [...current, { id, qty }]
    })
  }, [])

  const remove = useCallback((id: string) => {
    setLines((current) => current.filter((line) => line.id !== id))
  }, [])

  const setQty = useCallback((id: string, qty: number) => {
    setLines((current) =>
      qty <= 0
        ? current.filter((line) => line.id !== id)
        : current.map((line) => (line.id === id ? { ...line, qty } : line)),
    )
  }, [])

  const clear = useCallback(() => setLines([]), [])

  const items = useMemo<CartItem[]>(() => {
    return lines.flatMap((line) => {
      const product = getProduct(line.id)
      return product ? [{ product, qty: line.qty }] : []
    })
  }, [lines])

  const count = useMemo(() => items.reduce((sum, item) => sum + item.qty, 0), [items])
  const total = useMemo(() => items.reduce((sum, item) => sum + item.qty * item.product.price, 0), [items])

  const value = useMemo<CartContextValue>(
    () => ({ lines, items, count, total, hydrated, add, remove, setQty, clear }),
    [lines, items, count, total, hydrated, add, remove, setQty, clear],
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error("useCart must be used inside <CartProvider>")
  }
  return context
}
