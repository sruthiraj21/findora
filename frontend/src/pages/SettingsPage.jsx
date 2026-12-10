import { useState } from "react";
import PageHeader from "./PageHeader";

function SettingsPage() {
    const [notifications, setNotifications] = useState(true);
    const [emailUpdates, setEmailUpdates] = useState(false);

    return (
        <div>
            <PageHeader
                title="Settings"
                description="Manage your FINDORA application preferences."
            />

            <div className="max-w-2xl space-y-6">

                <section className="rounded-2xl border bg-white p-6">
                    <h2 className="text-xl font-bold">
                        Notification Preferences
                    </h2>

                    <div className="mt-6 flex items-center justify-between gap-4">
                        <div>
                            <h3 className="font-medium">
                                Application Notifications
                            </h3>

                            <p className="text-sm text-gray-500">
                                Receive updates inside FINDORA.
                            </p>
                        </div>

                        <input
                            type="checkbox"
                            checked={notifications}
                            onChange={(e) =>
                                setNotifications(e.target.checked)
                            }
                            className="h-5 w-5 accent-violet-600"
                        />
                    </div>

                    <div className="mt-6 flex items-center justify-between gap-4">
                        <div>
                            <h3 className="font-medium">
                                Email Updates
                            </h3>

                            <p className="text-sm text-gray-500">
                                Receive updates through email.
                            </p>
                        </div>

                        <input
                            type="checkbox"
                            checked={emailUpdates}
                            onChange={(e) =>
                                setEmailUpdates(e.target.checked)
                            }
                            className="h-5 w-5 accent-violet-600"
                        />
                    </div>
                </section>

                <section className="rounded-2xl border bg-white p-6">
                    <h2 className="text-xl font-bold">
                        About FINDORA
                    </h2>

                    <p className="mt-4 text-gray-600">
                        FINDORA is an intelligent campus Lost & Found
                        platform designed to help reconnect people
                        with their missing belongings.
                    </p>

                    <p className="mt-4 text-sm text-gray-400">
                        Version 1.0.0
                    </p>
                </section>

            </div>
        </div>
    );
}

export default SettingsPage;