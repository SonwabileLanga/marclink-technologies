"use client"

import { useState } from "react"
import Link from "next/link"
import { AlertCircle, CheckCircle, Minus, Plus, ShoppingBag, ShoppingCart, Trash2, Truck } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { formatRand } from "@/lib/products"
import { useCart } from "@/components/cart-provider"

type Status = { type: "success" | "error"; message: string } | null

export function CartView() {
  const { items, count, total, hydrated, setQty, remove, clear } = useCart()
  const [customer, setCustomer] = useState({ name: "", phone: "", email: "", notes: "" })
  const [status, setStatus] = useState<Status>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async () => {
    setStatus(null)

    if (!customer.name.trim() || !customer.phone.trim()) {
      setStatus({ type: "error", message: "Please enter your name and phone number so we can confirm your order." })
      return
    }

    setIsSubmitting(true)

    try {
      const response = await fetch("/api/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: items.map((item) => ({ id: item.product.id, qty: item.qty })),
          customer,
        }),
      })

      const payload = await response.json().catch(() => ({}))

      if (!response.ok) {
        throw new Error(payload?.message ?? "We could not send your order. Please try again.")
      }

      setStatus({
        type: "success",
        message:
          payload?.orderId
            ? `Order ${payload.orderId} received. We will call you on ${customer.phone} to confirm stock and payment.`
            : `Order received. We will call you on ${customer.phone} to confirm stock and payment.`,
      })
      clear()
      setCustomer({ name: "", phone: "", email: "", notes: "" })
    } catch (error) {
      setStatus({
        type: "error",
        message: error instanceof Error ? error.message : "Something went wrong. Please try again.",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section className="bg-slate-50 py-12 min-h-screen">
      <div className="container mx-auto px-4 max-w-5xl">
        <h1 className="text-4xl font-serif font-bold text-gray-900 mb-2">Your Cart</h1>
        <p className="text-gray-600 mb-8">
          {hydrated && count > 0
            ? `${count} ${count === 1 ? "item" : "items"} ready to order`
            : "Replacement parts from our Mossel Bay workshop"}
        </p>

        {status && (
          <div
            className={`mb-6 p-4 rounded-lg flex items-start gap-3 ${
              status.type === "success"
                ? "bg-green-50 border border-green-200 text-green-800"
                : "bg-red-50 border border-red-200 text-red-800"
            }`}
            role="status"
          >
            {status.type === "success" ? (
              <CheckCircle className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
            ) : (
              <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
            )}
            <p className="font-semibold">{status.message}</p>
          </div>
        )}

        {!hydrated ? (
          <div className="bg-white rounded-xl border border-gray-200 p-16 text-center text-gray-500">
            Loading your cart…
          </div>
        ) : items.length === 0 ? (
          <div className="bg-white rounded-xl border border-gray-200 py-20 text-center">
            <ShoppingCart className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <h2 className="text-2xl font-serif font-bold text-gray-900 mb-2">Your cart is empty</h2>
            <p className="text-gray-600 mb-6">Add some products to get started!</p>
            <Link href="/shop">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white">
                <ShoppingBag className="w-4 h-4 mr-2" /> Browse Shop
              </Button>
            </Link>
          </div>
        ) : (
          <div className="grid lg:grid-cols-[1.6fr_1fr] gap-8 items-start">
            {/* Line items */}
            <div className="bg-white rounded-xl border border-gray-200 divide-y divide-gray-100">
              {items.map((item) => (
                <div key={item.product.id} className="p-4 md:p-6 flex gap-4 items-start">
                  <div className="w-16 h-16 shrink-0 rounded-lg bg-gradient-to-br from-blue-50 to-slate-100 flex items-center justify-center">
                    <ShoppingBag className="w-6 h-6 text-blue-300" aria-hidden="true" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <h2 className="font-serif font-bold text-gray-900 leading-snug">
                      {item.product.brand} {item.product.name}
                    </h2>
                    <Badge
                      variant="outline"
                      className="mt-1 border-blue-200 text-blue-700 bg-blue-50 text-[11px]"
                    >
                      {item.product.quality}
                    </Badge>
                    <p className="text-sm text-gray-600 mt-2">{formatRand(item.product.price)} each</p>

                    <div className="flex items-center gap-4 mt-3">
                      <div className="flex items-center border border-gray-300 rounded-md overflow-hidden">
                        <button
                          type="button"
                          onClick={() => setQty(item.product.id, item.qty - 1)}
                          className="p-2 hover:bg-gray-100 transition-colors"
                          aria-label={`Decrease quantity of ${item.product.name}`}
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="w-10 text-center font-semibold text-sm" aria-live="polite">
                          {item.qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => setQty(item.product.id, item.qty + 1)}
                          className="p-2 hover:bg-gray-100 transition-colors"
                          aria-label={`Increase quantity of ${item.product.name}`}
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => remove(item.product.id)}
                        className="text-sm text-red-600 hover:text-red-700 font-medium inline-flex items-center gap-1"
                      >
                        <Trash2 className="w-4 h-4" /> Remove
                      </button>
                    </div>
                  </div>

                  <div className="font-bold text-gray-900 whitespace-nowrap">
                    {formatRand(item.product.price * item.qty)}
                  </div>
                </div>
              ))}

              <div className="p-4 md:p-6 flex justify-between items-center">
                <Link href="/shop" className="text-blue-600 hover:text-blue-700 font-semibold text-sm">
                  ← Continue shopping
                </Link>
                <button
                  type="button"
                  onClick={clear}
                  className="text-sm text-gray-500 hover:text-red-600 font-medium"
                >
                  Clear cart
                </button>
              </div>
            </div>

            {/* Summary and order request */}
            <div className="bg-white rounded-xl border border-gray-200 p-6 lg:sticky lg:top-28">
              <h2 className="font-serif font-bold text-xl text-gray-900 mb-4">Order Summary</h2>

              <dl className="space-y-3 text-sm border-b border-gray-100 pb-4 mb-4">
                <div className="flex justify-between">
                  <dt className="text-gray-600">Items</dt>
                  <dd className="font-medium text-gray-900">{count}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-gray-600">Collection</dt>
                  <dd className="font-medium text-green-700">Free in store</dd>
                </div>
                <div className="flex justify-between items-baseline pt-2">
                  <dt className="font-semibold text-gray-900">Total</dt>
                  <dd className="text-2xl font-bold text-gray-900">{formatRand(total)}</dd>
                </div>
              </dl>

              <p className="flex items-start gap-2 text-xs text-gray-500 mb-5">
                <Truck className="w-4 h-4 shrink-0 mt-0.5" />
                Techs fit your part in store. We confirm stock and final price before you pay.
              </p>

              <div className="space-y-3">
                <Input
                  placeholder="Full name *"
                  value={customer.name}
                  onChange={(event) => setCustomer({ ...customer, name: event.target.value })}
                  aria-label="Full name"
                />
                <Input
                  placeholder="Phone number *"
                  value={customer.phone}
                  onChange={(event) => setCustomer({ ...customer, phone: event.target.value })}
                  inputMode="tel"
                  aria-label="Phone number"
                />
                <Input
                  placeholder="Email (optional)"
                  value={customer.email}
                  onChange={(event) => setCustomer({ ...customer, email: event.target.value })}
                  type="email"
                  aria-label="Email address"
                />
                <Textarea
                  placeholder="Device details or notes (optional)"
                  value={customer.notes}
                  onChange={(event) => setCustomer({ ...customer, notes: event.target.value })}
                  rows={3}
                  aria-label="Order notes"
                />
              </div>

              <Button
                onClick={handleSubmit}
                disabled={isSubmitting}
                size="lg"
                className="w-full mt-5 bg-blue-600 hover:bg-blue-700 text-white"
              >
                {isSubmitting ? "Sending order…" : "Submit Order Request"}
              </Button>

              <p className="text-xs text-gray-500 text-center mt-3">
                No online payment — we call you to confirm. Or call{" "}
                <a href="tel:0796644820" className="text-blue-600 font-semibold">
                  079 664 4820
                </a>
                .
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
