import React from "react";
import {
    LineChart,
    Line,
    PieChart,
    Pie,
    Cell,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer,
} from "recharts";
import {
    TrendingUp,
    DollarSign,
    PieChartIcon,
    Activity,
    ArrowUpRight,
    Building2,
    Home,
    CheckCircle2,
    AlertTriangle,
} from "lucide-react";
import {
    calculateRiskScore,
    getMonthlyBreakdown,
    getCategoryBreakdown,
} from "../utils/classifier";
import BalanceCard from "./BalanceCard";

const Dashboard = ({ classifiedData, onApplyLoan }) => {
    const riskProfile = calculateRiskScore(classifiedData);
    const monthlyData = getMonthlyBreakdown(classifiedData);
    const categoryData = getCategoryBreakdown(classifiedData);

    const { metrics } = riskProfile;

    // Hardcoded demo user profile for OCEN loan application
    const demoUserProfile = {
        merchantName: "Kaash's Chai Shop",
        ownerName: "Kaash Kumar",
        mobile: "+91-98765-43210",
        email: "kaash@chashop.example.com",
        address: "Shop No. 7, MG Road Market, Mumbai, Maharashtra - 400001",
        businessType: "Retail - Food & Beverage",
        gstin: null, // Non-GST micro-merchant
        pan: "ABCDE1234F",
        accountNumber: "1234567890",
        ifsc: "SBIN0001234",
        netIncome: metrics.netBusinessIncome,
        monthlyRevenue: metrics.avgMonthlyRevenue,
        loanAmount: riskProfile.eligibleAmount,
        interestRate: riskProfile.interestRate,
        tier: riskProfile.tier,
    };

    // Chart colors - Emerald and White theme
    const COLORS = {
        revenue: "#10B981", // Primary emerald
        expense: "#737373", // Gray
        business: "#059669", // Emerald 600
        personal: "#A3A3A3", // Light gray
        ambiguous: "#D4D4D4", // Very light gray
    };

    const PIE_COLORS = ["#10B981", "#059669", "#737373", "#A3A3A3"];

    // Custom tooltip for charts
    const CustomTooltip = ({ active, payload, label }) => {
        if (active && payload && payload.length) {
            return (
                <div className="bg-slate-800 border border-slate-700 rounded-lg p-3 shadow-xl">
                    <p className="text-gray-300 font-semibold mb-2">{label}</p>
                    {payload.map((entry, index) => (
                        <p
                            key={index}
                            className="text-sm"
                            style={{ color: entry.color }}
                        >
                            {entry.name}: ₹{entry.value.toLocaleString()}
                        </p>
                    ))}
                </div>
            );
        }
        return null;
    };

    const [balanceVisible, setBalanceVisible] = React.useState(true);

    return (
        <div className="min-h-screen" style={{ backgroundColor: "#F5F1EB" }}>
            <div className="p-4 md:p-6">
                <div className="max-w-4xl mx-auto">
                    {/* Business Income Card */}
                    <BalanceCard
                        user={{ name: "Kaash Kumar" }}
                        netBusinessIncome={metrics.netBusinessIncome}
                        businessName="Kaash's Chai Shop"
                        isVisible={balanceVisible}
                        onToggleVisibility={() =>
                            setBalanceVisible(!balanceVisible)
                        }
                    />

                    {/* Header */}
                    <div className="mb-6">
                        <h1 className="text-2xl md:text-3xl font-display font-bold text-dark-900 mb-2 tracking-tight">
                            Financial Passport
                        </h1>
                        <p className="text-dark-600 font-medium">
                            AI-classified transactions & business metrics
                        </p>
                    </div>

                    {/* Summary Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-8">
                        {/* Total Revenue */}
                        <div className="bg-white rounded-3xl p-6 shadow-md border border-gray-100 hover:shadow-lg transition-shadow">
                            <div className="flex items-center justify-between mb-4">
                                <div className="p-2 bg-primary-50 rounded-2xl">
                                    <TrendingUp className="w-5 h-5 text-primary-600" />
                                </div>
                                <ArrowUpRight className="w-4 h-4 text-dark-400" />
                            </div>
                            <p className="text-sm text-dark-500 mb-1 font-medium">
                                Total Revenue
                            </p>
                            <p className="text-2xl font-display font-bold text-dark-900">
                                ₹{metrics.totalRevenue.toLocaleString()}
                            </p>
                            <p className="text-xs text-dark-400 mt-2">
                                6-month period
                            </p>
                        </div>

                        {/* Business Expenses */}
                        <div className="bg-white rounded-3xl p-6 shadow-md border border-gray-100 hover:shadow-lg transition-shadow">
                            <div className="flex items-center justify-between mb-4">
                                <div className="p-2 bg-dark-50 rounded-2xl">
                                    <Building2 className="w-5 h-5 text-dark-600" />
                                </div>
                                <DollarSign className="w-4 h-4 text-dark-400" />
                            </div>
                            <p className="text-sm text-dark-500 mb-1 font-medium">
                                Business Expenses
                            </p>
                            <p className="text-3xl font-bold">
                                ₹{metrics.businessExpenses.toLocaleString()}
                            </p>
                            <p className="text-xs opacity-75 mt-2">
                                {metrics.businessRatio}% of total
                            </p>
                        </div>

                        {/* Personal Expenses */}
                        <div className="bg-gradient-to-br from-gray-500 to-gray-600 rounded-xl p-6 text-white shadow-lg hover:shadow-xl transition-shadow">
                            <div className="flex items-center justify-between mb-4">
                                <div className="p-2 bg-white/20 rounded-lg">
                                    <Home className="w-6 h-6" />
                                </div>
                                <AlertTriangle className="w-5 h-5 opacity-70" />
                            </div>
                            <p className="text-sm opacity-90 mb-1">
                                Personal Expenses
                            </p>
                            <p className="text-3xl font-bold">
                                ₹{metrics.personalExpenses.toLocaleString()}
                            </p>
                            <p className="text-xs opacity-75 mt-2">
                                {100 - metrics.businessRatio}% of total
                            </p>
                        </div>

                        {/* Net Business Income */}
                        <div className="bg-gradient-to-br from-emerald-700 to-emerald-800 rounded-xl p-6 text-white shadow-lg hover:shadow-xl transition-shadow">
                            <div className="flex items-center justify-between mb-4">
                                <div className="p-2 bg-white/20 rounded-lg">
                                    <Activity className="w-6 h-6" />
                                </div>
                                <CheckCircle2 className="w-5 h-5 opacity-70" />
                            </div>
                            <p className="text-sm opacity-90 mb-1">
                                Net Business Income
                            </p>
                            <p className="text-3xl font-bold">
                                ₹{metrics.netBusinessIncome.toLocaleString()}
                            </p>
                            <p className="text-xs opacity-75 mt-2">
                                Revenue - Business Costs
                            </p>
                        </div>
                    </div>

                    {/* Charts Section */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                        {/* Monthly Trend Chart */}
                        <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
                            <div className="flex items-center gap-2 mb-6">
                                <TrendingUp className="w-5 h-5 text-emerald-500" />
                                <h2 className="text-xl font-bold text-gray-900">
                                    Monthly Trend
                                </h2>
                            </div>
                            <ResponsiveContainer width="100%" height={300}>
                                <LineChart data={monthlyData}>
                                    <CartesianGrid
                                        strokeDasharray="3 3"
                                        stroke="#E5E7EB"
                                    />
                                    <XAxis
                                        dataKey="month"
                                        stroke="#6B7280"
                                        tick={{ fill: "#6B7280", fontSize: 12 }}
                                    />
                                    <YAxis
                                        stroke="#6B7280"
                                        tick={{ fill: "#6B7280", fontSize: 12 }}
                                        tickFormatter={(value) =>
                                            `₹${(value / 1000).toFixed(0)}k`
                                        }
                                    />
                                    <Tooltip content={<CustomTooltip />} />
                                    <Legend
                                        wrapperStyle={{ fontSize: "14px" }}
                                        iconType="circle"
                                    />
                                    <Line
                                        type="monotone"
                                        dataKey="revenue"
                                        stroke={COLORS.revenue}
                                        strokeWidth={3}
                                        dot={{ fill: COLORS.revenue, r: 4 }}
                                        name="Revenue"
                                    />
                                    <Line
                                        type="monotone"
                                        dataKey="businessExpenses"
                                        stroke={COLORS.business}
                                        strokeWidth={3}
                                        dot={{ fill: COLORS.business, r: 4 }}
                                        name="Business Expenses"
                                    />
                                    <Line
                                        type="monotone"
                                        dataKey="personalExpenses"
                                        stroke={COLORS.personal}
                                        strokeWidth={2}
                                        strokeDasharray="5 5"
                                        dot={{ fill: COLORS.personal, r: 3 }}
                                        name="Personal Expenses"
                                    />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>

                        {/* Category Breakdown Pie Chart */}
                        <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
                            <div className="flex items-center gap-2 mb-6">
                                <PieChartIcon className="w-5 h-5 text-emerald-500" />
                                <h2 className="text-xl font-bold text-gray-900">
                                    Expense Breakdown
                                </h2>
                            </div>
                            <ResponsiveContainer width="100%" height={300}>
                                <PieChart>
                                    <Pie
                                        data={categoryData}
                                        cx="50%"
                                        cy="50%"
                                        labelLine={false}
                                        label={({ name, percent }) =>
                                            `${name} (${(percent * 100).toFixed(
                                                0
                                            )}%)`
                                        }
                                        outerRadius={100}
                                        fill="#8884d8"
                                        dataKey="value"
                                    >
                                        {categoryData.map((entry, index) => (
                                            <Cell
                                                key={`cell-${index}`}
                                                fill={
                                                    PIE_COLORS[
                                                        index %
                                                            PIE_COLORS.length
                                                    ]
                                                }
                                            />
                                        ))}
                                    </Pie>
                                    <Tooltip content={<CustomTooltip />} />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    {/* Sales Consistency Chart */}
                    <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200 mb-8">
                        <div className="flex items-center gap-2 mb-6">
                            <Activity className="w-5 h-5 text-emerald-500" />
                            <h2 className="text-xl font-bold text-gray-900">
                                Revenue vs Expenses
                            </h2>
                        </div>
                        <ResponsiveContainer width="100%" height={350}>
                            <BarChart data={monthlyData}>
                                <CartesianGrid
                                    strokeDasharray="3 3"
                                    stroke="#E5E7EB"
                                />
                                <XAxis
                                    dataKey="month"
                                    stroke="#6B7280"
                                    tick={{ fill: "#6B7280", fontSize: 12 }}
                                />
                                <YAxis
                                    stroke="#6B7280"
                                    tick={{ fill: "#6B7280", fontSize: 12 }}
                                    tickFormatter={(value) =>
                                        `₹${(value / 1000).toFixed(0)}k`
                                    }
                                />
                                <Tooltip content={<CustomTooltip />} />
                                <Legend
                                    wrapperStyle={{ fontSize: "14px" }}
                                    iconType="square"
                                />
                                <Bar
                                    dataKey="revenue"
                                    fill={COLORS.revenue}
                                    name="Revenue"
                                    radius={[8, 8, 0, 0]}
                                />
                                <Bar
                                    dataKey="expenses"
                                    fill={COLORS.expense}
                                    name="Total Expenses"
                                    radius={[8, 8, 0, 0]}
                                />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>

                    {/* Risk Profile Card */}
                    <div className="bg-gradient-to-r from-slate-800 to-slate-900 rounded-xl shadow-xl p-6 md:p-8 mb-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {/* Left: Risk Metrics */}
                            <div>
                                <h2 className="text-2xl font-bold text-white mb-6">
                                    Credit Risk Assessment
                                </h2>

                                <div className="space-y-4">
                                    <div className="flex items-center justify-between">
                                        <span className="text-gray-400">
                                            Risk Tier
                                        </span>
                                        <span className="px-4 py-1 bg-green-500/20 text-green-400 rounded-full text-sm font-semibold">
                                            {riskProfile.tier}
                                        </span>
                                    </div>

                                    <div className="flex items-center justify-between">
                                        <span className="text-gray-400">
                                            Business Ratio
                                        </span>
                                        <span className="text-white font-semibold">
                                            {metrics.businessRatio}%
                                        </span>
                                    </div>

                                    <div className="flex items-center justify-between">
                                        <span className="text-gray-400">
                                            Sales Consistency
                                        </span>
                                        <span className="text-white font-semibold">
                                            {metrics.salesConsistency}%
                                        </span>
                                    </div>

                                    <div className="flex items-center justify-between">
                                        <span className="text-gray-400">
                                            Sales Days
                                        </span>
                                        <span className="text-white font-semibold">
                                            {metrics.salesDays}/
                                            {metrics.totalDays} days
                                        </span>
                                    </div>

                                    <div className="flex items-center justify-between">
                                        <span className="text-gray-400">
                                            Avg Monthly Revenue
                                        </span>
                                        <span className="text-white font-semibold">
                                            ₹
                                            {metrics.avgMonthlyRevenue.toLocaleString()}
                                        </span>
                                    </div>
                                </div>

                                <div className="mt-6 p-4 bg-slate-700/50 rounded-lg">
                                    <p className="text-xs text-gray-400 mb-2">
                                        AI Reasoning:
                                    </p>
                                    <p className="text-sm text-gray-300">
                                        {riskProfile.reasoning}
                                    </p>
                                </div>
                            </div>

                            {/* Right: Loan Eligibility */}
                            <div className="flex flex-col justify-center">
                                <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl p-6 text-white">
                                    <p className="text-sm opacity-90 mb-2">
                                        Estimated Interest Rate
                                    </p>
                                    <p className="text-5xl font-bold mb-1">
                                        {riskProfile.interestRate}%
                                    </p>
                                    <p className="text-xs opacity-75 mb-6">
                                        per annum
                                    </p>

                                    <div className="border-t border-white/20 pt-4 mb-6">
                                        <p className="text-sm opacity-90 mb-2">
                                            Eligible Loan Amount
                                        </p>
                                        <p className="text-3xl font-bold">
                                            ₹
                                            {riskProfile.eligibleAmount.toLocaleString()}
                                        </p>
                                    </div>

                                    <button
                                        onClick={() =>
                                            onApplyLoan(demoUserProfile)
                                        }
                                        className="w-full text-emerald-700 font-semibold py-3 px-6 rounded-lg hover:bg-emerald-50 transition-colors flex items-center justify-center gap-2 shadow-lg"
                                        style={{ backgroundColor: "#F5F1EB" }}
                                    >
                                        Apply for Loan
                                        <ArrowUpRight className="w-5 h-5" />
                                    </button>
                                </div>

                                <div
                                    className="mt-4 p-4 border border-gray-300 rounded-lg"
                                    style={{ backgroundColor: "#F5F1EB" }}
                                >
                                    <p className="text-xs text-gray-700">
                                        💡 You save ₹
                                        {(
                                            ((48 - riskProfile.interestRate) /
                                                100) *
                                            riskProfile.eligibleAmount
                                        ).toLocaleString()}{" "}
                                        per year vs local lender (48%)
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Footer Note */}
                    <div className="text-center text-gray-500 text-sm">
                        <p>
                            Powered by Kaash • Data period: Dec 2024 - May 2025
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
