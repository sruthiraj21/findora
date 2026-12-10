import PageHeader from "./PageHeader";
import { mockNotifications } from "../data/mockData";

function NotificationsPage() {
    return (
        <div>
            <PageHeader
                title="Notifications"
                description="Stay updated about reports, potential matches and recovery."
            />

            <div className="space-y-4">
                {mockNotifications.map((notification) => (
                    <div
                        key={notification.id}
                        className="rounded-xl border bg-white p-6"
                    >
                        <div className="flex justify-between gap-4">
                            <h3 className="font-semibold">
                                {notification.title}
                            </h3>

                            {!notification.read && (
                                <span className="h-3 w-3 rounded-full bg-violet-600" />
                            )}
                        </div>

                        <p className="mt-3 text-sm text-gray-600">
                            {notification.message}
                        </p>

                        <p className="mt-4 text-xs text-gray-400">
                            {notification.time}
                        </p>
                    </div>
                ))}

                {mockNotifications.length === 0 && (
                    <div className="rounded-xl bg-white p-10 text-center text-gray-500">
                        You have no notifications.
                    </div>
                )}
            </div>
        </div>
    );
}

export default NotificationsPage;