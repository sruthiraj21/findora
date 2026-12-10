import { Link } from "react-router-dom";

function LandingPage() {
    return (
        <div className="min-h-screen bg-white">

            {/* Navbar */}
            <nav className="flex items-center justify-between border-b px-8 py-5">
                <h1 className="text-2xl font-bold text-violet-700">
                    FINDORA.
                </h1>

                <Link
                    to="/app/dashboard"
                    className="rounded-xl bg-violet-600 px-6 py-3 text-white hover:bg-violet-700"
                >
                    Open Workspace
                </Link>
            </nav>

            {/* Hero */}
            <section className="grid min-h-[600px] items-center gap-10 px-8 py-16 md:grid-cols-2 md:px-20">

                <div>
                    <span className="rounded-full bg-violet-100 px-4 py-2 text-sm text-violet-700">
                        Intelligent Campus Lost & Found
                    </span>

                    <h1 className="mt-8 text-5xl font-bold leading-tight text-gray-900">
                        Every lost item
                        <span className="text-violet-600">
                            {" "}has a way home.
                        </span>
                    </h1>

                    <p className="mt-6 max-w-lg text-lg leading-8 text-gray-600">
                        FINDORA helps students and campus communities
                        report lost belongings, discover found items
                        and reconnect people with their possessions.
                    </p>

                    <Link
                        to="/app/dashboard"
                        className="mt-8 inline-block rounded-xl bg-violet-600 px-8 py-4 font-semibold text-white hover:bg-violet-700"
                    >
                        Explore FINDORA →
                    </Link>
                </div>

                <div className="flex justify-center">
                    <div className="rounded-3xl bg-violet-50 p-16 text-center">
                        <div className="text-8xl">🔎</div>

                        <h2 className="mt-6 text-2xl font-bold text-gray-900">
                            FINDORA
                        </h2>

                        <p className="mt-2 text-gray-500">
                            Your campus recovery assistant
                        </p>
                    </div>
                </div>

            </section>

            {/* Features */}
            <section className="bg-gray-50 px-8 py-20 md:px-20">

                <h2 className="text-center text-3xl font-bold text-gray-900">
                    Everything you need to find it
                </h2>

                <div className="mt-12 grid gap-6 md:grid-cols-3">

                    {[
                        {
                            icon: "📋",
                            title: "Easy Reporting",
                            description: "Report lost and found belongings in one place."
                        },
                        {
                            icon: "🤖",
                            title: "AI Intelligence",
                            description: "Analyze item details and discover potential matches."
                        },
                        {
                            icon: "📍",
                            title: "Smart Recovery",
                            description: "Track reported items and their recovery progress."
                        }
                    ].map((feature) => (
                        <div
                            key={feature.title}
                            className="rounded-2xl border bg-white p-8"
                        >
                            <div className="text-4xl">
                                {feature.icon}
                            </div>

                            <h3 className="mt-5 text-xl font-bold">
                                {feature.title}
                            </h3>

                            <p className="mt-3 text-gray-500">
                                {feature.description}
                            </p>
                        </div>
                    ))}

                </div>
            </section>

            {/* Footer */}
            <footer className="border-t px-8 py-8 text-center text-sm text-gray-500">
                © 2026 FINDORA. Every lost item has a way home.
            </footer>

        </div>
    );
}

export default LandingPage;