import {
    HiViewGrid, HiChartBar, HiShoppingCart, HiShoppingBag,
    HiPresentationChartLine, HiChatAlt2, HiCog, HiLogout, HiX
} from "react-icons/hi";

const menu = [
    { icon: HiViewGrid, label: "Dashboard", active: true },
    { icon: HiChartBar, label: "Leaderboard" },
    { icon: HiShoppingCart, label: "Order" },
    { icon: HiShoppingBag, label: "Products" },
    { icon: HiPresentationChartLine, label: "Sales Report" },
    { icon: HiChatAlt2, label: "Messages" },
    { icon: HiCog, label: "Settings" },
    { icon: HiLogout, label: "Sign Out" },
];

export default function Sidebar({ isOpen, setIsOpen }) {
    return (
        <aside className={`${isOpen ? 'flex fixed inset-0 z-50' : 'hidden'} lg:static lg:flex w-64 bg-white flex-col border-r border-gray-50 py-7 px-5 h-full`}>
            <div className="flex-1">
                <div className="flex items-center justify-between mb-10 px-2">
                    <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-100" style={{ background: "linear-gradient(135deg, #6366f1, #8b5cf6)" }}>
                            <span className="text-white text-sm font-black">D</span>
                        </div>
                        <span className="text-2xl font-bold text-gray-800 tracking-tight">Dabang</span>
                    </div>
                    {isOpen && (
                        <button onClick={() => setIsOpen(false)} className="lg:hidden p-2 text-gray-400 hover:bg-gray-50 rounded-xl transition-all">
                            <HiX size={20} />
                        </button>
                    )}
                </div>

                <nav className="space-y-2">
                    {menu.map((item, i) => (
                        <button
                            key={i}
                            className={`w-full flex items-center gap-4 px-4 py-3 rounded-2xl text-sm font-semibold transition-all group ${item.active ? "bg-[#5d5fef] text-white shadow-xl shadow-indigo-100" : "text-[#737791] hover:bg-indigo-50/50 hover:text-[#5d5fef]"
                                }`}
                        >
                            <item.icon className="w-5 h-5 group-hover:scale-110 transition-transform" />
                            <span>{item.label}</span>
                        </button>
                    ))}
                </nav>

                <div className="mt-14 relative overflow-hidden rounded-3xl p-5 text-white shadow-2xl shadow-indigo-100" style={{ background: "linear-gradient(180deg, #7c3aed 0%, #5d5fef 100%)" }}>
                    <div className="absolute -top-6 -right-6 w-16 h-16 bg-white/10 rounded-full blur-xl" />
                    <div className="w-10 h-10 bg-white/20 rounded-2xl flex items-center justify-center mb-4 backdrop-blur-md text-xl m-auto">💎</div>
                    <h4 className="font-bold text-base text-center">Dabang Pro</h4>
                    <p className="text-[11px] text-indigo-100 mt-1 mb-4 leading-relaxed text-center">Upgrade to unlock all premium dashboard features</p>
                    <button className="w-full bg-white text-[#5d5fef] text-xs font-bold py-2.5 rounded-xl hover:opacity-90 shadow-md active:scale-95 transition-all">
                        Get Pro
                    </button>
                </div>
            </div>
        </aside>
    );
}
