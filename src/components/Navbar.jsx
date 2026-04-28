import { HiSearch, HiOutlineBell, HiChevronDown, HiOutlineGlobeAlt } from "react-icons/hi";

export default function Navbar({ onMenuClick }) {
    return (
        <header className="flex items-center px-8 py-5 gap-8 border-b border-gray-50 bg-white">
            <button
                className="lg:hidden p-2 -ml-1 text-gray-400 hover:bg-gray-50 rounded-lg transition-all"
                onClick={onMenuClick}
            >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
            </button>

            <h2 className="text-2xl font-bold text-[#151d48] tracking-tight">Dashboard</h2>
            <div className="flex-1" />

            <div className="relative hidden md:block w-full max-w-md">
                <HiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-[#5d5fef] w-5 h-5 opacity-60" />
                <input
                    className="w-full pl-12 pr-4 py-3 text-sm rounded-2xl bg-[#f4f6fa] focus:bg-white outline-none focus:ring-2 focus:ring-[#5d5fef]/10 transition-all"
                    placeholder="Search here..."
                />
            </div>

            <div className="flex items-center gap-6">
                <button className="hidden lg:flex items-center gap-2 text-sm font-bold text-[#151d48] hover:bg-gray-50 px-3 py-2 rounded-xl transition-all">
                    <img src="https://flagcdn.com/w20/us.png" alt="" className="w-5 h-auto rounded-sm" />
                    <span>Eng (US)</span>
                    <HiChevronDown className="w-4 h-4 text-[#737791]" />
                </button>

                <button className="relative p-2.5 rounded-xl bg-[#fff9ec] text-[#ffa412] hover:bg-[#fff2d5] transition-all">
                    <HiOutlineBell className="w-6 h-6" />
                    <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-[#ff5b5b] border-2 border-[#fff9ec] rounded-full" />
                </button>

                <div className="flex items-center gap-4 hover:bg-gray-50 p-1.5 pr-3 rounded-2xl cursor-pointer group transition-all">
                    <div className="w-11 h-11 rounded-xl overflow-hidden shadow-md group-hover:shadow-lg transition-all">
                        <img 
                            src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" 
                            alt="avatar" 
                            className="w-full h-full object-cover bg-indigo-50"
                        />
                    </div>
                    <div className="hidden sm:block">
                        <p className="text-sm font-bold text-[#151d48] leading-none">Musfiq</p>
                        <p className="text-[11px] text-[#737791] mt-1 font-semibold uppercase tracking-wider">Admin</p>
                    </div>
                    <HiChevronDown className="hidden sm:block w-4 h-4 text-[#737791] group-hover:translate-y-0.5 transition-transform" />
                </div>
            </div>
        </header>
    );
}
