'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { RenderBadge } from '../ui/RenderBadge'
import { apiClient } from '@/app/lib/api-client'
import type { User } from '@/app/lib/types'

/**
 * User profile component - Client Component
 */
export const UserProfile = () => {
    const [user, setUser] = useState<User | null>(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const fetchUser = async () => {
            try {
                const data = await apiClient.getUser()
                setUser(data)
            } catch (error) {
                console.error('Failed to fetch user:', error)
            } finally {
                setLoading(false)
            }
        }

        fetchUser()
    }, [])

    if (loading) {
        return (
            <div className="relative p-4 border rounded-lg animate-pulse">
                <RenderBadge method="CSR" label="Loading" />
                <div className="flex items-center space-x-4">
                    <div className="w-16 h-16 bg-gray-200 rounded-full"></div>
                    <div className="flex-1">
                        <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                        <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                    </div>
                </div>
            </div>
        )
    }

    if (!user) {
        return (
            <div className="relative p-4 border rounded-lg">
                <RenderBadge method="CSR" label="Error" />
                <p>Failed to load user data</p>
            </div>
        )
    }

    return (
        <div className="relative p-4 border rounded-lg">
            <RenderBadge method="CSR" label="User Profile" />
            <div className="flex items-center space-x-4">
                <Image
                    src={user.image}
                    alt={`${user.firstName} ${user.lastName}`}
                    width={64}
                    height={64}
                    className="rounded-full"
                />
                <div>
                    <h2 className="text-xl font-semibold">{user.firstName} {user.lastName}</h2>
                    <p className="text-gray-600">@{user.username}</p>
                    <p className="text-sm text-gray-500">{user.email}</p>
                </div>
            </div>
        </div>
    )
}