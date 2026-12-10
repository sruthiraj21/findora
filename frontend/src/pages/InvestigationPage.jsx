import PageHeader from "./PageHeader";
import { mockMatches } from "../data/mockData";

function InvestigationPage() {
    return (
        <div>
            <PageHeader
                title="Investigation Centre"
                description="Review potential connections and investigation activity."
            />

            <div className="mb-6 grid gap-5 md:grid-cols-3">
                <div className="rounded-xl border bg-white p-6">
                    <p className="text-gray-500">Potential Connections</p>
                    <h2 className="mt-3 text-3xl font-bold">
                        {mockMatches.length}
                    </h2>
                </div>

                <div className="rounded-xl border bg-white p-6">
                    <p className="text-gray-500">Under Review</p>
                    <h2 className="mt-3 text-3xl font-bold">0</h2>
                </div>

                <div className="rounded-xl border bg-white p-6">
                    <p className="text-gray-500">Completed Investigations</p>
                    <h2 className="mt-3 text-3xl font-bold">0</h2>
                </div>
            </div>

            <h2 className="mb-5 text-xl font-bold">
                Investigation Records
            </h2>

            <div className="space-y-4">
                {mockMatches.map((match) => (
                    <div
                        key={match.id}
                        className="rounded-xl border bg-white p-6"
                    >
                        <div className="flex flex-wrap justify-between gap-4">
                            <div>
                                <h3 className="font-bold">
                                    {match.lostItem} ↔ {match.foundItem}
                                </h3>

                                <p className="mt-2 text-sm text-gray-500">
                                    Location: {match.location}
                                </p>
                            </div>

                            <span className="h-fit rounded-full bg-orange-100 px-3 py-2 text-sm text-orange-700">
                                {match.status}
                            </span>
                        </div>

                        <div className="mt-5 rounded-lg bg-violet-50 p-4">
                            <p className="text-sm font-medium text-violet-700">
                                Matching evidence
                            </p>

                            <p className="mt-2 text-sm text-gray-600">
                                This sample record represents a potential
                                connection. Actual evidence and investigation
                                history will be provided by the backend.
                            </p>
                        </div>
                    </div>
                ))}

                {mockMatches.length === 0 && (
                    <div className="rounded-xl border bg-white p-10 text-center text-gray-500">
                        No investigation records available.
                    </div>
                )}
            </div>
        </div>
    );
}

export default InvestigationPage;