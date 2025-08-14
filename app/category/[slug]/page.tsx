import { RenderBadge } from '@/app/components/ui/RenderBadge'
import { ProductCard } from '@/app/components/features/ProductCard'
import { apiClient } from '@/app/lib/api-client'
import type { PageProps } from '@/app/lib/types'

// Revalidate every 5 minutes
export const revalidate = 300

// Generate static params for known categories
export async function generateStaticParams() {
    const categories = await apiClient.getCategories()
    return categories.map(category => ({
        slug: category.slug,
    }))
}

/**
 * Category page using ISR
 */
export default async function CategoryPage({ params }: PageProps) {
    const { slug } = await params

    const [productsData, categories] = await Promise.all([
        apiClient.getProductsByCategory(slug),
        apiClient.getCategories(),
    ])

    const category = categories.find(c => c.slug === slug)

    if (!category) {
        return <div>Category not found</div>
    }

    return (
        <div className="relative">
            <RenderBadge method="ISR" label={`Category: ${category.name}`} />

            <section className="py-8 bg-gray-100">
                <div className="max-w-7xl mx-auto px-4">
                    <h1 className="text-3xl font-bold mb-2">{category.name}</h1>
                    <p className="text-gray-600">
                        {productsData.total} products • Updates every 5 minutes
                    </p>
                </div>
            </section>

            <section className="py-12">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {productsData.products.map(product => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                </div>
            </section>
        </div>
    )
}