import { Suspense } from 'react'
import { Navigation } from './Navigation'
import { CartIcon } from '../features/CartIcon'
import { RenderBadge } from '../ui/RenderBadge'

/**
 * Header component with navigation
 */
export const Header = () => {
    return (
        <header className="sticky top-0 z-50 bg-white">
            <div className="relative">
                <RenderBadge method="SSG" label="Header" position="top-left" />
                <Navigation />
                <div className="absolute top-4 right-20">
                    <Suspense fallback={<div className="w-8 h-8 bg-gray-200 rounded animate-pulse" />}>
                        <CartIcon />
                    </Suspense>
                </div>
            </div>
        </header>
    )
}