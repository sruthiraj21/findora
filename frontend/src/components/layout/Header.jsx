import {
    Menu,
    ScanSearch,
} from "lucide-react";

function Header({ onMenuClick }) {
    return (
        <header className="sticky top-0 z-30 flex h-24 items-center justify-between border-b border-gray-200 bg-white px-5 md:px-9">

            <div className="flex items-center gap-4">

                {/* Mobile Menu */}
                <button
                    onClick={onMenuClick}
                    className="rounded-lg p-2 text-gray-600 hover:bg-gray-100 lg:hidden"
                    aria-label="Open navigation menu"
                >
                    <Menu size={24} />
                </button>

                <div>
                    <h1 className="text-xl font-bold text-gray-900 md:text-2xl">
                        FINDORA Workspace
                    </h1>

                    <p className="mt-1 text-xs text-gray-500 md:text-sm">
                        Intelligent Campus Lost & Found Platform
                    </p>
                </div>

            </div>

            {/* Right Side */}
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-violet-100 text-violet-600">
                <ScanSearch size={25} />
            </div>

        </header>
    );
}

export default Header;