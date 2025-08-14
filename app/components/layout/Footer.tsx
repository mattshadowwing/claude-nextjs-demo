import { RenderBadge } from '../ui/RenderBadge'

/**
 * Footer component
 */
export const Footer = () => {
    return (
        <footer className="bg-gray-800 text-white py-8 mt-auto relative">
            <RenderBadge method="SSG" label="Footer" />
            <div className="max-w-7xl mx-auto px-4">
                <div className="grid grid-cols-3 gap-8">
                    <div>
                        <h3 className="font-semibold mb-2">About</h3>
                        <p className="text-sm text-gray-400">
                            Demo showcasing Next.js 15 rendering methods
                        </p>
                    </div>
                    <div>
                        <h3 className="font-semibold mb-2">Rendering Methods</h3>
                        <ul className="text-sm text-gray-400 space-y-1">
                            <li>SSG - Static Site Generation</li>
                            <li>ISR - Incremental Static Regeneration</li>
                            <li>SSR - Server-Side Rendering</li>
                            <li>CSR - Client-Side Rendering</li>
                            <li>PPR - Partial Pre-rendering</li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="font-semibold mb-2">Performance</h3>
                        <p className="text-sm text-gray-400">
                            Watch the render badges to see which method is used
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    )
}