import { Suspense } from 'react'
import Image from 'next/image'
import { RenderBadge } from '@/app/components/ui/RenderBadge'
import { LoadingState } from '@/app/components/ui/LoadingState'
import { apiClient } from '@/app/lib/api-client'

// Dynamic cart content
async function CartContent() {
    const cart = await apiClient.getCart()

    if (cart.products.length === 0) {
        return <p>Your cart is empty</p>
    }

    return (
        <div className="space-y-4">
            {cart.products.map(item => (
                <div key={item.id} className="flex gap-4 border-b pb-4">
                    <div className="relative w-20 h-20">
                        <Image
                            src={item.thumbnail}
                            alt={item.title}
                            fill
                            className="object-cover rounded"
                        />
                    </div>
                    <div className="flex-1">
                        <h3 className="font-semibold">{item.title}</h3>
                        <p className="text-gray-600">Quantity: {item.quantity}</p>
                        <p className="text-sm text-gray-500">
                            ${item.price.toFixed(2)} each
                        </p>
                    </div>
                    <div className="text-right">
                        <p className="font-semibold">${item.total.toFixed(2)}</p>
                        {item.discountPercentage > 0 && (
                            <p className="text-sm text-green-600">
                                -{item.discountPercentage.toFixed(0)}%
                            </p>
                        )}
                    </div>
                </div>
            ))}

            <div className="text-right space-y-2">
                <p className="text-lg">
                    Subtotal: <span className="font-semibold">${cart.total.toFixed(2)}</span>
                </p>
                {cart.total !== cart.discountedTotal && (
                    <p className="text-lg text-green-600">
                        After discounts: <span className="font-semibold">${cart.discountedTotal.toFixed(2)}</span>
                    </p>
                )}
                <button className="mt-4 bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700">
                    Checkout
                </button>
            </div>
        </div>
    )
}

/**
 * Cart page using Hybrid rendering
 */
export default function CartPage() {
    return (
        <div className="relative max-w-7xl mx-auto px-4 py-8">
            <RenderBadge method="SSR" label="Cart Page" />

            <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>

            <div className="grid md:grid-cols-3 gap-8">
                <div className="md:col-span-2 relative">
                    <RenderBadge method="Streaming" label="Cart Items" position="top-left" />
                    <Suspense fallback={<LoadingState text="Loading cart..." />}>
                        <CartContent />
                    </Suspense>
                </div>

                <div className="relative">
                    <RenderBadge method="SSG" label="Help Section" position="top-left" />
                    <div className="border rounded-lg p-6 bg-gray-50">
                        <h2 className="font-semibold mb-2">Need Help?</h2>
                        <p className="text-sm text-gray-600 mb-4">
                            Contact our support team for assistance
                        </p>
                        <ul className="text-sm space-y-2">
                            <li>✓ Free shipping over $50</li>
                            <li>✓ 30-day return policy</li>
                            <li>✓ Secure checkout</li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    )
}