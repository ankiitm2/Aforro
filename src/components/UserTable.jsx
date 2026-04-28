import { useEffect, useState, useMemo } from "react";

// ── Icons ──────────────────────────────────────────────────────────────────────

const SearchIcon = () => (
    <svg className="w-3.5 h-3.5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
    </svg>
);

const SortAscIcon = () => (
    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M3 4h13M3 8h9m-9 4h6m4 0l4-4m0 0l4 4m-4-4v12" />
    </svg>
);

const SortDescIcon = () => (
    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M3 4h13M3 8h9m-9 4h9m5-4v12m0 0l-4-4m4 4l4-4" />
    </svg>
);

const SpinnerIcon = () => (
    <svg className="animate-spin w-5 h-5 text-blue-400" fill="none" viewBox="0 0 24 24">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
    </svg>
);

// ── Component ──────────────────────────────────────────────────────────────────

export default function UserTable() {
    const [users,   setUsers]   = useState([]);
    const [search,  setSearch]  = useState("");
    const [city,    setCity]    = useState("");
    const [sortDir, setSortDir] = useState(null); // null | "asc" | "desc"
    const [loading, setLoading] = useState(true);
    const [error,   setError]   = useState(null);

    // ── Fetch ──────────────────────────────────────────────────────────────
    const loadUsers = () => {
        setLoading(true);
        setError(null);
        fetch("https://jsonplaceholder.typicode.com/users")
            .then(res => {
                if (!res.ok) throw new Error(`HTTP ${res.status}`);
                return res.json();
            })
            .then(data => setUsers(data))
            .catch(err => setError(err.message))
            .finally(() => setLoading(false));
    };

    useEffect(() => { loadUsers(); }, []);

    // ── Derived: city dropdown options ────────────────────────────────────
    const cities = useMemo(
        () => [...new Set(users.map(u => u.address.city))].sort(),
        [users]
    );

    // ── Derived: filtered + sorted rows ──────────────────────────────────
    const rows = useMemo(() => {
        const q = search.toLowerCase();
        let data = users.filter(u =>
            u.name.toLowerCase().includes(q) ||
            u.email.toLowerCase().includes(q)
        );
        if (city) data = data.filter(u => u.address.city === city);
        if (sortDir === "asc")  data = [...data].sort((a,b) => a.name.localeCompare(b.name));
        if (sortDir === "desc") data = [...data].sort((a,b) => b.name.localeCompare(a.name));
        return data;
    }, [users, search, city, sortDir]);

    const toggleSort = (dir) => setSortDir(prev => prev === dir ? null : dir);
    const hasFilters = search || city || sortDir;

    // ── Loading ────────────────────────────────────────────────────────────
    if (loading) return (
        <div className="bg-white p-10 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-center gap-3">
            <SpinnerIcon />
            <span className="text-sm text-gray-400">Loading users…</span>
        </div>
    );

    // ── Error ──────────────────────────────────────────────────────────────
    if (error) return (
        <div className="bg-white p-10 rounded-2xl shadow-sm border border-red-100 flex flex-col items-center gap-3 text-center">
            <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center">
                <svg className="w-5 h-5 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                          d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
            </div>
            <p className="text-sm font-medium text-red-500">Failed to load users</p>
            <p className="text-xs text-gray-400">{error}</p>
            <button onClick={loadUsers}
                    className="text-xs bg-red-500 text-white px-4 py-1.5 rounded-lg hover:bg-red-600 transition">
                Retry
            </button>
        </div>
    );

    // ── Table ──────────────────────────────────────────────────────────────
    return (
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">

            {/* Header row */}
            <div className="flex items-center justify-between mb-4">
                <h3 className="text-base font-semibold text-gray-800">User Table</h3>
                <span className="text-xs text-gray-400 bg-gray-50 border border-gray-100 px-2.5 py-1 rounded-full">
                    {rows.length} of {users.length} users
                </span>
            </div>

            {/* Controls */}
            <div className="flex flex-wrap items-center gap-2.5 mb-5">

                {/* Search */}
                <div className="relative">
                    <span className="absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none">
                        <SearchIcon />
                    </span>
                    <input
                        type="text"
                        className="border border-gray-200 pl-8 pr-8 py-2 rounded-lg text-sm w-56
                                   focus:outline-none focus:ring-2 focus:ring-blue-100 transition bg-gray-50"
                        placeholder="Search by name or email"
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                    />
                    {search && (
                        <button onClick={() => setSearch("")}
                                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-300 hover:text-gray-500">
                            <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" clipRule="evenodd"
                                      d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414
                                         10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414
                                         L8.586 10 4.293 5.707a1 1 0 010-1.414z" />
                            </svg>
                        </button>
                    )}
                </div>

                {/* City filter */}
                <select
                    className="border border-gray-200 px-3 py-2 rounded-lg text-sm text-gray-600
                               focus:outline-none focus:ring-2 focus:ring-blue-100 transition bg-white"
                    value={city}
                    onChange={e => setCity(e.target.value)}
                >
                    <option value="">All Cities</option>
                    {cities.map(c => <option key={c} value={c}>{c}</option>)}
                </select>

                {/* Sort buttons — grouped pill */}
                <div className="flex rounded-lg overflow-hidden border border-gray-200">
                    <button
                        onClick={() => toggleSort("asc")}
                        title="Sort A–Z"
                        className={`flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium transition
                            ${sortDir === "asc"
                                ? "bg-blue-500 text-white"
                                : "bg-white text-gray-600 hover:bg-gray-50"}`}
                    >
                        <SortAscIcon /> A–Z
                    </button>
                    <div className="w-px bg-gray-200" />
                    <button
                        onClick={() => toggleSort("desc")}
                        title="Sort Z–A"
                        className={`flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium transition
                            ${sortDir === "desc"
                                ? "bg-blue-500 text-white"
                                : "bg-white text-gray-600 hover:bg-gray-50"}`}
                    >
                        <SortDescIcon /> Z–A
                    </button>
                </div>

                {/* Clear — only when something is active */}
                {hasFilters && (
                    <button
                        onClick={() => { setSearch(""); setCity(""); setSortDir(null); }}
                        className="text-xs text-gray-400 hover:text-gray-600 underline underline-offset-2 transition"
                    >
                        Clear filters
                    </button>
                )}
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
                <table className="w-full text-sm">
                    <thead>
                        <tr className="border-b border-gray-100">
                            {["Name","Email","Company Name","City"].map(col => (
                                <th key={col}
                                    className="text-left py-2.5 pr-6 text-xs font-semibold
                                               text-gray-400 uppercase tracking-wider">
                                    {col}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {rows.length === 0 ? (
                            <tr>
                                <td colSpan={4} className="py-12 text-center text-gray-400 text-sm">
                                    No users match your search or filters.
                                </td>
                            </tr>
                        ) : (
                            rows.map(user => (
                                <tr key={user.id}
                                    className="border-b border-gray-50 hover:bg-gray-50/70 transition-colors">
                                    <td className="py-3 pr-6 text-gray-800 font-medium">{user.name}</td>
                                    <td className="py-3 pr-6 text-gray-500">{user.email}</td>
                                    <td className="py-3 pr-6 text-gray-500">{user.company.name}</td>
                                    <td className="py-3 text-gray-500">{user.address.city}</td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
