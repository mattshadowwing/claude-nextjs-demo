/** @type {import('next').NextConfig} */
const nextConfig = {
    experimental: {
        ppr: true
    },
    logging: {
        fetches: {
            fullUrl: true,
        },
    },
    images: {
        remotePatterns: [
            {
                protocol: 'https',
                hostname: 'cdn.dummyjson.com',
            },
            {
                protocol: 'https',
                hostname: 'dummyjson.com',
            },
        ],
    },
}

export default nextConfig