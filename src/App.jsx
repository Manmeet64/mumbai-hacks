import React, { useState } from "react";
import { CheckCircle2, ArrowRight } from "lucide-react";
import Onboarding from "./components/Onboarding";
import AgentTerminal from "./components/AgentTerminal";
import AgentTerminalBatch from "./components/AgentTerminalBatch";
import Dashboard from "./components/Dashboard";
import LoanOfferCard from "./components/LoanOfferCard";
import LandingPage from "./components/LandingPage";
import AppLayout from "./components/AppLayout";
import rawTransactions from "./data/transactions";
import { calculateRiskScore } from "./utils/classifier";

function App() {
    const [phase, setPhase] = useState("LANDING"); // LANDING → ONBOARDING → SCANNING → DASHBOARD → LOAN_OFFER → SUCCESS
    const [classifiedData, setClassifiedData] = useState([]);
    const [riskProfile, setRiskProfile] = useState(null);
    const [user, setUser] = useState(null);

    const handleOnboardingComplete = (userData) => {
        setUser(userData);
        setPhase("SCANNING");
    };

    const handleTryDemo = () => {
        setPhase("ONBOARDING");
    };

    const handleDirectDemo = () => {
        // Skip onboarding and go directly to terminal
        setUser({ phone: "9876543210", name: "Demo User" });
        setPhase("SCANNING");
    };

    const handleOnboardingStart = () => {
        setPhase("SCANNING");
    };

    const handleScanComplete = (data) => {
        setClassifiedData(data);
        const profile = calculateRiskScore(data);
        setRiskProfile(profile);
        setTimeout(() => {
            setPhase("DASHBOARD");
        }, 1500);
    };

    const handleApplyLoan = () => {
        setPhase("LOAN_OFFER");
    };

    const handleLoanAccept = () => {
        setPhase("SUCCESS");
        // Redirect to landing page after 3 seconds
        setTimeout(() => {
            setPhase("LANDING");
        }, 3000);
    };

    const handleLogout = () => {
        setUser(null);
        setPhase("ONBOARDING");
        setClassifiedData([]);
        setRiskProfile(null);
    };

    const handlePhaseChange = (newPhase) => {
        setPhase(newPhase);
    };

    // PHASE 0: ONBOARDING
    if (phase === "ONBOARDING") {
        return (
            <AppLayout showSidebar={false} user={user}>
                <Onboarding onComplete={handleOnboardingComplete} />
            </AppLayout>
        );
    }

    // PHASE 1: LANDING PAGE
    if (phase === "LANDING") {
        return (
            <AppLayout showSidebar={false} user={user}>
                <LandingPage
                    onGetStarted={handleTryDemo}
                    onDirectDemo={handleDirectDemo}
                    user={user}
                />
            </AppLayout>
        );
    }

    // PHASE 2: SCANNING (Agent Terminal with Batch Processing)
    if (phase === "SCANNING") {
        return (
            <AppLayout showSidebar={false}>
                <AgentTerminalBatch
                    transactions={rawTransactions}
                    onComplete={handleScanComplete}
                />
            </AppLayout>
        );
    }

    // PHASE 3: DASHBOARD
    if (phase === "DASHBOARD") {
        return (
            <AppLayout
                user={user}
                currentPhase={phase}
                onPhaseChange={handlePhaseChange}
                onLogout={handleLogout}
            >
                <Dashboard
                    classifiedData={classifiedData}
                    onApplyLoan={handleApplyLoan}
                />
            </AppLayout>
        );
    }

    // PHASE 4: LOAN OFFER
    if (phase === "LOAN_OFFER") {
        return (
            <AppLayout
                user={user}
                currentPhase={phase}
                onPhaseChange={handlePhaseChange}
                onLogout={handleLogout}
            >
                <LoanOfferCard
                    riskProfile={riskProfile}
                    classifiedData={classifiedData}
                    user={user}
                    onAccept={handleLoanAccept}
                />
            </AppLayout>
        );
    }

    // PHASE 5: SUCCESS
    if (phase === "SUCCESS") {
        return (
            <AppLayout
                user={user}
                currentPhase={phase}
                onPhaseChange={handlePhaseChange}
                onLogout={handleLogout}
            >
                <div className="min-h-screen bg-gradient-to-br from-emerald-500 via-emerald-600 to-emerald-700 flex items-center justify-center p-4">
                    <div className="max-w-2xl w-full text-center">
                        {/* Success Animation */}
                        <div className="inline-flex items-center justify-center w-32 h-32 bg-white rounded-full mb-8 shadow-2xl animate-bounce">
                            <CheckCircle2 className="w-20 h-20 text-emerald-500" />
                        </div>

                        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
                            Loan Approved! 🎉
                        </h1>
                        <p className="text-xl text-white/90 mb-8">
                            ₹{riskProfile.eligibleAmount.toLocaleString()} will
                            be disbursed to your account within 24 hours
                        </p>

                        <div className="bg-white rounded-2xl p-8 mb-6 shadow-2xl">
                            <h2 className="text-2xl font-bold text-gray-900 mb-6">
                                What Just Happened?
                            </h2>

                            <div className="space-y-4 text-left">
                                <div className="flex items-start gap-3">
                                    <div className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0">
                                        <span className="text-emerald-600 font-bold">
                                            1
                                        </span>
                                    </div>
                                    <div>
                                        <p className="font-semibold text-gray-900">
                                            AI Classified 180 Transactions
                                        </p>
                                        <p className="text-sm text-gray-600">
                                            Separated ₹
                                            {riskProfile.metrics.businessExpenses.toLocaleString()}{" "}
                                            business from ₹
                                            {riskProfile.metrics.personalExpenses.toLocaleString()}{" "}
                                            personal
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-3">
                                    <div className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0">
                                        <span className="text-emerald-600 font-bold">
                                            2
                                        </span>
                                    </div>
                                    <div>
                                        <p className="font-semibold text-gray-900">
                                            Generated Financial Passport
                                        </p>
                                        <p className="text-sm text-gray-600">
                                            Net Business Income: ₹
                                            {riskProfile.metrics.netBusinessIncome.toLocaleString()}
                                            /6 months
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-3">
                                    <div className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0">
                                        <span className="text-emerald-600 font-bold">
                                            3
                                        </span>
                                    </div>
                                    <div>
                                        <p className="font-semibold text-gray-900">
                                            OCEN Negotiated Best Rate
                                        </p>
                                        <p className="text-sm text-gray-600">
                                            {riskProfile.interestRate}% (vs 48%
                                            from local lender)
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-3">
                                    <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0">
                                        <span className="text-gray-600 font-bold">
                                            4
                                        </span>
                                    </div>
                                    <div>
                                        <p className="font-semibold text-gray-900">
                                            You Save Money
                                        </p>
                                        <p className="text-sm text-gray-600">
                                            ₹
                                            {Math.round(
                                                ((48 -
                                                    riskProfile.interestRate) /
                                                    100) *
                                                    riskProfile.eligibleAmount
                                            ).toLocaleString()}{" "}
                                            saved per year!
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <button
                            onClick={() => window.location.reload()}
                            className="bg-white text-emerald-700 font-semibold py-4 px-8 rounded-xl hover:bg-emerald-50 transition-colors"
                        >
                            Start Over (Demo Reset)
                        </button>

                        <p className="text-white/70 text-sm mt-6">
                            This is a high-fidelity simulation. Actual lending
                            requires KYC verification.
                        </p>
                    </div>
                </div>
            </AppLayout>
        );
    }

    return null;
}

export default App;
