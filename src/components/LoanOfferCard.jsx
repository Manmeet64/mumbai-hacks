import React, { useState, useEffect } from "react";
import {
    Terminal,
    CheckCircle,
    Sparkles,
    ArrowRight,
    Shield,
    Clock,
    TrendingDown,
} from "lucide-react";

const LoanOfferCard = ({ riskProfile, onAccept }) => {
    const [stage, setStage] = useState("CONNECTING"); // CONNECTING -> NEGOTIATING -> OFFER -> ACCEPTED
    const [logs, setLogs] = useState([]);
    const [showCard, setShowCard] = useState(false);

    const { interestRate, eligibleAmount, tier } = riskProfile;

    // Calculate savings vs informal lender (48%)
    const informalRate = 48;
    const annualSaving = ((informalRate - interestRate) / 100) * eligibleAmount;
    const monthlyEMI = Math.round(
        (eligibleAmount *
            (interestRate / 100 / 12) *
            Math.pow(1 + interestRate / 100 / 12, 12)) /
            (Math.pow(1 + interestRate / 100 / 12, 12) - 1)
    );

    useEffect(() => {
        // Simulate OCEN handshake sequence
        const sequence = [
            {
                delay: 500,
                message: "> INITIATING OCEN HANDSHAKE...",
                type: "system",
            },
            {
                delay: 1000,
                message: "> CONNECTING TO OPEN CREDIT NETWORK...",
                type: "processing",
            },
            {
                delay: 1500,
                message: "✓ CONNECTED TO NETWORK (PILOT MODE)",
                type: "success",
            },
            {
                delay: 2000,
                message: "> BROADCASTING P&L TO PARTNER LENDERS...",
                type: "processing",
            },
            {
                delay: 2500,
                message: "  ├─ BharatPe: EVALUATING...",
                type: "dim",
            },
            {
                delay: 3000,
                message: "  ├─ Kinara Capital: EVALUATING...",
                type: "dim",
            },
            {
                delay: 3500,
                message: "  ├─ Axis Bank: EVALUATING...",
                type: "dim",
            },
            { delay: 4000, message: "", type: "divider" },
            {
                delay: 4200,
                message: "> RISK TIER CONFIRMED: " + tier,
                type: "success",
            },
            {
                delay: 4700,
                message: "> NEGOTIATING INTEREST RATE...",
                type: "processing",
            },
            { delay: 5200, message: "  ├─ Base Rate: 20.0%", type: "dim" },
            {
                delay: 5700,
                message: "  ├─ Sales Consistency Bonus: -1.0%",
                type: "bonus",
            },
            {
                delay: 6200,
                message: "  ├─ Business Ratio Bonus: -1.0%",
                type: "bonus",
            },
            {
                delay: 6700,
                message: "  ├─ FINAL RATE: " + interestRate + "%",
                type: "highlight",
            },
            { delay: 7200, message: "", type: "divider" },
            {
                delay: 7400,
                message: "✓ OFFER RECEIVED FROM BHARATPE",
                type: "success",
            },
            {
                delay: 7900,
                message: `> AMOUNT: ₹${eligibleAmount.toLocaleString()}`,
                type: "highlight",
            },
            {
                delay: 8400,
                message: `> INTEREST RATE: ${interestRate}% p.a.`,
                type: "highlight",
            },
            { delay: 8900, message: "> PROCESSING...", type: "processing" },
        ];

        sequence.forEach(({ delay, message, type }) => {
            setTimeout(() => {
                setLogs((prev) => [...prev, { message, type }]);
                if (delay >= 8900) {
                    setStage("OFFER");
                    setTimeout(() => setShowCard(true), 300);
                }
            }, delay);
        });
    }, [tier, interestRate, eligibleAmount]);

    const getLogClass = (type) => {
        const baseClass = "py-0.5 px-2 text-sm terminal-font leading-relaxed";
        switch (type) {
            case "system":
                return `${baseClass} text-emerald-400 font-semibold`;
            case "processing":
                return `${baseClass} text-emerald-300`;
            case "success":
                return `${baseClass} text-emerald-400 font-medium`;
            case "dim":
                return `${baseClass} text-gray-500 text-xs`;
            case "bonus":
                return `${baseClass} text-emerald-200 text-xs`;
            case "highlight":
                return `${baseClass} text-white font-semibold`;
            case "divider":
                return "border-t border-gray-700 my-1";
            default:
                return `${baseClass} text-gray-300`;
        }
    };

    const handleAccept = () => {
        setStage("ACCEPTED");
        setTimeout(() => {
            onAccept();
        }, 2000);
    };

    return (
        <div className="min-h-screen bg-gray-900">
            <div className="p-4 md:p-8">
                <div className="max-w-6xl mx-auto">
                    {/* Header */}
                    <div className="mb-6">
                        <div className="flex items-center gap-3 mb-2">
                            <div className="p-2 bg-emerald-500/10 rounded-lg">
                                <Terminal className="w-6 h-6 md:w-8 md:h-8 text-emerald-400" />
                            </div>
                            <div>
                                <h1 className="text-2xl md:text-3xl font-bold text-white">
                                    OCEN Protocol
                                </h1>
                                <p className="text-gray-400 text-sm md:text-base">
                                    Open Credit Enablement Network
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Terminal Window */}
                    <div className="bg-terminal border border-emerald-500/30 rounded-lg shadow-2xl shadow-emerald-500/20 overflow-hidden mb-6">
                        {/* Terminal Header */}
                        <div className="bg-slate-800 border-b border-slate-700 px-4 py-2 flex items-center gap-2">
                            <div className="flex gap-1.5">
                                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                                <div className="w-3 h-3 rounded-full bg-green-500"></div>
                            </div>
                            <span className="text-xs text-gray-400 ml-3 terminal-font">
                                ocen-client@network:~
                            </span>
                        </div>

                        {/* Terminal Body */}
                        <div className="terminal-font h-[40vh] overflow-y-auto p-4 bg-terminal">
                            {/* Boot Message */}
                            <div className="space-y-1 mb-4">
                                <div className="text-emerald-400">
                                    ╔══════════════════════════════════════════════════════════╗
                                </div>
                                <div className="text-emerald-400">
                                    ║ OCEN CLIENT v2.0 - Open Credit Protocol ║
                                </div>
                                <div className="text-emerald-400">
                                    ║ Status: PILOT MODE (Network Launch: Q2
                                    2026) ║
                                </div>
                                <div className="text-emerald-400">
                                    ╚══════════════════════════════════════════════════════════╝
                                </div>
                                <div className="border-t border-gray-700 my-2"></div>
                            </div>

                            {/* Dynamic Logs */}
                            {logs.map((log, index) => (
                                <div
                                    key={index}
                                    className={getLogClass(log.type)}
                                >
                                    {log.message}
                                </div>
                            ))}

                            {/* Blinking Cursor */}
                            {stage !== "OFFER" && stage !== "ACCEPTED" && (
                                <div className="text-emerald-400 animate-pulse mt-2">
                                    ▊
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Loan Offer Card */}
                    {showCard && (
                        <div
                            className={`transition-all duration-500 ${
                                showCard
                                    ? "opacity-100 translate-y-0"
                                    : "opacity-0 translate-y-4"
                            }`}
                        >
                            <div className="bg-gradient-to-br from-white to-gray-50 rounded-2xl shadow-2xl overflow-hidden border-2 border-emerald-500/20">
                                {/* Card Header */}
                                <div className="bg-gradient-to-r from-emerald-500 to-emerald-600 p-6 text-white">
                                    <div className="flex items-center justify-between mb-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
                                                <CheckCircle className="w-7 h-7 text-emerald-500" />
                                            </div>
                                            <div>
                                                <p className="text-sm opacity-90">
                                                    Pre-Approved By
                                                </p>
                                                <p className="text-2xl font-bold">
                                                    BharatPe
                                                </p>
                                            </div>
                                        </div>
                                        <div className="px-4 py-2 bg-white/20 rounded-full">
                                            <Sparkles className="w-6 h-6" />
                                        </div>
                                    </div>
                                    <p className="text-sm opacity-90">
                                        Powered by OCEN Network
                                    </p>
                                </div>

                                {/* Card Body */}
                                <div className="p-6 md:p-8">
                                    {/* Loan Amount */}
                                    <div className="mb-8 text-center">
                                        <p className="text-gray-600 text-sm mb-2">
                                            Loan Amount
                                        </p>
                                        <p className="text-5xl md:text-6xl font-bold text-gray-900 mb-2">
                                            ₹{eligibleAmount.toLocaleString()}
                                        </p>
                                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-50 rounded-full">
                                            <Shield className="w-4 h-4 text-emerald-600" />
                                            <span className="text-sm font-semibold text-emerald-700">
                                                Instant Approval
                                            </span>
                                        </div>
                                    </div>

                                    {/* Loan Details Grid */}
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                                        <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-xl p-4 border border-emerald-200">
                                            <div className="flex items-center gap-2 mb-2">
                                                <TrendingDown className="w-4 h-4 text-emerald-600" />
                                                <p className="text-xs text-emerald-600 font-semibold uppercase">
                                                    Interest Rate
                                                </p>
                                            </div>
                                            <p className="text-3xl font-bold text-emerald-900">
                                                {interestRate}%
                                            </p>
                                            <p className="text-xs text-emerald-700 mt-1">
                                                per annum
                                            </p>
                                        </div>

                                        <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-4 border border-gray-200">
                                            <div className="flex items-center gap-2 mb-2">
                                                <Clock className="w-4 h-4 text-purple-600" />
                                                <p className="text-xs text-purple-600 font-semibold uppercase">
                                                    Tenure
                                                </p>
                                            </div>
                                            <p className="text-3xl font-bold text-purple-900">
                                                12
                                            </p>
                                            <p className="text-xs text-purple-700 mt-1">
                                                months
                                            </p>
                                        </div>

                                        <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-xl p-4 border border-emerald-200">
                                            <div className="flex items-center gap-2 mb-2">
                                                <TrendingDown className="w-4 h-4 text-emerald-600" />
                                                <p className="text-xs text-emerald-600 font-semibold uppercase">
                                                    Monthly EMI
                                                </p>
                                            </div>
                                            <p className="text-3xl font-bold text-green-900">
                                                ₹{monthlyEMI.toLocaleString()}
                                            </p>
                                            <p className="text-xs text-green-700 mt-1">
                                                approx.
                                            </p>
                                        </div>
                                    </div>

                                    {/* Savings Highlight */}
                                    <div className="bg-gradient-to-r from-emerald-50 to-emerald-100 border-2 border-emerald-200 rounded-xl p-6 mb-8">
                                        <div className="flex items-start gap-3">
                                            <div className="p-2 bg-yellow-100 rounded-lg mt-1">
                                                <Sparkles className="w-5 h-5 text-yellow-600" />
                                            </div>
                                            <div className="flex-1">
                                                <p className="font-semibold text-gray-900 mb-1">
                                                    You Save Big!
                                                </p>
                                                <p className="text-sm text-gray-700">
                                                    Save{" "}
                                                    <span className="font-bold text-orange-600">
                                                        ₹
                                                        {annualSaving.toLocaleString()}
                                                    </span>{" "}
                                                    per year compared to local
                                                    moneylenders ({informalRate}
                                                    % interest)
                                                </p>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Action Buttons */}
                                    {stage !== "ACCEPTED" ? (
                                        <div className="flex flex-col sm:flex-row gap-4">
                                            <button
                                                onClick={handleAccept}
                                                className="flex-1 bg-gradient-to-r from-primary to-green-500 text-white font-semibold py-4 px-6 rounded-xl hover:shadow-lg transition-all flex items-center justify-center gap-2 text-lg"
                                            >
                                                Accept Offer
                                                <ArrowRight className="w-5 h-5" />
                                            </button>
                                            <button className="sm:w-32 bg-gray-100 text-gray-700 font-semibold py-4 px-6 rounded-xl hover:bg-gray-200 transition-colors">
                                                Decline
                                            </button>
                                        </div>
                                    ) : (
                                        <div className="bg-gradient-to-r from-emerald-500 to-emerald-600 text-white rounded-xl p-6 text-center">
                                            <CheckCircle className="w-12 h-12 mx-auto mb-3" />
                                            <p className="text-2xl font-bold mb-2">
                                                Loan Approved!
                                            </p>
                                            <p className="text-sm opacity-90">
                                                ₹
                                                {eligibleAmount.toLocaleString()}{" "}
                                                will be disbursed to your
                                                account in 24 hours
                                            </p>
                                        </div>
                                    )}

                                    {/* Fine Print */}
                                    <div className="mt-6 pt-6 border-t border-gray-200">
                                        <p className="text-xs text-gray-500 text-center">
                                            * Subject to final KYC verification
                                            • Powered by OCEN Protocol (Pilot
                                            Mode) • Lender: BharatPe •
                                            Processing Fee: ₹
                                            {Math.round(
                                                eligibleAmount * 0.02
                                            ).toLocaleString()}{" "}
                                            (2%)
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Footer Note */}
                    <p className="text-center text-gray-500 text-xs mt-6">
                        This is a simulated OCEN integration. Actual network
                        launch expected Q2 2026.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default LoanOfferCard;
