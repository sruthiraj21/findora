import PageHeader from "./PageHeader";
import { mockItems } from "../data/mockData";

function CampusMapPage() {
    return (
        <div>
            <PageHeader
                title="Campus Map"
                description="Explore locations associated with reported items."
            />

            <div className="mb-6 rounded-2xl border bg-white p-8">
                <div className="flex min-h-64 flex-col items-center justify-center rounded-xl bg-violet-50 text-center">
                    <span className="text-6xl">📍</span>

                    <h2 className="mt-4 text-xl font-bold">
                        Campus Location Explorer
                    </h2>

                    <p className="mt-2 max-w-md text-sm text-gray-500">
                        Interactive map integration using Leaflet and
                        OpenStreetMap will be connected in the next stage.
                    </p>
                </div>
            </div>

            <h2 className="mb-5 text-xl font-bold">
                Reported Item Locations
            </h2>

            <div className="grid gap-4 md:grid-cols-2">
                {mockItems.map((item) => (
                    <div
                        key={item.id}
                        className="rounded-xl border bg-white p-5"
                    >
                        <h3 className="font-semibold">
                            {item.name}
                        </h3>

                        <p className="mt-2 text-sm text-gray-500">
                            📍 {item.location}
                        </p>

                        <span className="mt-3 inline-block rounded-full bg-violet-50 px-3 py-1 text-xs text-violet-700">
                            {item.status}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default CampusMapPage;