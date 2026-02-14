import { scrapeBusinessServices, type VfsCategory } from "@/lib/vfs"
import { BusinessServicesBrowser } from "@/components/business-services-browser"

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
          <div className="mb-10 text-center">
            <h1 className="text-4xl lg:text-5xl font-serif font-light text-gray-900">Business & Visa Information</h1>
            <p className="text-gray-600 mt-4">Curated links from VFS South Africa, organized for business and visa needs.</p>
          </div>

          {categories.length === 0 ? (
            <div className="text-center text-gray-600">No data available right now. Please try again later.</div>
          ) : (
            <BusinessServicesBrowser categories={categories} />
          )}
        </div>
      </section>
    </main>
  )
}
