import PageHeader from "./PageHeader";

function RecoveryTrackingPage() {
    const stages = [
        "Report Submitted",
        "Potential Match",
        "Ownership Verification",
        "Recovery Approved",
        "Item Recovered"
    ];

    return (
        <div>
            <PageHeader
                title="Recovery Tracking"
                description="Monitor the progress of item recovery."
            />

            <div className="rounded-2xl border bg-white p-8">
                <div className="mb-8">
                    <h2 className="text-xl font-bold">
                        Recovery Process
                    </h2>

                    <p className="mt-2 text-sm text-gray-500">
                        Follow the stages involved in recovering a reported item.
                    </p>
                </div>

                <div className="space-y-6">
                    {stages.map((stage, index) => (
                        <div
                            key={stage}
                            className="flex items-center gap-5"
                        >
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-violet-100 font-bold text-violet-700">
                                {index + 1}
                            </div>

                            <div>
                                <h3 className="font-semibold">
                                    {stage}
                                </h3>

                                <p className="text-sm text-gray-500">
                                    {index === 0
                                        ? "The item report is received."
                                        : "This stage is completed when the previous stage is successfully reviewed."}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-10 rounded-xl bg-blue-50 p-5">
                    <p className="font-semibold text-blue-700">
                        No active recovery records
                    </p>

                    <p className="mt-2 text-sm text-blue-600">
                        Recovery records will appear here when reports
                        and verified matches are connected to the backend.
                    </p>
                </div>
            </div>
        </div>
    );
}

export default RecoveryTrackingPage;