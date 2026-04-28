import {
    LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid
} from "recharts";

const visitorData = [
    { name: "Jan",  loyal: 220, newC: 260, unique: 190 },
    { name: "Feb",  loyal: 240, newC: 210, unique: 230 },
    { name: "Mar",  loyal: 210, newC: 980, unique: 260 },
    { name: "Apr",  loyal: 260, newC: 640, unique: 220 },
    { name: "May",  loyal: 230, newC: 420, unique: 270 },
    { name: "Jun",  loyal: 250, newC: 360, unique: 290 },
    { name: "Jul",  loyal: 270, newC: 500, unique: 310 },
    { name: "Aug",  loyal: 220, newC: 260, unique: 200 },
    { name: "Sep",  loyal: 290, newC: 540, unique: 350 },
    { name: "Oct",  loyal: 260, newC: 370, unique: 210 },
    { name: "Nov",  loyal: 285, newC: 420, unique: 265 },
    { name: "Dec",  loyal: 320, newC: 470, unique: 315 },
];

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

export default function VisitorInsights() {
    return (
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 h-full">
            <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-gray-800">Visitor Insights</h3>
            </div>
            <ResponsiveContainer width="100%" height={180}>
                <LineChart data={visitorData} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                    <XAxis
                        dataKey="name"
                        tick={{ fontSize: 11, fill: "#94a3b8" }}
                        axisLine={false}
                        tickLine={false}
                    />
                    <YAxis
                        domain={[0, 1000]}
                        ticks={[0, 250, 500, 750, 1000]}
                        tick={{ fontSize: 11, fill: "#94a3b8" }}
                        axisLine={false}
                        tickLine={false}
                        width={35}
                    />
                    <Tooltip content={<SimpleTooltip />} />
                    <Line type="monotone" dataKey="loyal"  name="Loyal"  stroke="#3b82f6" strokeWidth={2} dot={false} />
                    <Line type="monotone" dataKey="newC"   name="New"    stroke="#ef4444" strokeWidth={2} dot={false} />
                    <Line type="monotone" dataKey="unique" name="Unique" stroke="#a855f7" strokeWidth={2} dot={false} />
                </LineChart>
            </ResponsiveContainer>
            <div className="flex gap-4 text-[10px] text-gray-500 mt-4 justify-center">
                <span className="flex items-center gap-1.5">
                    <span className="w-6 h-0.5 rounded-full bg-blue-500"></span>
                    Loyal Customers
                </span>
                <span className="flex items-center gap-1.5">
                    <span className="w-6 h-0.5 rounded-full bg-red-400"></span>
                    New Customers
                </span>
                <span className="flex items-center gap-1.5">
                    <span className="w-6 h-0.5 rounded-full bg-purple-500"></span>
                    Unique Customers
                </span>
            </div>
        </div>
    );
}
