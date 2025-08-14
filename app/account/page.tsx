'use client'

import { RenderBadge } from '@/app/components/ui/RenderBadge'
import { UserProfile } from '@/app/components/features/UserProfile'
import { ErrorBoundary } from '@/app/components/ui/ErrorBoundary'

/**
 * Account page using CSR (Client-Side Rendering)
 * All user-specific data fetched on the client
 */
export default function AccountPage() {
    return (
        <div className="relative max-w-7xl mx-auto px-4 py-8">
            <RenderBadge method="CSR" label="Account Page" />

            <h1 className="text-3xl font-bold mb-8">My Account</h1>

            <ErrorBoundary>
                <UserProfile />
            </ErrorBoundary>

            <section className="mt-8 grid md:grid-cols-2 gap-6">
                <div className="border rounded-lg p-6">
                    <h2 className="text-xl font-semibold mb-4">Order History</h2>
                    <p className="text-gray-600">Your recent orders will appear here</p>
                </div>

                <div className="border rounded-lg p-6">
                    <h2 className="text-xl font-semibold mb-4">Saved Addresses</h2>
                    <p className="text-gray-600">Manage your shipping addresses</p>
                </div>
            </section>
        </div>
    )
}