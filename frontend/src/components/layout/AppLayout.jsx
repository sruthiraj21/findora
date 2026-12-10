import { useState } from "react";
import { Outlet } from "react-router-dom";

import Sidebar from "./Sidebar";
import Header from "./Header";

function AppLayout() {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (
        <div className="flex min-h-screen bg-[#f7f6fb]">

            {/* Sidebar */}
            <Sidebar
                isOpen={sidebarOpen}
                onClose={() => setSidebarOpen(false)}
            />

            {/* Main Workspace */}
            <div className="flex min-w-0 flex-1 flex-col">

                {/* Header */}
                <Header
                    onMenuClick={() => setSidebarOpen(true)}
                />

                {/* Page Content */}
                <main className="flex-1 p-5 md:p-9">

                    <Outlet />

                </main>

            </div>

        </div>
    );
}

export default AppLayout;