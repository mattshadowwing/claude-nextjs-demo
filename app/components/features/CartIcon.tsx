'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { RenderBadge } from '../ui/RenderBadge'
import { apiClient } from '@/app/lib/api-client'
import type { Cart } from '@/app/lib/types'

/**
 * Cart icon with item count - Client Component
 */
export const CartIcon = () => {
    const [cart, setCart] = useState<Cart | null>(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const fetchCart = async () => {
            try {
                const data = await apiClient.getCart()
                setCart(data)
            } catch (error) {
                console.error('Failed to fetch cart:', error)
            } finally {
                setLoading(false)
            }
        }

        fetchCart()
    }, [])

    if (loading) {
        return (
            <div className="w-8 h-8 bg-gray-200 rounded animate-pulse" />
        )
    }

    return (
        <Link href="/cart" className="relative">
            <RenderBadge method="CSR" label="Cart Icon" />
            <svg
                className="w-8 h-8 text-gray-700"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-label={`Cart with ${cart?.totalQuantity || 0} items`}
            >
                <path d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17M17 13v6m0 0a2 2 0 100 4 2 2 0 000-4zm-10 0a2 2 0 100 4 2 2 0 000-4z" />
            </svg>
            {cart && cart.totalQuantity > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">
          {cart.totalQuantity}
        </span>
            )}
        </Link>
    )
}