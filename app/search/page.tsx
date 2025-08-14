import { RenderBadge } from '@/app/components/ui/RenderBadge'
import { ProductCard } from '@/app/components/features/ProductCard'
import { SearchBar } from '@/app/components/features/SearchBar'
import { apiClient } from '@/app/lib/api-client'
import type {PageProps, Product} from '@/app/lib/types'

// Force dynamic rendering for search results
export const dynamic = 'force-dynamic'

/**
 * Search page using SSR (Server-Side Rendering)
 */
export default async function SearchPage({ searchParams }: PageProps) {
    const params = await searchParams
    const query = params?.q as string || ''

    let products: Product[] = []

    if (query) {
        const searchResults = await apiClient.searchProducts(query)
        products = searchResults.products
    }

    return (
        <div className="relative max-w-7xl mx-auto px-4 py-8">
            <RenderBadge method="SSR" label="Search Page" />

            <h1 className="text-3xl font-bold mb-8">Search Products</h1>

            <div className="mb-8">
                <SearchBar />
            </div>

            {query && (
                <div>
                    <p className="text-gray-600 mb-4">
                        Found {products.length} results for &quot;{query}&quot;
                    </p>

                    {products.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {products.map(product => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </div>
                    ) : (
                        <p className="text-center py-12 text-gray-500">
                            No products found. Try a different search term.
                        </p>
                    )}
                </div>
            )}
        </div>
    )
}