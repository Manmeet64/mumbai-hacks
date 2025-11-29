import React from "react";
import {
    ArrowRight,
    Zap,
    Shield,
    TrendingUp,
    CheckCircle2,
    XCircle,
    Clock,
    DollarSign,
    Terminal,
    Users,
    BarChart3,
    Sparkles,
    Brain,
    Network,
    Percent,
} from "lucide-react";
import Navbar from "./Navbar";

const LandingPage = ({ onGetStarted, onDirectDemo, user }) => {
    return (
        <div className="min-h-screen" style={{ backgroundColor: "#F5F1EB" }}>
            <Navbar
                transparent={true}
                phase="LANDING"
                user={user}
                onGetStarted={onGetStarted}
            />

            {/* Hero Section */}
            <section
                id="home"
                className="relative bg-gradient-to-br from-emerald-600 via-emerald-700 to-emerald-800 pt-24 pb-20 px-4 overflow-hidden"
            >
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-10">
                    <div
                        className="absolute inset-0"
                        style={{
                            backgroundImage:
                                "radial-gradient(circle at 2px 2px, white 1px, transparent 0)",
                            backgroundSize: "40px 40px",
                        }}
                    ></div>
                </div>

                <div className="max-w-7xl mx-auto relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        {/* Left: Content */}
                        <div className="text-white">
                            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur px-4 py-2 rounded-full mb-6">
                                <Sparkles className="w-4 h-4" />
                                <span className="text-sm font-medium">
                                    AI-Powered Credit Access
                                </span>
                            </div>

                            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
                                Turn UPI Data Into
                                <br />
                                <span className="text-white/90">
                                    Affordable Credit
                                </span>
                            </h1>

                            <p className="text-xl text-white/90 mb-8 leading-relaxed">
                                Kaash uses AI to separate your business from
                                personal expenses, generating a Financial
                                Passport that unlocks loans at{" "}
                                <span className="font-bold">
                                    50% lower rates
                                </span>
                                .
                            </p>

                            <div className="flex flex-col sm:flex-row gap-4 mb-8">
                                <button
                                    onClick={onGetStarted}
                                    className="text-emerald-700 px-8 py-4 rounded-xl font-display font-bold text-lg transition-all flex items-center justify-center gap-2 shadow-xl hover:shadow-2xl group"
                                    style={{ backgroundColor: "#F5F1EB" }}
                                >
                                    Start Free Demo
                                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                </button>
                                <button
                                    onClick={onDirectDemo}
                                    className="bg-white/10 backdrop-blur text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-white/20 transition-all border border-white/30 flex items-center justify-center gap-2 group"
                                >
                                    <Terminal className="w-5 h-5" />
                                    Skip to AI Demo
                                </button>
                            </div>

                            {/* Social Proof */}
                            <div className="flex items-center gap-8">
                                <div>
                                    <p className="text-3xl font-bold">63M</p>
                                    <p className="text-sm text-white/80">
                                        Merchants
                                    </p>
                                </div>
                                <div>
                                    <p className="text-3xl font-bold">
                                        ₹30L Cr
                                    </p>
                                    <p className="text-sm text-white/80">
                                        Credit Gap
                                    </p>
                                </div>
                                <div>
                                    <p className="text-3xl font-bold">18%</p>
                                    <p className="text-sm text-white/80">
                                        Our Rate
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Right: Visual */}
                        <div className="hidden lg:block">
                            <div className="bg-white rounded-2xl shadow-2xl p-8">
                                <div className="space-y-4">
                                    {/* Mock Transaction */}
                                    <div
                                        className="flex items-center justify-between p-4 rounded-lg"
                                        style={{ backgroundColor: "#F5F1EB" }}
                                    >
                                        <div>
                                            <p className="font-semibold text-gray-900">
                                                D-Mart Wholesale
                                            </p>
                                            <p className="text-sm text-gray-500">
                                                09:30 AM • ₹2,500
                                            </p>
                                        </div>
                                        <span className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-xs font-semibold">
                                            Business
                                        </span>
                                    </div>

                                    <div
                                        className="flex items-center justify-between p-4 rounded-lg"
                                        style={{ backgroundColor: "#F5F1EB" }}
                                    >
                                        <div>
                                            <p className="font-semibold text-gray-900">
                                                Netflix Subscription
                                            </p>
                                            <p className="text-sm text-gray-500">
                                                08:15 PM • ₹649
                                            </p>
                                        </div>
                                        <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-semibold">
                                            Personal
                                        </span>
                                    </div>

                                    <div
                                        className="flex items-center justify-between p-4 rounded-lg"
                                        style={{ backgroundColor: "#F5F1EB" }}
                                    >
                                        <div>
                                            <p className="font-semibold text-gray-900">
                                                PhonePe QR Payment
                                            </p>
                                            <p className="text-sm text-gray-500">
                                                12:45 PM • ₹420
                                            </p>
                                        </div>
                                        <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-semibold">
                                            Revenue
                                        </span>
                                    </div>

                                    <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg">
                                        <p className="text-sm text-green-700 font-medium">
                                            ✓ AI Classified 180 transactions in
                                            30 seconds
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* AI Demo Section */}
            <section
                id="ai-demo"
                className="py-20 px-4"
                style={{ backgroundColor: "#F5F1EB" }}
            >
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold text-gray-900 mb-4">
                            Watch AI Classify Your Transactions
                        </h2>
                        <p className="text-xl text-gray-600 mb-8">
                            See our AI engine separate business from personal
                            expenses in real-time
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <button
                                onClick={onDirectDemo}
                                className="bg-primary-500 hover:bg-primary-600 text-white px-8 py-4 rounded-xl font-display font-bold text-lg transition-all flex items-center justify-center gap-3 shadow-xl group"
                            >
                                <Terminal className="w-6 h-6" />
                                Launch AI Demo
                                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </button>
                            <button
                                onClick={onGetStarted}
                                className="bg-white border-2 border-primary-500 text-primary-500 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-primary-50 transition-all flex items-center justify-center gap-2"
                            >
                                Full Demo with Sign-up
                            </button>
                        </div>
                    </div>

                    <div className="bg-white rounded-2xl p-8 shadow-xl border border-gray-200">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                            <div>
                                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                                    Real-time AI Classification
                                </h3>
                                <div className="space-y-4">
                                    <div className="flex items-start gap-3">
                                        <div className="w-2 h-2 bg-primary-500 rounded-full mt-2"></div>
                                        <div>
                                            <p className="font-semibold text-gray-900">
                                                Smart Pattern Recognition
                                            </p>
                                            <p className="text-gray-600 text-sm">
                                                AI analyzes transaction
                                                descriptions, amounts, and
                                                patterns
                                            </p>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-3">
                                        <div className="w-2 h-2 bg-primary-500 rounded-full mt-2"></div>
                                        <div>
                                            <p className="font-semibold text-gray-900">
                                                Business vs Personal
                                            </p>
                                            <p className="text-gray-600 text-sm">
                                                Automatically separates business
                                                expenses from personal spending
                                            </p>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-3">
                                        <div className="w-2 h-2 bg-primary-500 rounded-full mt-2"></div>
                                        <div>
                                            <p className="font-semibold text-gray-900">
                                                Live Processing
                                            </p>
                                            <p className="text-gray-600 text-sm">
                                                Watch each transaction get
                                                classified in real-time
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="bg-gray-50 rounded-xl p-6 border">
                                <div className="text-sm font-medium text-gray-500 mb-4">
                                    Sample AI Output:
                                </div>
                                <div className="space-y-3 font-mono text-sm">
                                    <div className="bg-green-50 border border-green-200 rounded p-2 text-green-700">
                                        ✓ D-Mart Wholesale → Business Expense
                                    </div>
                                    <div className="bg-blue-50 border border-blue-200 rounded p-2 text-blue-700">
                                        Netflix Subscription → Personal
                                    </div>
                                    <div className="bg-green-50 border border-green-200 rounded p-2 text-green-700">
                                        ✓ PhonePe QR Payment → Business Revenue
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* How It Works */}
            <section id="how-it-works" className="py-20 px-4 bg-white">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold text-gray-900 mb-4">
                            How Kaash Works
                        </h2>
                        <p className="text-xl text-gray-600">
                            3 simple steps to affordable credit
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {/* Step 1 */}
                        <div className="relative">
                            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-8 border border-green-200 h-full">
                                <div className="w-12 h-12 bg-emerald-500 rounded-xl flex items-center justify-center mb-6">
                                    <Brain className="w-6 h-6 text-white" />
                                </div>
                                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                                    1. AI Analyzes
                                </h3>
                                <p className="text-gray-600 mb-4">
                                    Connect your bank via Account Aggregator.
                                    Our AI reads 6 months of UPI transactions
                                    and separates business from personal
                                    expenses using multi-layer reasoning.
                                </p>
                                <div className="flex items-center gap-2 text-sm text-green-700">
                                    <CheckCircle2 className="w-4 h-4" />
                                    <span>Takes 30 seconds</span>
                                </div>
                            </div>
                            {/* Arrow */}
                            <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                                <ArrowRight className="w-8 h-8 text-emerald-500" />
                            </div>
                        </div>

                        {/* Step 2 */}
                        <div className="relative">
                            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-8 border border-blue-200 h-full">
                                <div className="w-12 h-12 bg-emerald-600 rounded-xl flex items-center justify-center mb-6">
                                    <BarChart3 className="w-6 h-6 text-white" />
                                </div>
                                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                                    2. Passport Created
                                </h3>
                                <p className="text-gray-600 mb-4">
                                    Get a clean P&L statement showing your true
                                    business income. This "Financial Passport"
                                    proves creditworthiness to lenders.
                                </p>
                                <div className="flex items-center gap-2 text-sm text-blue-700">
                                    <CheckCircle2 className="w-4 h-4" />
                                    <span>Bank-grade accuracy</span>
                                </div>
                            </div>
                            {/* Arrow */}
                            <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                                <ArrowRight className="w-8 h-8 text-emerald-600" />
                            </div>
                        </div>

                        {/* Step 3 */}
                        <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-8 border border-purple-200 h-full">
                            <div className="w-12 h-12 bg-emerald-700 rounded-xl flex items-center justify-center mb-6">
                                <Network className="w-6 h-6 text-white" />
                            </div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-3">
                                3. Loan Approved
                            </h3>
                            <p className="text-gray-600 mb-4">
                                Our AI negotiates with lenders via OCEN
                                protocol. Get instant pre-approved offers at
                                competitive rates within minutes.
                            </p>
                            <div className="flex items-center gap-2 text-sm text-purple-700">
                                <CheckCircle2 className="w-4 h-4" />
                                <span>50% lower than informal lenders</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Comparison Table */}
            <section
                id="comparison"
                className="py-20 px-4"
                style={{ backgroundColor: "#F5F1EB" }}
            >
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold text-gray-900 mb-4">
                            Why Choose Kaash?
                        </h2>
                        <p className="text-xl text-gray-600">
                            Compare us with traditional lenders
                        </p>
                    </div>

                    <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
                        <table className="w-full">
                            <thead>
                                <tr className="bg-gray-50">
                                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">
                                        Feature
                                    </th>
                                    <th className="px-6 py-4 text-center text-sm font-semibold text-green-700">
                                        Kaash
                                    </th>
                                    <th className="px-6 py-4 text-center text-sm font-semibold text-gray-500">
                                        Banks
                                    </th>
                                    <th className="px-6 py-4 text-center text-sm font-semibold text-gray-500">
                                        Local Lenders
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y">
                                <tr>
                                    <td className="px-6 py-4 text-sm text-gray-900 font-medium">
                                        Interest Rate
                                    </td>
                                    <td className="px-6 py-4 text-center">
                                        <span className="inline-flex items-center gap-1 text-green-700 font-bold">
                                            <CheckCircle2 className="w-4 h-4" />{" "}
                                            18%
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-center text-gray-600">
                                        14-24%
                                    </td>
                                    <td className="px-6 py-4 text-center">
                                        <span className="text-red-600 font-semibold">
                                            36-120%
                                        </span>
                                    </td>
                                </tr>

                                <tr className="bg-gray-50">
                                    <td className="px-6 py-4 text-sm text-gray-900 font-medium">
                                        Approval Time
                                    </td>
                                    <td className="px-6 py-4 text-center">
                                        <span className="inline-flex items-center gap-1 text-green-700 font-bold">
                                            <CheckCircle2 className="w-4 h-4" />{" "}
                                            2 minutes
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-center text-gray-600">
                                        5-7 days
                                    </td>
                                    <td className="px-6 py-4 text-center text-gray-600">
                                        Same day
                                    </td>
                                </tr>

                                <tr>
                                    <td className="px-6 py-4 text-sm text-gray-900 font-medium">
                                        Documentation
                                    </td>
                                    <td className="px-6 py-4 text-center">
                                        <span className="inline-flex items-center gap-1 text-green-700 font-bold">
                                            <CheckCircle2 className="w-4 h-4" />{" "}
                                            UPI only
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-center">
                                        <span className="inline-flex items-center gap-1 text-gray-600">
                                            <XCircle className="w-4 h-4 text-gray-400" />{" "}
                                            ITR, GST
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-center text-gray-600">
                                        None
                                    </td>
                                </tr>

                                <tr className="bg-gray-50">
                                    <td className="px-6 py-4 text-sm text-gray-900 font-medium">
                                        For Non-GST
                                    </td>
                                    <td className="px-6 py-4 text-center">
                                        <span className="inline-flex items-center gap-1 text-green-700 font-bold">
                                            <CheckCircle2 className="w-4 h-4" />{" "}
                                            Yes
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-center">
                                        <span className="inline-flex items-center gap-1 text-gray-600">
                                            <XCircle className="w-4 h-4 text-gray-400" />{" "}
                                            No
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-center">
                                        <span className="inline-flex items-center gap-1 text-emerald-600">
                                            <CheckCircle2 className="w-4 h-4" />{" "}
                                            Yes
                                        </span>
                                    </td>
                                </tr>

                                <tr>
                                    <td className="px-6 py-4 text-sm text-gray-900 font-medium">
                                        Transparency
                                    </td>
                                    <td className="px-6 py-4 text-center">
                                        <span className="inline-flex items-center gap-1 text-green-700 font-bold">
                                            <CheckCircle2 className="w-4 h-4" />{" "}
                                            100%
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-center text-gray-600">
                                        High
                                    </td>
                                    <td className="px-6 py-4 text-center">
                                        <span className="inline-flex items-center gap-1 text-gray-600">
                                            <XCircle className="w-4 h-4 text-gray-400" />{" "}
                                            Low
                                        </span>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    {/* Savings Calculator */}
                    <div className="mt-12 bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-2xl p-8 text-white text-center">
                        <h3 className="text-2xl font-bold mb-4">
                            You Save ₹18,000 Per Year!
                        </h3>
                        <p className="text-white/90 mb-2">On a ₹50,000 loan:</p>
                        <div className="flex items-center justify-center gap-8 text-lg">
                            <div>
                                <p className="opacity-80">Kaash (18%)</p>
                                <p className="text-3xl font-bold">₹9,000</p>
                            </div>
                            <ArrowRight className="w-6 h-6" />
                            <div>
                                <p className="opacity-80">Local Lender (48%)</p>
                                <p className="text-3xl font-bold line-through">
                                    ₹24,000
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Business Model */}
            <section id="business-model" className="py-20 px-4 bg-white">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold text-gray-900 mb-4">
                            Our Business Model
                        </h2>
                        <p className="text-xl text-gray-600">
                            Sustainable, transparent, and scalable
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                        {/* What We Are */}
                        <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-8 border border-blue-200">
                            <div className="w-12 h-12 bg-emerald-500 rounded-xl flex items-center justify-center mb-4">
                                <Shield className="w-6 h-6 text-white" />
                            </div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-4">
                                What We Are
                            </h3>
                            <ul className="space-y-3">
                                <li className="flex items-start gap-2">
                                    <CheckCircle2 className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                                    <span className="text-gray-700">
                                        <strong>
                                            LSP (Lending Service Provider)
                                        </strong>{" "}
                                        - Regulated under RBI Digital Lending
                                        Directions 2025
                                    </span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <CheckCircle2 className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                                    <span className="text-gray-700">
                                        <strong>Tech Platform</strong> - We
                                        don't lend directly, we connect
                                        borrowers with licensed NBFCs
                                    </span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <CheckCircle2 className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                                    <span className="text-gray-700">
                                        <strong>OCEN-Ready</strong> - Built for
                                        India's Open Credit Network (launching
                                        2026)
                                    </span>
                                </li>
                            </ul>
                        </div>

                        {/* Revenue Model */}
                        <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-8 border border-green-200">
                            <div className="w-12 h-12 bg-emerald-600 rounded-xl flex items-center justify-center mb-4">
                                <DollarSign className="w-6 h-6 text-white" />
                            </div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-4">
                                How We Make Money
                            </h3>
                            <ul className="space-y-3">
                                <li className="flex items-start gap-2">
                                    <Percent className="w-5 h-5 text-emerald-600 mt-0.5 flex-shrink-0" />
                                    <span className="text-gray-700">
                                        <strong>Origination Fee:</strong> 1-2%
                                        from partner lenders (B2B model)
                                    </span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <Percent className="w-5 h-5 text-emerald-600 mt-0.5 flex-shrink-0" />
                                    <span className="text-gray-700">
                                        <strong>Example:</strong> ₹1 Cr
                                        disbursed = ₹1-2 Lakh revenue
                                    </span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <Percent className="w-5 h-5 text-emerald-600 mt-0.5 flex-shrink-0" />
                                    <span className="text-gray-700">
                                        <strong>Future:</strong> SaaS for P&L
                                        dashboards (₹99/month)
                                    </span>
                                </li>
                            </ul>
                        </div>
                    </div>

                    {/* Target Market */}
                    <div className="bg-gradient-to-r from-emerald-600 to-emerald-700 rounded-2xl p-8 text-white">
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
                            <div>
                                <Users className="w-8 h-8 mx-auto mb-2" />
                                <p className="text-3xl font-bold mb-1">63M</p>
                                <p className="text-sm opacity-90">
                                    Target Merchants
                                </p>
                            </div>
                            <div>
                                <TrendingUp className="w-8 h-8 mx-auto mb-2" />
                                <p className="text-3xl font-bold mb-1">10K</p>
                                <p className="text-sm opacity-90">
                                    Year 1 Goal
                                </p>
                            </div>
                            <div>
                                <DollarSign className="w-8 h-8 mx-auto mb-2" />
                                <p className="text-3xl font-bold mb-1">
                                    ₹50 Cr
                                </p>
                                <p className="text-sm opacity-90">
                                    Disbursal Target
                                </p>
                            </div>
                            <div>
                                <BarChart3 className="w-8 h-8 mx-auto mb-2" />
                                <p className="text-3xl font-bold mb-1">₹1 Cr</p>
                                <p className="text-sm opacity-90">
                                    Year 1 Revenue
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 px-4 bg-gradient-to-br from-green-600 to-emerald-600">
                <div className="max-w-4xl mx-auto text-center text-white">
                    <h2 className="text-4xl md:text-5xl font-bold mb-6">
                        Ready to Access Affordable Credit?
                    </h2>
                    <p className="text-xl mb-8 opacity-90">
                        Join 63 million micro-merchants turning their UPI data
                        into financial freedom
                    </p>
                    <button
                        onClick={onGetStarted}
                        className="bg-white text-emerald-700 px-10 py-5 rounded-xl font-display font-bold text-xl hover:bg-emerald-50 transition-all inline-flex items-center gap-3 shadow-2xl group"
                    >
                        Start Free Demo
                        <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                    </button>
                    <p className="text-sm mt-4 opacity-75">
                        No credit card required • 2-minute demo • 100% secure
                    </p>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-gray-900 text-gray-400 py-8 px-4">
                <div className="max-w-7xl mx-auto text-center">
                    <p className="text-sm">
                        © 2025 Kaash. Built on India Stack: UPI → Account
                        Aggregator → OCEN
                    </p>
                    <p className="text-xs mt-2">
                        Regulated as LSP under RBI Digital Lending Directions,
                        2025
                    </p>
                </div>
            </footer>
        </div>
    );
};

export default LandingPage;
