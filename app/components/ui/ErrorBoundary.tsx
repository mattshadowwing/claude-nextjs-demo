'use client'

import { Component, ReactNode } from 'react'

interface ErrorBoundaryProps {
    children: ReactNode
    fallback?: ReactNode
}

interface ErrorBoundaryState {
    hasError: boolean
    error?: Error
}

/**
 * Error Boundary Component
 * Note: Error boundaries must be class components in React.
 * There's no hooks equivalent yet, so we use a class with arrow functions.
 */
class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
    constructor(props: ErrorBoundaryProps) {
        super(props)
        this.state = { hasError: false }
    }

    static getDerivedStateFromError = (error: Error): ErrorBoundaryState => {
        return { hasError: true, error }
    }

    componentDidCatch = (error: Error, errorInfo: React.ErrorInfo): void => {
        console.error('Error caught by boundary:', error, errorInfo)
    }

    render = (): ReactNode => {
        if (this.state.hasError) {
            return this.props.fallback || (
                <div className="p-4 border border-red-300 rounded bg-red-50">
                    <h2 className="text-red-800 font-semibold">Something went wrong</h2>
                    <p className="text-red-600 mt-2">{this.state.error?.message}</p>
                    <button
                        onClick={() => this.setState({ hasError: false })}
                        className="mt-4 px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
                    >
                        Try again
                    </button>
                </div>
            )
        }

        return this.props.children
    }
}

export { ErrorBoundary }