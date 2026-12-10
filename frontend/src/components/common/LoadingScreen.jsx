function LoadingScreen() {
    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-white">

            <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-violet-100 text-3xl">
                🔎
            </div>

            <h1 className="text-2xl font-bold text-violet-700">
                FINDORA.
            </h1>

            <p className="mt-2 text-sm text-gray-500">
                Preparing your workspace...
            </p>

            <div className="mt-6 h-1.5 w-40 overflow-hidden rounded-full bg-gray-200">
                <div className="h-full w-1/2 animate-pulse rounded-full bg-violet-600" />
            </div>

        </div>
    );
}

export default LoadingScreen;