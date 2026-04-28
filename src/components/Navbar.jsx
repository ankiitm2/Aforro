export default function Navbar() {
    return (
        <div className="flex justify-between items-center px-6 py-4 border-b border-gray-100">
            <div className="flex items-center gap-3">
                <button className="lg:hidden p-2 -ml-2 text-gray-400 hover:text-gray-600">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                    </svg>
                </button>
                <h2 className="text-xl md:text-2xl font-bold text-gray-800">Dashboard</h2>
            </div>

            <div className="flex items-center gap-4">
                <div className="relative hidden md:block">
                    <input
                        className="pl-9 pr-4 py-2 rounded-xl border border-gray-200 text-sm w-48 lg:w-56 focus:outline-none focus:ring-2 focus:ring-blue-100 bg-gray-50"
                        placeholder="Search here..."
                    />
                    <svg className="absolute left-3 top-2.5 text-gray-400 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                </div>

                <button className="hidden sm:flex items-center gap-1.5 text-sm text-gray-600 border border-gray-200 rounded-xl px-3 py-2 hover:bg-gray-50">
                    <span>🌐</span>
                    <span className="hidden lg:inline">Eng (US)</span>
                    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.17l3.71-3.94a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd" /></svg>
                </button>

                <button className="relative p-2 rounded-xl border border-gray-200 hover:bg-gray-50 hidden sm:block">
                    <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                    </svg>
                    <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                </button>

                <div className="flex items-center gap-2">
                    <img src="https://i.pravatar.cc/40?img=12" className="w-8 h-8 md:w-9 md:h-9 rounded-full object-cover" alt="admin" />
                    <div className="text-right hidden xs:block">
                        <p className="text-xs md:text-sm font-semibold text-gray-800">Musfiq</p>
                        <p className="text-[10px] md:text-xs text-gray-400">Admin</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
