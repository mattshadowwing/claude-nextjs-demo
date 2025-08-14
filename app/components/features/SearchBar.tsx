'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

/**
 * Search bar component
 */
export const SearchBar = () => {
    const [query, setQuery] = useState('')
    const router = useRouter()

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault()
        if (query.trim()) {
            router.push(`/search?q=${encodeURIComponent(query)}`)
        }
    }

    return (
        <form onSubmit={handleSearch} className="relative">
            <label htmlFor="search" className="sr-only">Search products</label>
            <input
                id="search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search products..."
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                aria-label="Search products"
            />
            <button
                type="submit"
                className="absolute right-2 top-2 px-3 py-1 bg-indigo-600 text-white rounded hover:bg-indigo-700"
                aria-label="Submit search"
            >
                Search
            </button>
        </form>
    )
}