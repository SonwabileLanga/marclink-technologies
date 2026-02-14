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

// Curated order for business/visa-focused browsing
const CATEGORY_ORDER = [
  "Visa types",
  "How to apply",
  "Book appointment",
  "Required documents",
  "Fees",
  "Processing time",
  "Track application",
  "Application centres",
  "Customer support",
  "Other business links",
]

export async function scrapeBusinessServices(): Promise<VfsCategory[]> {
  const html = await fetchHtml(BASE)
  const $ = cheerio.load(html)

  const services: VfsService[] = []

  $("a[href]").each((_, el) => {
    const hrefRaw = $(el).attr("href") || ""
    const textRaw = $(el).text().replace(/\s+/g, " ").trim()
    if (!hrefRaw) return

    const absoluteUrl = toAbsoluteUrl(hrefRaw)
    if (!absoluteUrl) return

    // Limit to VFS domain and South Africa context when possible
    if (!/vfsglobal\.com/i.test(absoluteUrl)) return
    if (!/southafrica/i.test(absoluteUrl)) return

    // Focus on visa/business-related links
    const hay = `${textRaw} ${absoluteUrl}`
    if (!/visa|business|work|appointment|document|fee|charge|processing|track|support|centre|center/i.test(hay)) return

    const title = textRaw || absoluteUrl
    const category = classifyLink(title, absoluteUrl)
    services.push({ title, url: absoluteUrl, category })
  })

  // Group into curated categories
  const grouped: Record<string, VfsService[]> = {}
  for (const svc of dedupeAndSortServices(services)) {
    const cat = svc.category || "Other business links"
    if (!grouped[cat]) grouped[cat] = []
    grouped[cat].push(svc)
  }

  // Map into ordered categories and filter out empties
  const categories: VfsCategory[] = CATEGORY_ORDER
    .map((name) => ({ name, services: (grouped[name] || []).slice().sort((a, b) => a.title.localeCompare(b.title)) }))
    .filter((c) => c.services.length > 0)

  return categories
}

function classifyLink(title: string, url: string): string {
  const hay = `${title} ${url}`.toLowerCase()
  if (/visa\s*type|type\s*of\s*visa|business\s*visa|work\s*visa|category\s*visa/.test(hay)) return "Visa types"
  if (/apply|how\s*to\s*apply|submission|prepare\s*application/.test(hay)) return "How to apply"
  if (/book|appointment|schedule/.test(hay)) return "Book appointment"
  if (/document|checklist|requirements|supporting\s*documents/.test(hay)) return "Required documents"
  if (/fee|pricing|charges|payment/.test(hay)) return "Fees"
  if (/processing|timeline|turnaround|time/.test(hay)) return "Processing time"
  if (/track|status/.test(hay)) return "Track application"
  if (/centre|center|application\s*centre|location|where\s*to\s*apply|office/.test(hay)) return "Application centres"
  if (/contact|support|helpdesk|call\s*centre|email/.test(hay)) return "Customer support"
  return "Other business links"
}

function toAbsoluteUrl(href: string): string | null {
  try {
    const abs = href.startsWith("http") ? href : new URL(href, BASE).toString()
    return abs
  } catch {
    return null
  }
}

function dedupeAndSortServices(services: VfsService[]): VfsService[] {
  const byUrl = new Map<string, VfsService>()
  for (const svc of services) {
    if (!byUrl.has(svc.url)) byUrl.set(svc.url, svc)
  }
  return Array.from(byUrl.values()).sort((a, b) => a.title.localeCompare(b.title))
}
