import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import DashboardCards from "../components/DashboardCards";
import Charts from "../components/Charts";
import UserTable from "../components/UserTable";
import VisitorInsights from "../components/VisitorInsights";

export default function Dashboard() {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    return (
        <div className="flex h-screen p-3 overflow-hidden" style={{ background: "linear-gradient(135deg, #d4f5d4 0%, #e8f5e8 30%, #f0e8ff 70%, #e8d4ff 100%)" }}>
            <div className="flex w-full h-full bg-white rounded-2xl shadow-xl overflow-hidden relative">

                {/* Mobile overlay */}
                {isSidebarOpen && (
                    <div
                        className="absolute inset-0 bg-gray-900/50 z-20 lg:hidden"
                        onClick={() => setIsSidebarOpen(false)}
                    />
                )}

                <Sidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />
                <div className="flex-1 flex flex-col overflow-hidden w-full">
                    <Navbar onMenuClick={() => setIsSidebarOpen(true)} />
                    <div className="flex-1 overflow-y-auto p-6 space-y-5 bg-gray-50">
                        <div className="grid grid-cols-1 lg:grid-cols-5 gap-5">
                            <div className="lg:col-span-3 bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
                                <DashboardCards />
                            </div>
                            <div className="lg:col-span-2">
                                <VisitorInsights />
                            </div>
                        </div>
                        <Charts />
                        <UserTable />
                    </div>
                </div>
            </div>
        </div>
    );
}
