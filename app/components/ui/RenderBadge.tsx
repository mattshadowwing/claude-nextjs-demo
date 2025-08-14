'use client'

import { useEffect, useState } from 'react'
import type { RenderMethod } from '@/app/lib/types'

interface RenderBadgeProps {
    method: RenderMethod
    label?: string
    position?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right'
}

/**
 * Visual indicator showing the rendering method of a component
 */
export const RenderBadge = ({
                                method,
                                label,
                                position = 'top-right'
                            }: RenderBadgeProps) => {
    const [isClient, setIsClient] = useState(false)

    useEffect(() => {
        setIsClient(true)
    }, [])

    const colorMap: Record<RenderMethod, string> = {
        SSG: 'bg-green-500',
        ISR: 'bg-blue-500',
        SSR: 'bg-yellow-500',
        CSR: 'bg-red-500',
        PPR: 'bg-purple-500',
        Streaming: 'bg-pink-500',
    }

    const positionMap = {
        'top-left': 'top-2 left-2',
        'top-right': 'top-2 right-2',
        'bottom-left': 'bottom-2 left-2',
        'bottom-right': 'bottom-2 right-2',
    }

    return (
        <div
            className={`absolute ${positionMap[position]} z-10 ${colorMap[method]} text-white px-2 py-1 rounded text-xs font-semibold shadow-lg`}
            role="status"
            aria-label={`Rendered using ${method}`}
        >
            {method}
            {label && <span className="ml-1">- {label}</span>}
            {method === 'CSR' && !isClient && (
                <span className="ml-1">(Hydrating...)</span>
            )}
        </div>
    )
}