interface LoadingStateProps {
    text?: string
    className?: string
}

/**
 * Accessible loading skeleton component
 */
export const LoadingState = ({
                                 text = 'Loading...',
                                 className = ''
                             }: LoadingStateProps) => {
    return (
        <div
            className={`animate-pulse ${className}`}
            role="status"
            aria-live="polite"
            aria-busy="true"
        >
            <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
            <div className="h-4 bg-gray-200 rounded w-1/2"></div>
            <span className="sr-only">{text}</span>
        </div>
    )
}

/**
 * Product card skeleton
 */
export const ProductSkeleton = () => {
    return (
        <div className="border rounded-lg p-4 animate-pulse">
            <div className="h-48 bg-gray-200 rounded mb-4"></div>
            <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
            <div className="h-4 bg-gray-200 rounded w-1/2"></div>
        </div>
    )
}