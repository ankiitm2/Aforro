import { useState, useEffect } from "react";
import { HiSearch, HiChevronDown, HiChevronUp, HiRefresh } from "react-icons/hi";

export default function UserTable() {
    const [list, setList] = useState([]);
    const [loading, setLoading] = useState(true);
    const [err, setErr] = useState("");
    
    const [query, setQuery] = useState("");
    const [city, setCity] = useState("all");
    const [order, setOrder] = useState("asc");

    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/users")
            .then(res => {
                if (!res.ok) throw new Error("API call failed");
                return res.json();
            })
            .then(data => {
                setList(data);
                setLoading(false);
            })
            .catch(e => {
                setErr(e.message);
                setLoading(false);
            });
    }, []);

    const cities = ["all", ...new Set(list.map(u => u.address.city))].sort();

    const filtered = list.filter(u => {
        const searchStr = query.toLowerCase();
        const matches = u.name.toLowerCase().includes(searchStr) || u.email.toLowerCase().includes(searchStr);
        return matches && (city === "all" || u.address.city === city);
    }).sort((a, b) => {
        return order === "asc" ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name);
    });

    if (loading) return (
        <div className="bg-white p-20 rounded-[24px] shadow-sm border border-gray-50 flex flex-col items-center">
            <HiRefresh className="w-8 h-8 text-[#5d5fef] animate-spin" />
            <span className="mt-4 text-[#737791] text-sm font-semibold">Fetching Users...</span>
        </div>
    );

    if (err) return (
        <div className="bg-white p-12 rounded-[24px] border border-red-50 text-center">
            <p className="text-red-500 font-bold mb-4">Error: {err}</p>
            <button onClick={() => window.location.reload()} className="text-[#5d5fef] font-bold underline">Try again</button>
        </div>
    );

    return (
        <div className="bg-white p-7 rounded-[24px] shadow-sm shadow-gray-100 border border-gray-50">
            <div className="flex flex-col xl:flex-row justify-between mb-8 gap-6">
                <div>
                    <h3 className="text-xl font-bold text-[#151d48]">User Management</h3>
                    <p className="text-xs text-[#737791] mt-1 font-medium italic opacity-75">JSONPlaceholder source</p>
                </div>
                
                <div className="flex flex-wrap items-center gap-3">
                    <div className="relative group">
                        <HiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-[#5d5fef] w-5 h-5 opacity-60" />
                        <input
                            className="w-full sm:w-64 pl-12 pr-4 py-3 text-sm rounded-2xl bg-[#f4f6fa] outline-none focus:ring-2 focus:ring-[#5d5fef]/10 transition-all"
                            placeholder="Find users..."
                            value={query}
                            onChange={e => setQuery(e.target.value)}
                        />
                    </div>

                    <div className="relative min-w-[140px]">
                        <select
                            className="w-full pl-4 pr-10 py-3 text-sm rounded-2xl bg-[#f4f6fa] outline-none text-[#151d48] font-bold appearance-none cursor-pointer"
                            value={city}
                            onChange={e => setCity(e.target.value)}
                        >
                            <option value="all">Any City</option>
                            {cities.filter(c => c !== "all").map(c => <option key={c} value={c}>{c}</option>)}
                        </select>
                        <HiChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-[#737791]" />
                    </div>

                    <button
                        className="flex items-center gap-2 px-4 py-3 bg-[#5d5fef] text-white text-sm font-bold rounded-2xl shadow-lg shadow-indigo-50 hover:brightness-110 active:scale-95 transition-all"
                        onClick={() => setOrder(order === "asc" ? "desc" : "order")}
                    >
                        <span>Sort</span>
                        {order === "asc" ? <HiChevronUp /> : <HiChevronDown />}
                    </button>
                </div>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full">
                    <thead>
                        <tr className="border-b border-gray-50 text-[11px] font-black text-[#737791] uppercase tracking-[0.1em]">
                            <th className="pb-4 text-left">Full Name</th>
                            <th className="pb-4 text-left">Email</th>
                            <th className="pb-4 text-left">Company</th>
                            <th className="pb-4 text-left">Location</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50/50">
                        {filtered.map(u => (
                            <tr key={u.id} className="hover:bg-indigo-50/30 transition-colors">
                                <td className="py-4 text-[#151d48] font-bold text-sm">{u.name}</td>
                                <td className="py-4 text-[#737791] text-sm">{u.email}</td>
                                <td className="py-4 text-[#737791] text-sm">{u.company.name}</td>
                                <td className="py-4 text-[#737791] text-sm">{u.address.city}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
