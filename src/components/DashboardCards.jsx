import { HiDocumentReport, HiArchive, HiTag, HiUserAdd } from "react-icons/hi";

const data = [
    { v: "$1k", l: "Total Sales", c: "+8% from yesterday", p: true, bg: "#fff4f4", ib: "#fa5a7d", i: <HiDocumentReport /> },
    { v: "300", l: "Total Order", c: "+5% from yesterday", p: true, bg: "#fff4de", ib: "#ff947a", i: <HiArchive /> },
    { v: "5", l: "Product Sold", c: "+1.2% from yesterday", p: true, bg: "#f3e8ff", ib: "#bf83ff", i: <HiTag /> },
    { v: "8", l: "New Customers", c: "0.5% from yesterday", p: false, bg: "#dcfce7", ib: "#3cd856", i: <HiUserAdd /> },
];

export default function DashboardCards() {
    return (
        <section>
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h3 className="text-xl font-bold text-[#151d48]">Today's Sales</h3>
                    <p className="text-sm text-[#737791] mt-1 font-medium">Sales Summary</p>
                </div>
                <button className="flex items-center gap-2 text-sm font-bold text-[#151d48] border border-gray-200 rounded-xl px-4 py-2 hover:bg-gray-50 transition-all">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                    </svg>
                    <span>Export</span>
                </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {data.map((item, idx) => (
                    <div 
                        key={idx} 
                        className="p-5 rounded-[24px] shadow-sm shadow-gray-50 border border-transparent hover:border-gray-100 transition-all hover:scale-[1.02] cursor-default" 
                        style={{ background: item.bg }}
                    >
                        <div className="w-10 h-10 rounded-full flex items-center justify-center text-lg text-white mb-4 shadow-lg" style={{ background: item.ib, boxShadow: `0 8px 16px ${item.ib}30` }}>
                            {item.i}
                        </div>
                        <h4 className="text-2xl font-bold text-[#151d48] tracking-tight">{item.v}</h4>
                        <p className="text-sm font-bold text-[#425166] mt-1">{item.l}</p>
                        <p className={`text-[10px] mt-2 font-bold ${item.p ? "text-[#4079ed]" : "text-[#f24e1e]"}`}>
                            {item.c}
                        </p>
                    </div>
                ))}
            </div>
        </section>
    );
}
