import { Suspense } from 'react'
import Link from 'next/link'
import { RenderBadge } from '@/app/components/ui/RenderBadge'
import { ProductCard } from '@/app/components/features/ProductCard'
import { ProductSkeleton } from '@/app/components/ui/LoadingState'
import { apiClient } from '@/app/lib/api-client'

// Revalidate every 60 seconds
export const revalidate = 60

/**
 * Home page using ISR (Incremental Static Regeneration)
 */
export default async function HomePage() {
  // Fetch data from external API
  const [productsData, categories] = await Promise.all([
    apiClient.getProducts(6),
    apiClient.getCategories(),
  ])

  const featuredProducts = productsData.products.slice(0, 3)
  const displayCategories = categories.slice(0, 4)

  return (
      <div className="relative">
        <RenderBadge method="ISR" label="Home Page" />

        {/* Hero Section */}
        <section className="bg-indigo-600 text-white py-20">
          <div className="max-w-7xl mx-auto px-4">
            <h1 className="text-4xl font-bold mb-4">
              Welcome to Next.js 15 Demo Store
            </h1>
            <p className="text-xl">
              This page uses ISR - Revalidates every 60 seconds
            </p>
            <p className="mt-2 text-indigo-200">
              Last updated: {new Date().toLocaleString()}
            </p>
          </div>
        </section>

        {/* Categories */}
        <section className="py-12" aria-labelledby="categories-heading">
          <div className="max-w-7xl mx-auto px-4">
            <h2 id="categories-heading" className="text-2xl font-bold mb-6">
              Shop by Category
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {displayCategories.map(category => (
                  <Link
                      key={category.slug}
                      href={`/category/${category.slug}`}
                      className="relative h-32 rounded-lg overflow-hidden bg-gradient-to-br from-indigo-500 to-purple-600 hover:opacity-90 transition-opacity"
                  >
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-white text-center">
                        <h3 className="font-semibold text-lg">{category.name}</h3>
                      </div>
                    </div>
                  </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Products */}
        <section className="py-12 bg-gray-50" aria-labelledby="featured-heading">
          <div className="max-w-7xl mx-auto px-4">
            <h2 id="featured-heading" className="text-2xl font-bold mb-6">
              Featured Products
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Suspense fallback={<ProductSkeleton />}>
                {featuredProducts.map((product, index) => (
                    <ProductCard
                        key={product.id}
                        product={product}
                        priority={index === 0}
                    />
                ))}
              </Suspense>
            </div>
          </div>
        </section>
      </div>
  )
}