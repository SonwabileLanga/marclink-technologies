import { Card } from "@/components/ui/card"
import Link from "next/link"
import { scrapeBusinessServices, type VfsCategory } from "@/lib/vfs"

export const fetchCache = "force-cache"

export default async function BusinessServicesPage() {
  let categories: VfsCategory[] = []
  try {
    categories = await scrapeBusinessServices()
  } catch (err) {
    console.error(err)
  }

  return (
    <main className="min-h-screen">
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-12 text-center">
            <h1 className="text-4xl lg:text-5xl font-serif font-light text-gray-900">Business Services (VFS South Africa)</h1>
            <p className="text-gray-600 mt-4">Live-scraped links grouped by category. Click through to VFS for official details.</p>
          </div>

          {categories.length === 0 ? (
            <div className="text-center text-gray-600">No data available right now. Please try again later.</div>
          ) : (
            <div className="space-y-16">
              {categories.map((cat) => (
                <div key={cat.name}>
                  <h2 className="text-2xl font-serif font-medium text-gray-900 mb-6 break-all">{cat.name}</h2>
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {cat.services.map((svc) => (
                      <Card key={svc.url} className="p-6 hover:shadow-lg transition-shadow border-0 shadow">
                        <div className="space-y-2">
                          <h3 className="text-lg font-medium text-gray-900">
                            <Link href={svc.url} target="_blank" className="text-blue-600 hover:underline">
                              {svc.title || svc.url}
                            </Link>
                          </h3>
                          {svc.description ? (
                            <p className="text-sm text-gray-600">{svc.description}</p>
                          ) : null}
                          <p className="text-xs text-gray-500 break-all">{svc.url}</p>
                        </div>
                      </Card>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  )
}
