"use client"

import { useMemo, useState } from "react"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import Link from "next/link"
import { ExternalLink, Search } from "lucide-react"
import type { VfsCategory } from "@/lib/vfs"

export function BusinessServicesBrowser({ categories }: { categories: VfsCategory[] }) {
  const [query, setQuery] = useState("")

  const firstTab = categories[0]?.name

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return categories
    return categories
      .map((cat) => ({
        ...cat,
        services: cat.services.filter((svc) => `${svc.title} ${svc.url}`.toLowerCase().includes(q)),
      }))
      .filter((cat) => cat.services.length > 0)
  }, [categories, query])

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Search visa info (e.g. business visa, fees, documents)"
            className="pl-9"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      </div>

      <Tabs defaultValue={firstTab} className="w-full">
        <TabsList className="flex flex-wrap gap-2">
          {filtered.map((cat) => (
            <TabsTrigger key={cat.name} value={cat.name} className="capitalize">
              {cat.name}
            </TabsTrigger>
          ))}
        </TabsList>

        {filtered.map((cat) => (
          <TabsContent key={cat.name} value={cat.name} className="pt-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {cat.services.map((svc) => (
                <Card key={svc.url} className="p-5 hover:shadow-lg transition-shadow border-0 shadow">
                  <div className="space-y-2">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-base font-medium text-gray-900 leading-tight">
                        <Link href={svc.url} target="_blank" className="text-blue-600 hover:underline inline-flex items-center gap-1">
                          {svc.title || svc.url}
                          <ExternalLink className="h-3.5 w-3.5" />
                        </Link>
                      </h3>
                    </div>
                    <p className="text-xs text-gray-500 break-all">{svc.url}</p>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  )
}
