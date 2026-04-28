import { MdDashboard, MdLeaderboard, MdShoppingCart, MdInventory, MdBarChart, MdMessage, MdSettings, MdExitToApp } from "react-icons/md";

const navItems = [
    { icon: MdDashboard, label: "Dashboard", active: true },
    { icon: MdLeaderboard, label: "Leaderboard" },
    { icon: MdShoppingCart, label: "order" },
    { icon: MdInventory, label: "Products" },
    { icon: MdBarChart, label: "Sales Report" },
    { icon: MdMessage, label: "Messages" },
    { icon: MdSettings, label: "Settings" },
    { icon: MdExitToApp, label: "Sign Out" },
];

export default function Sidebar() {
    return (
        <div className="hidden lg:flex w-60 bg-white flex-col justify-between border-r border-gray-100 py-6 px-4" style={{minHeight: "100%"}}>
            <div>
                {/* Logo */}
                <div className="flex items-center gap-2 mb-8 px-2">
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{background: "linear-gradient(135deg, #6366f1, #8b5cf6)"}}>
                        <span className="text-white text-xs font-bold">D</span>
                    </div>
                    <span className="text-xl font-bold text-gray-800">Dabang</span>
                </div>

                {/* Nav Items */}
                <ul className="space-y-1">
                    {navItems.map((item, i) => {
                        const Icon = item.icon;
                        return (
                            <li key={i}>
                                <button
                                    className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                                        item.active
                                            ? "bg-blue-500 text-white shadow-sm"
                                            : "text-gray-500 hover:bg-gray-100 hover:text-gray-700"
                                    }`}
                                >
                                    <Icon size={18} />
                                    <span>{item.label}</span>
                                </button>
                            </li>
                        );
                    })}
                </ul>
            </div>

            {/* Pro Card */}
            <div className="rounded-2xl p-4 text-white" style={{background: "linear-gradient(135deg, #7c3aed, #4f46e5)"}}>
                <div className="w-8 h-8 bg-white bg-opacity-20 rounded-full flex items-center justify-center mb-3">
                    <span className="text-lg">💎</span>
                </div>
                <p className="font-semibold text-sm">Dabang Pro</p>
                <p className="text-xs text-purple-200 mt-1 mb-3">Get access to all features on Datumlba</p>
                <button className="w-full bg-white text-purple-700 text-sm font-semibold py-2 rounded-lg hover:bg-purple-50 transition">
                    Get Pro
                </button>
            </div>
        </div>
    );
}
