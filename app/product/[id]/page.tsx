import { Suspense } from 'react'
import Image from 'next/image'
import { RenderBadge } from '@/app/components/ui/RenderBadge'
import { LoadingState } from '@/app/components/ui/LoadingState'
import { ProductCard } from '@/app/components/features/ProductCard'
import { apiClient } from '@/app/lib/api-client'
import type { PageProps } from '@/app/lib/types'

// Enable Partial Pre-rendering
export const experimental_ppr = true

// Static shell component
const ProductShell = ({ children }: { children: React.ReactNode }) => {
    return (
        <div className="max-w-7xl mx-auto px-4 py-8">
            <div className="grid md:grid-cols-2 gap-8">
                {children}
            </div>
        </div>
    )
}

// Dynamic product details
async function ProductDetails({ id }: { id: string }) {
    const product = await apiClient.getProduct(id)

    return (
        <>
            <div className="relative">
                <RenderBadge method="Streaming" label="Product Image" />
                <div className="relative h-96">
                    <Image
                        src={product.thumbnail}
                        alt={product.title}
                        fill
                        className="object-cover rounded-lg"
                        priority
                    />
                </div>
                {product.images.length > 1 && (
                    <div className="flex gap-2 mt-4">
                        {product.images.slice(0, 4).map((img, idx) => (
                            <div key={idx} className="relative w-20 h-20">
                                <Image
                                    src={img}
                                    alt={`${product.title} ${idx + 1}`}
                                    fill
                                    className="object-cover rounded"
                                />
                            </div>
                        ))}
                    </div>
                )}
            </div>

            <div className="relative">
                <RenderBadge method="Streaming" label="Product Info" />
                <h1 className="text-3xl font-bold mb-2">{product.title}</h1>
                <p className="text-gray-600 mb-4">{product.brand}</p>
                <div className="flex items-center gap-4 mb-4">
          <span className="text-2xl text-indigo-600 font-semibold">
            ${product.price.toFixed(2)}
          </span>
                    {product.discountPercentage > 0 && (
                        <span className="text-sm text-green-600 bg-green-100 px-2 py-1 rounded">
              Save {product.discountPercentage.toFixed(0)}%
            </span>
                    )}
                </div>
                <p className="text-gray-600 mb-6">{product.description}</p>

                <div className="flex items-center gap-4 mb-6">
                    <div className="flex items-center">
                        <span className="text-yellow-500">★</span>
                        <span className="ml-1">{product.rating.toFixed(1)}</span>
                    </div>
                    <span className="text-green-600">
            {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
          </span>
                </div>

                <button
                    className="w-full bg-indigo-600 text-white py-3 rounded-lg hover:bg-indigo-700 disabled:bg-gray-400"
                    disabled={product.stock === 0}
                >
                    Add to Cart
                </button>
            </div>
        </>
    )
}

// Dynamic recommendations
async function Recommendations({ category }: { category: string }) {
    const productsData = await apiClient.getProductsByCategory(category)
    const products = productsData.products.slice(0, 3)

    return (
        <section className="mt-12 relative">
            <RenderBadge method="Streaming" label="Recommendations" />
            <h2 className="text-2xl font-bold mb-4">You might also like</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {products.map(product => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
        </section>
    )
}

/**
 * Product page using PPR (Partial Pre-rendering)
 */
export default async function ProductPage({ params }: PageProps) {
    const { id } = await params

    // Fetch initial product data for category
    const product = await apiClient.getProduct(id)

    return (
        <div className="relative">
            <RenderBadge method="PPR" label="Product Page" />

            <ProductShell>
                <Suspense fallback={
                    <div className="col-span-2">
                        <LoadingState text="Loading product details..." />
                    </div>
                }>
                    <ProductDetails id={id} />
                </Suspense>
            </ProductShell>

            <div className="max-w-7xl mx-auto px-4">
                <Suspense fallback={<LoadingState text="Loading recommendations..." />}>
                    <Recommendations category={product.category} />
                </Suspense>
            </div>
        </div>
    )
}