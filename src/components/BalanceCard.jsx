import React from "react";
import { Eye, EyeOff, TrendingUp, Briefcase } from "lucide-react";

const BalanceCard = ({
    user,
    netBusinessIncome = 0,
    businessName = "Kaash's Chai Shop",
    isVisible = true,
    onToggleVisibility,
}) => {
    return (
        <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-3xl p-6 shadow-lg mb-6">
            {/* Header */}
            <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                        <Briefcase className="w-5 h-5 text-white" />
                    </div>
                    <div>
                        <p className="text-emerald-100 text-xs font-medium">
                            AI-generated P&L for
                        </p>
                        <h2 className="font-display font-semibold text-white text-base">
                            {businessName}
                        </h2>
                    </div>
                </div>
                <button
                    onClick={onToggleVisibility}
                    className="text-white/90 hover:text-white transition-colors"
                >
                    {isVisible ? (
                        <Eye className="w-5 h-5" />
                    ) : (
                        <EyeOff className="w-5 h-5" />
                    )}
                </button>
            </div>

            {/* Net Business Income */}
            <div className="mb-2">
                <div className="flex items-center gap-2 mb-2">
                    <TrendingUp className="w-4 h-4 text-emerald-100" />
                    <p className="text-emerald-100 text-sm font-medium">
                        Net Business Income
                    </p>
                </div>
                <h1 className="text-4xl md:text-5xl font-display font-bold text-white tracking-tight">
                    {isVisible
                        ? `₹${netBusinessIncome.toLocaleString("en-IN")}`
                        : "••••••••"}
                </h1>
                <p className="text-emerald-100 text-xs mt-1">6-month period</p>
            </div>
        </div>
    );
};

export default BalanceCard;
