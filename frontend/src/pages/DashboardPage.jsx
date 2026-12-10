import { Link } from "react-router-dom";
import PageHeader from "./PageHeader";
import { mockItems, mockMatches } from "../data/mockData";

function DashboardPage() {
    const lostItems = mockItems.filter(
        (item) => item.status === "Lost"
    );

    const foundItems = mockItems.filter(
        (item) => item.status === "Found"
    );

    const stats = [
        {
            title: "Total Reports",
            value: mockItems.length,
            icon: "📋",
            color: "bg-violet-100"
        },
        {
            title: "Lost Items",
            value: lostItems.length,
            icon: "🔍",
            color: "bg-red-100"
        },
        {
            title: "Found Items",
            value: foundItems.length,
            icon: "🎒",
            color: "bg-green-100"
        },
        {
            title: "Potential Matches",
            value: mockMatches.length,
            icon: "🤝",
            color: "bg-blue-100"
        }
    ];

    return (
        <div>
            <PageHeader
                title="Dashboard"
                description="Welcome to your FINDORA workspace."
            />

            <div className="mb-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
                {stats.map((stat) => (
                    <div
                        key={stat.title}
                        className="rounded-2xl border bg-white p-6 shadow-sm"
                    >
                        <div className="flex justify-between">
                            <p className="text-gray-500">
                                {stat.title}
                            </p>

                            <span className={`rounded-xl p-3 ${stat.color}`}>
                                {stat.icon}
                            </span>
                        </div>

                        <h2 className="mt-5 text-3xl font-bold">
                            {stat.value}
                        </h2>
                    </div>
                ))}
            </div>

            <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
                <h2 className="text-xl font-bold">
                    Recent Reports
                </h2>

                <Link
                    to="/app/report"
                    className="rounded-lg bg-violet-600 px-5 py-3 text-white"
                >
                    + Report an Item
                </Link>
            </div>

            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                {mockItems.slice(0, 3).map((item) => (
                    <div
                        key={item.id}
                        className="rounded-xl border bg-white p-5"
                    >
                        <div className="flex justify-between">
                            <h3 className="font-semibold">
                                {item.name}
                            </h3>

                            <span className="text-sm text-violet-600">
                                {item.status}
                            </span>
                        </div>

                        <p className="mt-2 text-sm text-gray-500">
                            {item.category}
                        </p>

                        <p className="mt-4 text-sm text-gray-600">
                            {item.description}
                        </p>

                        <p className="mt-3 text-sm text-gray-500">
                            📍 {item.location}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default DashboardPage;