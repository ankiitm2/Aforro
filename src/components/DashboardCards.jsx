const cards = [
    {
        title: "Today's Sales",
        subtitle: "Sales Summary",
        value: "$1k",
        label: "Total Sales",
        change: "+8% from yesterday",
        positive: true,
        color: "#fee2e2",
        iconBg: "#ef4444",
        icon: "💰",
    },
    {
        title: null,
        value: "300",
        label: "Total Order",
        change: "+5% from yesterday",
        positive: true,
        color: "#fef9c3",
        iconBg: "#f97316",
        icon: "📦",
    },
    {
        title: null,
        value: "5",
        label: "Product Sold",
        change: "+1.2% from yesterday",
        positive: true,
        color: "#dcfce7",
        iconBg: "#22c55e",
        icon: "✅",
    },
    {
        title: null,
        value: "8",
        label: "New Customers",
        change: "0.5% from yesterday",
        positive: false,
        color: "#ede9fe",
        iconBg: "#8b5cf6",
        icon: "👤",
    },
];

export default function DashboardCards() {
    return (
        <div>
            <div className="flex items-center justify-between mb-3">
                <div>
                    <h3 className="font-semibold text-gray-800">Today's Sales</h3>
                    <p className="text-xs text-gray-400">Sales Summary</p>
                </div>
                <button className="flex items-center gap-1.5 text-sm text-gray-600 border border-gray-200 rounded-lg px-3 py-1.5 hover:bg-gray-50">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                    </svg>
                    Export
                </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {cards.map((card, i) => (
                    <div key={i} className="p-4 rounded-2xl" style={{background: card.color}}>
                        <div className="flex items-start justify-between mb-3">
                            <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl" style={{background: card.iconBg}}>
                                {card.icon}
                            </div>
                        </div>
                        <p className="text-2xl font-bold text-gray-800">{card.value}</p>
                        <p className="text-sm text-gray-500 mt-0.5">{card.label}</p>
                        <p className={`text-xs mt-1 font-medium ${card.positive ? "text-green-600" : "text-red-500"}`}>
                            {card.positive ? "▲" : "▼"} {card.change}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
}
