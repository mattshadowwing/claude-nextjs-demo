'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const navItems = [
    { href: '/', label: 'Home (ISR)' },
    { href: '/marketing', label: 'Marketing (SSG)' },
    { href: '/category/beauty', label: 'Category (ISR)' },
    { href: '/product/1', label: 'Product (PPR)' },
    { href: '/account', label: 'Account (CSR)' },
    { href: '/cart', label: 'Cart (Hybrid)' },
    { href: '/search', label: 'Search (SSR)' },
]

/**
 * Main navigation component with active state
 */
export const Navigation = () => {
    const pathname = usePathname()

    return (
        <nav className="bg-white shadow-lg" role="navigation" aria-label="Main navigation">
            <div className="max-w-7xl mx-auto px-4">
                <div className="flex justify-between h-16">
                    <div className="flex items-center">
                        <Link href="/" className="font-bold text-xl text-indigo-600">
                            NextJS Demo
                        </Link>
                    </div>

                    <div className="flex items-center space-x-4">
                        {navItems.map(item => {
                            const isActive = pathname === item.href ||
                                (item.href !== '/' && pathname.startsWith(item.href))

                            return (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                                        isActive
                                            ? 'bg-indigo-100 text-indigo-700'
                                            : 'text-gray-700 hover:bg-gray-100'
                                    }`}
                                    aria-current={isActive ? 'page' : undefined}
                                >
                                    {item.label}
                                </Link>
                            )
                        })}
                    </div>
                </div>
            </div>
        </nav>
    )
}