import React from "react";
import {
    Home,
    BarChart3,
    CreditCard,
    Settings,
    User,
    LogOut,
} from "lucide-react";

const Sidebar = ({ user, currentPhase, onPhaseChange, onLogout }) => {
    const menuItems = [
        { id: "HOME", icon: Home, label: "Home", phase: "LANDING" },
        {
            id: "DASHBOARD",
            icon: BarChart3,
            label: "Dashboard",
            phase: "DASHBOARD",
        },
        { id: "LOANS", icon: CreditCard, label: "Loans", phase: "LOAN_OFFER" },
    ];

    return (
        <div className="w-64 h-screen bg-white border-r border-gray-200 flex flex-col shadow-lg sidebar-transition">
            {/* Logo */}
            <div className="p-6 border-b border-gray-100">
                <div className="flex items-center gap-3">
                    <img
                        src="/kaash2.jpeg"
                        alt="Kaash Logo"
                        className="w-12 h-12 rounded-2xl object-cover shadow-lg"
                    />
                    <div>
                        <h1 className="font-display font-bold text-gray-900 text-lg tracking-tight">
                            Kaash
                        </h1>
                        <p className="text-xs text-gray-600 font-medium">
                            AI CFO Assistant
                        </p>
                    </div>
                </div>
            </div>

            {/* User Profile */}
            {user && (
                <div className="p-4 border-b border-gray-100 bg-gray-50">
                    <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-dark-100 rounded-2xl flex items-center justify-center">
                            <User className="w-6 h-6 text-dark-600" />
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-semibold text-dark-900 truncate">
                                {user.name || "Kaash Kumar"}
                            </p>
                            <p className="text-xs text-dark-600 truncate font-medium">
                                +91 {user.mobile || "98765-43210"}
                            </p>
                        </div>
                    </div>
                </div>
            )}

            {/* Navigation */}
            <nav className="flex-1 p-4">
                <ul className="space-y-2">
                    {menuItems.map((item) => {
                        const Icon = item.icon;
                        const isActive = currentPhase === item.phase;

                        return (
                            <li key={item.id}>
                                <button
                                    onClick={() => onPhaseChange?.(item.phase)}
                                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl transition-all duration-200 ${
                                        isActive
                                            ? "bg-emerald-600 text-white shadow-md"
                                            : "text-gray-700 hover:bg-emerald-50 hover:text-emerald-700"
                                    }`}
                                >
                                    <Icon className="w-5 h-5" />
                                    <span className="font-medium">
                                        {item.label}
                                    </span>
                                </button>
                            </li>
                        );
                    })}
                </ul>
            </nav>

            {/* Logout */}
            <div className="p-4 border-t border-gray-100">
                <button
                    onClick={onLogout}
                    className="w-full flex items-center gap-3 px-3 py-2.5 text-gray-600 hover:bg-red-50 hover:text-red-600 rounded-xl transition-all duration-200"
                >
                    <LogOut className="w-5 h-5" />
                    <span className="font-medium">Logout</span>
                </button>
            </div>
        </div>
    );
};

export default Sidebar;
