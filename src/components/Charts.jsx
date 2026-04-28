import {
    BarChart, Bar, CartesianGrid, AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer
} from "recharts";
import SalesMap from "./SalesMap";

// ── Data ──────────────────────────────────────────────────────────────────────

const revenueData = [
    { name: "Monthly",   online: 160, offline: 110 },
    { name: "Tuesday",   online: 230, offline:  70 },
    { name: "Wednesday", online: 180, offline: 140 },
    { name: "Thursday",  online: 290, offline:  90 },
    { name: "Friday",    online: 140, offline: 180 },
    { name: "Saturday",  online: 260, offline: 120 },
    { name: "Sunday",    online: 200, offline:  85 },
];

const satisfactionData = [
    { name: "Feb", last: 38, this: 55 },
    { name: "Mar", last: 42, this: 68 },
    { name: "Apr", last: 36, this: 60 },
    { name: "May", last: 52, this: 72 },
    { name: "Jun", last: 44, this: 66 },
];

const targetData = [
    { name: "Jan", reality: 68, target: 82 },
    { name: "Feb", reality: 58, target: 74 },
    { name: "Mar", reality: 88, target: 78 },
    { name: "Apr", reality: 72, target: 88 },
    { name: "May", reality: 62, target: 68 },
    { name: "Jun", reality: 78, target: 83 },
    { name: "Jul", reality: 92, target: 86 },
];

const topProducts = [
    { rank: "01", name: "Home Decor Range",           popularity: 45, color: "#3b82f6" },
    { rank: "02", name: "Disney Princess Pink Bag III", popularity: 29, color: "#22c55e" },
    { rank: "03", name: "Bathroom Essentials",         popularity: 18, color: "#a855f7" },
    { rank: "04", name: "Apple Smartwatches",          popularity: 25, color: "#f97316" },
];

const volumeData = [
    { name: "Jan", volume: 420, services: 180 },
    { name: "Feb", volume: 580, services: 320 },
    { name: "Mar", volume: 260, services: 160 },
    { name: "Apr", volume: 720, services: 390 },
    { name: "May", volume: 430, services: 240 },
];

// ── Custom Tooltip ─────────────────────────────────────────────────────────────

const SimpleTooltip = ({ active, payload, label }) => {
    if (!active || !payload?.length) return null;
    return (
        <div className="bg-white border border-gray-100 rounded-lg shadow-lg px-3 py-2 text-xs">
            <p className="font-semibold text-gray-600 mb-1">{label}</p>
            {payload.map((p, i) => (
                <p key={i} style={{ color: p.color }}>{p.name}: <strong>{p.value}</strong></p>
            ))}
        </div>
    );
};

// ── Component ─────────────────────────────────────────────────────────────────

