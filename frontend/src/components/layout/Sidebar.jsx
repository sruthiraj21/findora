import { NavLink } from "react-router-dom";

import {
    LayoutDashboard,
    Search,
    Package,
    CirclePlus,
    Target,
    BrainCircuit,
    MapPin,
    ClipboardList,
    Bell,
    Settings,
    X,
    ScanSearch,
} from "lucide-react";

const navigation = [
    {
        heading: "OVERVIEW",
        items: [
            {
                name: "Dashboard",
                path: "/app/dashboard",
                icon: LayoutDashboard,
            },
        ],
    },

    {
        heading: "DISCOVERY",
        items: [
            {
                name: "Lost Items",
                path: "/app/lost-items",
                icon: Search,
            },
            {
                name: "Found Items",
                path: "/app/found-items",
                icon: Package,
            },
            {
                name: "Report an Item",
                path: "/app/report",
                icon: CirclePlus,
            },
        ],
    },

    {
        heading: "AI INTELLIGENCE",
        items: [
            {
                name: "Potential Matches",
                path: "/app/matches",
                icon: Target,
            },
            {
                name: "Investigation Centre",
                path: "/app/investigation",
                icon: BrainCircuit,
            },
        ],
    },

    {
        heading: "LOCATION & RECOVERY",
        items: [
            {
                name: "Campus Map",
                path: "/app/map",
                icon: MapPin,
            },
            {
                name: "Recovery Tracking",
                path: "/app/recovery",
                icon: ClipboardList,
            },
        ],
    },

    {
        heading: "GENERAL",
        items: [
            {
                name: "Notifications",
                path: "/app/notifications",
                icon: Bell,
            },
            {
                name: "Settings",
                path: "/app/settings",
                icon: Settings,
            },
        ],
    },
];

function Sidebar({ isOpen, onClose }) {
    return (
        <>
            {/* Mobile Background */}
            {isOpen && (
                <div
                    className="fixed inset-0 z-40 bg-black/40 lg:hidden"
                    onClick={onClose}
                />
            )}

            <aside
                className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col bg-[#171329] text-white transition-transform duration-300 lg:static lg:translate-x-0 ${isOpen ? "translate-x-0" : "-translate-x-full"
                    }`}
            >

                {/* Logo */}
                <div className="flex h-24 items-center justify-between border-b border-white/10 px-7">

                    <div className="flex items-center gap-3">
                        <ScanSearch
                            size={30}
                            className="text-violet-400"
                        />

                        <h1 className="text-2xl font-bold tracking-wide">
                            FINDORA.
                        </h1>
                    </div>

                    <button
                        onClick={onClose}
                        className="rounded-lg p-2 hover:bg-white/10 lg:hidden"
                        aria-label="Close navigation menu"
                    >
                        <X size={22} />
                    </button>

                </div>

                {/* Navigation */}
                <nav className="flex-1 space-y-7 overflow-y-auto px-5 py-7">

                    {navigation.map((group) => (
                        <div key={group.heading}>

                            <h2 className="mb-4 px-3 text-xs font-bold tracking-widest text-gray-500">
                                {group.heading}
                            </h2>

                            <div className="space-y-2">

                                {group.items.map((item) => {
                                    const Icon = item.icon;

                                    return (
                                        <NavLink
                                            key={item.path}
                                            to={item.path}
                                            onClick={onClose}
                                            className={({ isActive }) =>
                                                `flex items-center gap-4 rounded-xl px-4 py-3.5 text-sm font-medium transition ${isActive
                                                    ? "bg-violet-600 text-white shadow-lg shadow-violet-900/30"
                                                    : "text-gray-300 hover:bg-white/10 hover:text-white"
                                                }`
                                            }
                                        >
                                            <Icon size={20} />

                                            <span>
                                                {item.name}
                                            </span>

                                        </NavLink>
                                    );
                                })}

                            </div>

                        </div>
                    ))}

                </nav>

                {/* Sidebar Footer */}
                <div className="border-t border-white/10 px-7 py-5">
                    <p className="text-xs text-gray-500">
                        FINDORA © 2026
                    </p>

                    <p className="mt-1 text-xs text-gray-600">
                        Every lost item has a way home.
                    </p>
                </div>

            </aside>
        </>
    );
}

export default Sidebar;