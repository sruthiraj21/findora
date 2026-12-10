function LoadingSpinner({
    size = "md",
    message = "Loading...",
}) {
    const sizes = {
        sm: "h-5 w-5 border-2",
        md: "h-8 w-8 border-4",
        lg: "h-12 w-12 border-4",
    };

    return (
        <div className="flex flex-col items-center justify-center gap-3">
            <div
                className={`animate-spin rounded-full border-violet-200 border-t-violet-600 ${sizes[size]}`}
                role="status"
                aria-label={message}
            />

            {message && (
                <p className="text-sm text-gray-500">
                    {message}
                </p>
            )}
        </div>
    );
}

export default LoadingSpinner;