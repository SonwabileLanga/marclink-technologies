import * as cheerio from "cheerio"

export type VfsService = {
  title: string
  url: string
  description?: string
  category?: string
}

export type VfsCategory = {
  name: string
  services: VfsService[]
}

const BASE = "https://www.vfsglobal.com/southafrica/"

async function fetchHtml(url: string): Promise<string> {
  const res = await fetch(url, { headers: { "user-agent": "Mozilla/5.0 VFS-Scraper" } })
  if (!res.ok) throw new Error(`Failed to fetch ${url}: ${res.status}`)
  return await res.text()
}

export async function scrapeBusinessServices(): Promise<VfsCategory[]> {
  // Note: VFS uses dynamic routing and multiple country pages. We start at the root.
  const html = await fetchHtml(BASE)
  const $ = cheerio.load(html)

  // Heuristic: find links that include "business" or relevant visa/services terms under South Africa.
  const candidates: VfsService[] = []

  $("a[href]").each((_, el) => {
    const href = $(el).attr("href") || ""
    const text = $(el).text().trim()

    if (!href) return

    const absoluteUrl = href.startsWith("http") ? href : new URL(href, BASE).toString()

    const isRelevant = /business|corporate|company|work|trade|service|visa/i.test(text + " " + href)
    if (isRelevant && absoluteUrl.includes("vfsglobal.com")) {
      candidates.push({ title: text || absoluteUrl, url: absoluteUrl })
    }
  })

  // Group by domain path segments as categories for a simple first pass
  const byCategory: Record<string, VfsService[]> = {}
  for (const svc of candidates) {
    try {
      const url = new URL(svc.url)
      const parts = url.pathname.split("/").filter(Boolean)
      const key = parts.slice(0, 3).join("/") || "general"
      if (!byCategory[key]) byCategory[key] = []
      byCategory[key].push(svc)
    } catch {
      const key = "general"
      if (!byCategory[key]) byCategory[key] = []
      byCategory[key].push(svc)
    }
  }

  const categories: VfsCategory[] = Object.entries(byCategory)
    .map(([name, services]) => ({
      name,
      services: dedupeAndSortServices(services),
    }))
    .sort((a, b) => a.name.localeCompare(b.name))

  return categories
}

function dedupeAndSortServices(services: VfsService[]): VfsService[] {
  const seen = new Set<string>()
  const result: VfsService[] = []
  for (const svc of services) {
    const key = svc.url
    if (seen.has(key)) continue
    seen.add(key)
    result.push(svc)
  }
  return result.sort((a, b) => a.title.localeCompare(b.title))
}
