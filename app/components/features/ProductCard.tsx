import Image from 'next/image'
import Link from 'next/link'
import type { Product } from '@/app/lib/types'

interface ProductCardProps {
    product: Product
    priority?: boolean
}

/**
 * Product card component with optimized image loading
 */
export const ProductCard = ({ product, priority = false }: ProductCardProps) => {
    return (
        <article className="border rounded-lg p-4 hover:shadow-lg transition-shadow">
            <Link href={`/product/${product.id}`}>
                <div className="relative h-48 mb-4">
                    <Image
                        src={product.thumbnail}
                        alt={product.title}
                        fill
                        className="object-cover rounded"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        priority={priority}
                    />
                </div>
                <h3 className="font-semibold text-lg mb-2 line-clamp-1">{product.title}</h3>
                <p className="text-gray-600 text-sm mb-2 line-clamp-2">{product.description}</p>
                <div className="flex justify-between items-center">
                    <div>
            <span className="text-xl font-bold text-indigo-600">
              ${product.price.toFixed(2)}
            </span>
                        {product.discountPercentage > 0 && (
                            <span className="ml-2 text-sm text-green-600">
                -{product.discountPercentage.toFixed(0)}%
              </span>
                        )}
                    </div>
                    <div className="flex items-center gap-1">
                        <span className="text-yellow-500">★</span>
                        <span className="text-sm text-gray-600">
              {product.rating.toFixed(1)}
            </span>
                    </div>
                </div>
            </Link>
        </article>
    )
}