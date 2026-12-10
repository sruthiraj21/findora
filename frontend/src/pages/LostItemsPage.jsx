import { useState } from "react";
import PageHeader from "./PageHeader";
import { mockItems } from "../data/mockData";

function LostItemsPage() {
    const [search, setSearch] = useState("");

    const lostItems = mockItems.filter(
        (item) =>
            item.status === "Lost" &&
            `${item.name} ${item.category} ${item.location}`
                .toLowerCase()
                .includes(search.toLowerCase())
    );

    return (
        <div>
            <PageHeader
                title="Lost Items"
                description="Browse belongings reported missing on campus."
            />

            <input
                type="text"
                placeholder="Search lost items..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="mb-6 w-full rounded-xl border bg-white p-4 outline-none focus:border-violet-500"
            />

            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                {lostItems.map((item) => (
                    <div
                        key={item.id}
                        className="rounded-2xl border bg-white p-6 shadow-sm"
                    >
                        <span className="rounded-full bg-red-100 px-3 py-1 text-xs text-red-600">
                            LOST
                        </span>

                        <h2 className="mt-4 text-xl font-bold">
                            {item.name}
                        </h2>

                        <p className="mt-2 text-sm text-gray-500">
                            {item.category}
                        </p>

                        <p className="mt-4 text-gray-600">
                            {item.description}
                        </p>

                        <div className="mt-5 space-y-2 text-sm text-gray-500">
                            <p>📍 {item.location}</p>
                            <p>🎨 {item.color}</p>
                            <p>📅 {item.date}</p>
                        </div>
                    </div>
                ))}
            </div>

            {lostItems.length === 0 && (
                <p className="rounded-xl bg-white p-10 text-center text-gray-500">
                    No matching lost items found.
                </p>
            )}
        </div>
    );
}

export default LostItemsPage;