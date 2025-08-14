/**
 * External API client using DummyJSON public API
 * No internal routes needed - works in production
 */
import {Cart, Category, Product, ProductsResponse, User} from "@/app/lib/types";

const EXTERNAL_API_BASE = 'https://dummyjson.com'

// Simulated delays for demo purposes
const DELAYS = {
    products: 300,
    categories: 200,
    user: 400,
    cart: 250,
    search: 500,
} as const

// Utility to add delay for demo
const delay = (ms: number): Promise<void> =>
    new Promise(resolve => setTimeout(resolve, ms))

export class ExternalApiClient {
    private baseUrl: string

    constructor() {
        this.baseUrl = EXTERNAL_API_BASE
    }

    /**
     * Fetch with simulated delay for demo purposes
     */
    private async fetchWithDelay<T>(
        endpoint: string,
        delayMs: number = 0
    ): Promise<T> {
        // Add simulated delay for demo
        if (delayMs > 0) {
            await delay(delayMs)
        }

        const response = await fetch(`${this.baseUrl}${endpoint}`, {
            next: { revalidate: 60 }, // Cache for 60 seconds
        })

        if (!response.ok) {
            throw new Error(`API Error: ${response.status}`)
        }

        return response.json()
    }

    /**
     * Get all products
     */
    async getProducts(limit: number = 30): Promise<ProductsResponse> {
        return this.fetchWithDelay<ProductsResponse>(
            `/products?limit=${limit}`,
            DELAYS.products
        )
    }

    /**
     * Get single product
     */
    async getProduct(id: string): Promise<Product> {
        return this.fetchWithDelay<Product>(
            `/products/${id}`,
            DELAYS.products
        )
    }

    /**
     * Search products
     */
    async searchProducts(query: string): Promise<ProductsResponse> {
        return this.fetchWithDelay<ProductsResponse>(
            `/products/search?q=${encodeURIComponent(query)}`,
            DELAYS.search
        )
    }

    /**
     * Get product categories
     */
    async getCategories(): Promise<Category[]> {
        const response = await this.fetchWithDelay<Category[]>(
            '/products/categories',
            DELAYS.categories
        )

        console.log(response)

        // Transform array of strings to Category objects
        return response.map(cat => ({
            slug: cat.slug,
            name: cat.name,
            url: `/category/${cat.slug}`
        }))
    }

    /**
     * Get products by category
     */
    async getProductsByCategory(category: string): Promise<ProductsResponse> {
        return this.fetchWithDelay<ProductsResponse>(
            `/products/category/${category}`,
            DELAYS.products
        )
    }

    /**
     * Get user data (using user ID 1 for demo)
     */
    async getUser(): Promise<User> {
        return this.fetchWithDelay<User>(
            '/users/1',
            DELAYS.user
        )
    }

    /**
     * Get cart data (using cart ID 1 for demo)
     */
    async getCart(): Promise<Cart> {
        return this.fetchWithDelay<Cart>(
            '/carts/1',
            DELAYS.cart
        )
    }
}

// Export singleton instance
export const apiClient = new ExternalApiClient()