function PageHeader({ title, description }) {
    return (
        <div className="mb-8">
            <p className="text-sm font-semibold tracking-wide text-violet-600">
                FINDORA WORKSPACE
            </p>

            <h1 className="mt-2 text-3xl font-bold text-gray-900">
                {title}
            </h1>

            <p className="mt-2 text-gray-500">
                {description}
            </p>
        </div>
    );
}

export default PageHeader;