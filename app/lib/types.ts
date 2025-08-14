// Product Types - Updated to match DummyJSON API
export interface Product {
    id: number
    title: string
    description: string
    price: number
    discountPercentage: number
    rating: number
    stock: number
    brand: string
    category: string
    thumbnail: string
    images: string[]
}

// Category Types
export interface Category {
    slug: string
    name: string
    url: string
}

// User Types - Updated to match DummyJSON API
export interface User {
    id: number
    firstName: string
    lastName: string
    email: string
    username: string
    image: string
    age: number
}

// Cart Types - Updated to match DummyJSON API
export interface CartProduct {
    id: number
    title: string
    price: number
    quantity: number
    total: number
    discountPercentage: number
    discountedPrice: number
    thumbnail: string
}

export interface Cart {
    id: number
    products: CartProduct[]
    total: number
    discountedTotal: number
    userId: number
    totalProducts: number
    totalQuantity: number
}

// API Response Types for DummyJSON
export interface ProductsResponse {
    products: Product[]
    total: number
    skip: number
    limit: number
}

export interface UsersResponse {
    users: User[]
    total: number
    skip: number
    limit: number
}

export interface CartsResponse {
    carts: Cart[]
    total: number
    skip: number
    limit: number
}

// Page Props Types
export interface PageProps {
    params: Promise<{ [key: string]: string }>
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}

// Render Methods
export type RenderMethod = 'SSG' | 'ISR' | 'SSR' | 'CSR' | 'PPR' | 'Streaming'