export default function Charts() {
    return (
        <div className="space-y-4">

            {/* ── Row 2: Total Revenue | Customer Satisfaction | Target vs Reality ── */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">

                {/* Total Revenue */}
                <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
                    <h3 className="font-semibold text-gray-800 mb-4">Total Revenue</h3>
                    <ResponsiveContainer width="100%" height={180}>
                        <BarChart data={revenueData} barSize={9} barGap={2} margin={{ top: 0, right: 5, left: -20, bottom: 0 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                            <XAxis
                                dataKey="name"
                                tick={{ fontSize: 9, fill: "#94a3b8" }}
                                axisLine={false}
                                tickLine={false}
                            />
                            <YAxis
                                domain={[0, 300]}
                                ticks={[0, 75, 150, 225, 300]}
                                tick={{ fontSize: 9, fill: "#94a3b8" }}
                                axisLine={false}
                                tickLine={false}
                                width={30}
                            />
                            <Tooltip content={<SimpleTooltip />} />
                            <Bar dataKey="online"  name="Online Sales"  fill="#3b82f6" radius={[3,3,0,0]} />
                            <Bar dataKey="offline" name="Offline Sales" fill="#22c55e" radius={[3,3,0,0]} />
                        </BarChart>
                    </ResponsiveContainer>
                    <div className="flex gap-5 text-xs text-gray-500 mt-2">
                        <span className="flex items-center gap-1.5">
                            <span className="w-2 h-2 rounded-full bg-blue-500 inline-block"></span>
                            Online Sales
                        </span>
                        <span className="flex items-center gap-1.5">
                            <span className="w-2 h-2 rounded-full bg-green-500 inline-block"></span>
                            Offline Sales
                        </span>
                    </div>
                </div>

                {/* Customer Satisfaction */}
                <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
                    <h3 className="font-semibold text-gray-800 mb-4">Customer Satisfaction</h3>
                    <ResponsiveContainer width="100%" height={155}>
                        <AreaChart data={satisfactionData} margin={{ top: 5, right: 5, left: -30, bottom: 0 }}>
                            <defs>
                                <linearGradient id="gradLast" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%"  stopColor="#6366f1" stopOpacity={0.25} />
                                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0.02} />
                                </linearGradient>
                                <linearGradient id="gradThis" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%"  stopColor="#22c55e" stopOpacity={0.35} />
                                    <stop offset="95%" stopColor="#22c55e" stopOpacity={0.02} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                            <XAxis
                                dataKey="name"
                                tick={{ fontSize: 10, fill: "#94a3b8" }}
                                axisLine={false}
                                tickLine={false}
                            />
                            <YAxis hide />
                            <Tooltip content={<SimpleTooltip />} />
                            <Area type="monotone" dataKey="last" name="Last Month" stroke="#6366f1" fill="url(#gradLast)" strokeWidth={2} dot={false} />
                            <Area type="monotone" dataKey="this" name="This Month" stroke="#22c55e" fill="url(#gradThis)" strokeWidth={2} dot={false} />
                        </AreaChart>
                    </ResponsiveContainer>
                    <div className="flex justify-between mt-3 pt-3 border-t border-gray-100">
                        <div>
                            <div className="flex items-center gap-1.5 text-xs text-gray-400 mb-0.5">
                                <span className="w-2 h-2 rounded-full bg-indigo-400 inline-block"></span>
                                Last Month
                            </div>
                            <p className="font-bold text-gray-800">$3,004</p>
                        </div>
                        <div>
                            <div className="flex items-center gap-1.5 text-xs text-gray-400 mb-0.5">
                                <span className="w-2 h-2 rounded-full bg-green-400 inline-block"></span>
                                This Month
                            </div>
                            <p className="font-bold text-gray-800">$4,504</p>
                        </div>
                    </div>
                </div>

                {/* Target vs Reality */}
                <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
                    <h3 className="font-semibold text-gray-800 mb-4">Target vs Reality</h3>
                    <ResponsiveContainer width="100%" height={155}>
                        <BarChart data={targetData} barSize={8} barGap={2} margin={{ top: 0, right: 5, left: -30, bottom: 0 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                            <XAxis
                                dataKey="name"
                                tick={{ fontSize: 9, fill: "#94a3b8" }}
                                axisLine={false}
                                tickLine={false}
                            />
                            <YAxis hide />
                            <Tooltip content={<SimpleTooltip />} />
                            <Bar dataKey="reality" name="Reality Sales" fill="#f59e0b" radius={[3,3,0,0]} />
                            <Bar dataKey="target"  name="Target Sales"  fill="#6366f1" radius={[3,3,0,0]} />
                        </BarChart>
                    </ResponsiveContainer>
                    <div className="flex justify-between mt-3 pt-3 border-t border-gray-100">
                        <div>
                            <div className="flex items-center gap-1.5 text-xs text-gray-400 mb-0.5">
                                <span className="w-2 h-2 rounded-full bg-indigo-400 inline-block"></span>
                                Reality Sales
                            </div>
                            <p className="font-bold text-gray-800">8,823</p>
                        </div>
                        <div>
                            <div className="flex items-center gap-1.5 text-xs text-gray-400 mb-0.5">
                                <span className="w-2 h-2 rounded-full bg-amber-400 inline-block"></span>
                                Target Sales
                            </div>
                            <p className="font-bold text-gray-800 text-red-500">12,122</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* ── Row 3: Top Products | Sales Map | Volume vs Service Level ── */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">

                {/* Top Products */}
                <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
                    <h3 className="font-semibold text-gray-800 mb-4">Top Products</h3>
                    {/* Column headers */}
                    <div className="grid text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2 px-1"
                         style={{ gridTemplateColumns: "1.5rem 1fr 6rem 2.5rem" }}>
                        <span>#</span>
                        <span>Name</span>
                        <span>Popularity</span>
                        <span className="text-right">Sales</span>
                    </div>
                    <div className="space-y-3">
                        {topProducts.map((p) => (
                            <div key={p.rank} className="grid items-center gap-2 px-1"
                                 style={{ gridTemplateColumns: "1.5rem 1fr 6rem 2.5rem" }}>
                                <span className="text-xs text-gray-400">{p.rank}</span>
                                <span className="text-sm text-gray-700 truncate">{p.name}</span>
                                <div className="w-full bg-gray-100 rounded-full h-1.5">
                                    <div
                                        className="h-1.5 rounded-full transition-all"
                                        style={{ width: `${p.popularity}%`, background: p.color }}
                                    />
                                </div>
                                <span
                                    className="text-xs font-semibold text-right rounded px-1 py-0.5"
                                    style={{ color: p.color, background: p.color + "18" }}
                                >
                                    {p.popularity}%
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Sales Mapping by Country */}
                <SalesMap />

                {/* Volume vs Service Level */}
                <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
                    <h3 className="font-semibold text-gray-800 mb-4">Volume vs Service Level</h3>
                    <ResponsiveContainer width="100%" height={155}>
                        <BarChart data={volumeData} barSize={12} barGap={3} margin={{ top: 0, right: 5, left: -30, bottom: 0 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                            <XAxis
                                dataKey="name"
                                tick={{ fontSize: 10, fill: "#94a3b8" }}
                                axisLine={false}
                                tickLine={false}
                            />
                            <YAxis hide />
                            <Tooltip content={<SimpleTooltip />} />
                            <Bar dataKey="volume"   name="Volume"   fill="#3b82f6" radius={[3,3,0,0]} />
                            <Bar dataKey="services" name="Services" fill="#22c55e" radius={[3,3,0,0]} />
                        </BarChart>
                    </ResponsiveContainer>
                    <div className="flex justify-between mt-3 pt-3 border-t border-gray-100">
                        <div className="flex items-center gap-1.5 text-sm text-gray-700">
                            <span className="w-2 h-2 rounded-full bg-blue-500 inline-block"></span>
                            <span className="text-xs text-gray-500">Volume</span>
                            <span className="font-bold ml-1">1,135</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-sm text-gray-700">
                            <span className="w-2 h-2 rounded-full bg-green-500 inline-block"></span>
                            <span className="text-xs text-gray-500">Services</span>
                            <span className="font-bold ml-1">635</span>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    );
}
