import PageHeader from "./PageHeader";
import { mockMatches } from "../data/mockData";

function PotentialMatchesPage() {
    return (
        <div>
            <PageHeader
                title="Potential Matches"
                description="Explore possible connections between lost and found reports."
            />

            <div className="grid gap-6 md:grid-cols-2">
                {mockMatches.map((match) => (
                    <div
                        key={match.id}
                        className="rounded-2xl border bg-white p-6 shadow-sm"
                    >
                        <div className="flex justify-between">
                            <span className="font-semibold text-violet-600">
                                Potential Match
                            </span>

                            <span className="rounded-full bg-violet-100 px-3 py-1 text-sm text-violet-700">
                                {match.similarity} similarity
                            </span>
                        </div>

                        <div className="mt-6">
                            <p className="text-sm text-gray-500">
                                Lost Item
                            </p>

                            <h3 className="mt-1 text-lg font-bold">
                                {match.lostItem}
                            </h3>
                        </div>

                        <div className="my-5 text-center text-2xl text-violet-500">
                            ↕
                        </div>

                        <div>
                            <p className="text-sm text-gray-500">
                                Found Item
                            </p>

                            <h3 className="mt-1 text-lg font-bold">
                                {match.foundItem}
                            </h3>
                        </div>

                        <div className="mt-6 border-t pt-4 text-sm text-gray-500">
                            📍 {match.location}
                        </div>

                        <div className="mt-4">
                            <span className="rounded-full bg-orange-50 px-3 py-2 text-sm text-orange-600">
                                {match.status}
                            </span>
                        </div>
                    </div>
                ))}
            </div>

            {mockMatches.length === 0 && (
                <div className="rounded-2xl bg-white p-10 text-center text-gray-500">
                    No potential matches available yet.
                </div>
            )}
        </div>
    );
}

export default PotentialMatchesPage;