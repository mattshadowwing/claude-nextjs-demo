import { RenderBadge } from '@/app/components/ui/RenderBadge'

/**
 * Marketing page using SSG (Static Site Generation)
 * Perfect for content that rarely changes
 */
export default function MarketingPage() {
    return (
        <div className="relative">
            <RenderBadge method="SSG" label="Marketing Page" />

            <section className="py-20 bg-gradient-to-r from-purple-600 to-indigo-600 text-white">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <h1 className="text-5xl font-bold mb-4">
                        Static Marketing Page
                    </h1>
                    <p className="text-xl mb-8">
                        This page is generated at build time using SSG
                    </p>
                    <p className="text-purple-200">
                        Perfect for marketing content that rarely changes
                    </p>
                </div>
            </section>

            <section className="py-16">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid md:grid-cols-3 gap-8">
                        <div className="text-center">
                            <div className="w-20 h-20 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <span className="text-3xl">⚡</span>
                            </div>
                            <h3 className="text-xl font-semibold mb-2">Lightning Fast</h3>
                            <p className="text-gray-600">
                                Static pages load instantly from CDN
                            </p>
                        </div>
                        <div className="text-center">
                            <div className="w-20 h-20 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <span className="text-3xl">🔍</span>
                            </div>
                            <h3 className="text-xl font-semibold mb-2">SEO Optimized</h3>
                            <p className="text-gray-600">
                                Pre-rendered HTML for perfect SEO
                            </p>
                        </div>
                        <div className="text-center">
                            <div className="w-20 h-20 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <span className="text-3xl">💰</span>
                            </div>
                            <h3 className="text-xl font-semibold mb-2">Cost Effective</h3>
                            <p className="text-gray-600">
                                Serve from CDN with minimal server costs
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}