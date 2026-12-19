"use client"

import { useMemo, useState } from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Check, Package, Search, ShoppingCart, Smartphone } from "lucide-react"
import { brands, formatRand, products, type Brand } from "@/lib/products"
import { useCart } from "@/components/cart-provider"

type BrandFilter = "All" | Brand
type SortKey = "featured" | "price-asc" | "price-desc" | "name"

const sortOptions: Array<{ key: SortKey; label: string }> = [
  { key: "featured", label: "Featured" },
  { key: "price-asc", label: "Price: low to high" },
  { key: "price-desc", label: "Price: high to low" },
  { key: "name", label: "Name A-Z" },
]

export function Shop() {
  const [query, setQuery] = useState("")
  const [brand, setBrand] = useState<BrandFilter>("All")
  const [sort, setSort] = useState<SortKey>("featured")
  const [justAdded, setJustAdded] = useState<string | null>(null)
  const { add } = useCart()

  const visible = useMemo(() => {
    const term = query.trim().toLowerCase()

    const filtered = products.filter((product) => {
      const matchesBrand = brand === "All" || product.brand === brand
      const matchesQuery =
        term.length === 0 ||
        product.name.toLowerCase().includes(term) ||
        product.brand.toLowerCase().includes(term) ||
        product.quality.toLowerCase().includes(term)
      return matchesBrand && matchesQuery
    })

    switch (sort) {
      case "price-asc":
        return [...filtered].sort((a, b) => a.price - b.price)
      case "price-desc":
        return [...filtered].sort((a, b) => b.price - a.price)
      case "name":
        return [...filtered].sort((a, b) => a.name.localeCompare(b.name))
      default:
        return filtered
    }
  }, [query, brand, sort])

  const handleAdd = (id: string) => {
    add(id)
    setJustAdded(id)
    window.setTimeout(() => setJustAdded((current) => (current === id ? null : current)), 1600)
  }

  return (
    <section className="bg-slate-50 py-12 min-h-screen">
      <div className="container mx-auto px-4">
        {/* Page heading */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 rounded-full px-4 py-1.5 text-sm font-semibold mb-4">
            <Smartphone className="w-4 h-4" />
            Replacement Parts
          </div>
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-3">LCD Shop</h1>
          <p className="text-lg text-gray-600">Find the perfect LCD replacement for your phone</p>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 md:p-6 mb-8">
          <div className="grid lg:grid-cols-[1fr_auto] gap-4 items-center">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search by model, e.g. A54, iPhone 13, P SMART"
                className="pl-10 h-12"
                aria-label="Search LCD stock"
              />
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              <label htmlFor="shop-sort" className="text-sm font-medium text-gray-600">
                Sort
              </label>
              <select
                id="shop-sort"
                value={sort}
                onChange={(event) => setSort(event.target.value as SortKey)}
                className="h-12 rounded-md border border-gray-300 bg-white px-3 text-sm font-medium text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {sortOptions.map((option) => (
                  <option key={option.key} value={option.key}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mt-4">
            {(["All", ...brands] as BrandFilter[]).map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setBrand(option)}
                aria-pressed={brand === option}
                className={`px-4 py-2 rounded-full text-sm font-semibold border transition-colors ${
                  brand === option
                    ? "bg-blue-600 border-blue-600 text-white"
                    : "bg-white border-gray-300 text-gray-700 hover:border-blue-400 hover:text-blue-600"
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </div>

        <p className="text-sm text-gray-600 mb-6" aria-live="polite">
          Showing <span className="font-semibold text-gray-900">{visible.length}</span> of {products.length} products
        </p>

        {/* Product grid */}
        {visible.length === 0 ? (
          <div className="bg-white rounded-xl border border-gray-200 py-20 text-center">
            <Package className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-gray-900 mb-2">No parts matched your search</h2>
            <p className="text-gray-600 mb-6">Try a different model name, or clear your filters.</p>
            <Button
              variant="outline"
              onClick={() => {
                setQuery("")
                setBrand("All")
              }}
            >
              Clear filters
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6">
            {visible.map((product) => (
              <article
                key={product.id}
                className="service-card bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-lg flex flex-col p-4"
              >
                <div className="w-full aspect-square rounded-lg bg-gradient-to-br from-blue-50 to-slate-100 flex items-center justify-center mb-4">
                  <Smartphone className="w-10 h-10 text-blue-300" aria-hidden="true" />
                </div>

                <h2 className="font-serif font-bold text-gray-900 text-base leading-snug mb-1">
                  {product.brand} {product.name}
                </h2>
                <Badge variant="outline" className="self-start mb-3 border-blue-200 text-blue-700 bg-blue-50 text-[11px]">
                  {product.quality}
                </Badge>

                <div className="mt-auto">
                  <div className="flex items-baseline justify-between mb-3">
                    <span className="text-xl font-bold text-gray-900">{formatRand(product.price)}</span>
                    <span className="text-xs font-semibold text-green-700">In Stock</span>
                  </div>

                  <Button
                    onClick={() => handleAdd(product.id)}
                    className={`w-full ${justAdded === product.id ? "bg-green-600 hover:bg-green-700" : "bg-blue-600 hover:bg-blue-700"} text-white`}
                    size="sm"
                  >
                    {justAdded === product.id ? (
                      <>
                        <Check className="w-4 h-4 mr-1" /> Added
                      </>
                    ) : (
                      <>
                        <ShoppingCart className="w-4 h-4 mr-1" /> Add to Cart
                      </>
                    )}
                  </Button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
