import React, { useState, useEffect, useRef } from "react";
import {
    Terminal,
    Cpu,
    TrendingUp,
    CheckCircle,
    AlertCircle,
} from "lucide-react";
import { classifyTransaction } from "../utils/classifier";
import Navbar from "./Navbar";

const AgentTerminal = ({ transactions, onComplete }) => {
    const [logs, setLogs] = useState([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [classifiedData, setClassifiedData] = useState([]);
    const [stats, setStats] = useState({
        total: 0,
        processed: 0,
        business: 0,
        personal: 0,
        ambiguous: 0,
    });
    const terminalRef = useRef(null);

    // Auto-scroll to bottom of terminal
    useEffect(() => {
        if (terminalRef.current) {
            terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
        }
    }, [logs]);

    // Process transactions one by one with animation delay
    useEffect(() => {
        if (currentIndex >= transactions.length) {
            // Processing complete
            setTimeout(() => {
                addLog("", "divider");
                addLog("✓ CLASSIFICATION COMPLETE", "success");
                addLog(
                    `Total Transactions Processed: ${stats.processed}`,
                    "info"
                );
                addLog(`Business Transactions: ${stats.business}`, "info");
                addLog(`Personal Transactions: ${stats.personal}`, "info");
                addLog("", "divider");
                addLog("> GENERATING FINANCIAL PASSPORT...", "system");

                setTimeout(() => {
                    onComplete(classifiedData);
                }, 800);
            }, 300);
            return;
        }

        const timer = setTimeout(() => {
            processTransaction(transactions[currentIndex]);
        }, 40); // 40ms delay between transactions (ultra-fast for demo)

        return () => clearTimeout(timer);
    }, [currentIndex, transactions]);

    const addLog = (message, type = "default") => {
        const timestamp = new Date().toLocaleTimeString("en-US", {
            hour12: false,
        });
        setLogs((prev) => [...prev, { message, type, timestamp }]);
    };

    const processTransaction = async (transaction) => {
        const { id, merchant, amount, type } = transaction;

        // Step 1: Loading transaction
        addLog(
            `> LOADING TRANSACTION #${currentIndex + 1}/${transactions.length}`,
            "system"
        );
        addLog(`  ID: ${id}`, "dim");
        addLog(`  MERCHANT: ${merchant}`, "default");
        addLog(
            `  AMOUNT: ₹${amount.toLocaleString()} | TYPE: ${
                type === "DR" ? "DEBIT" : "CREDIT"
            }`,
            "default"
        );

        await new Promise((resolve) => setTimeout(resolve, 40));
        addLog(`> CALLING AI BACKEND...`, "processing");

        try {
            // Step 2: Call backend API for AI classification
            const response = await fetch("http://localhost:8000/api/classify", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ transactions: [transaction] }),
            });

            if (!response.ok) {
                throw new Error(`Backend error: ${response.status}`);
            }

            const data = await response.json();
            const classified = data.classifiedTransactions[0];

            // Step 3: Show AI reasoning
            await new Promise((resolve) => setTimeout(resolve, 40));
            addLog(`  ├─ ${classified.reasoning}`, "reasoning");

            await new Promise((resolve) => setTimeout(resolve, 40));

            // Step 4: Show classification result
            let categoryDisplay = "";
            let logType = "success";

            // Backend returns "classification" not "category"
            const category = classified.classification || classified.category;

            switch (category) {
                case "BUSINESS_REVENUE":
                case "BUSINESS_SALES":
                    categoryDisplay = "💰 BUSINESS_REVENUE";
                    setStats((prev) => ({
                        ...prev,
                        business: prev.business + 1,
                    }));
                    break;
                case "BUSINESS_EXPENSE":
                case "BUSINESS_INVENTORY":
                    categoryDisplay = "📦 BUSINESS_EXPENSE";
                    setStats((prev) => ({
                        ...prev,
                        business: prev.business + 1,
                    }));
                    break;
                case "PERSONAL_EXPENSE":
                case "PERSONAL":
                    categoryDisplay = "🏠 PERSONAL_EXPENSE";
                    setStats((prev) => ({
                        ...prev,
                        personal: prev.personal + 1,
                    }));
                    logType = "warning";
                    break;
                case "AMBIGUOUS":
                    categoryDisplay = "⚠️  AMBIGUOUS";
                    setStats((prev) => ({
                        ...prev,
                        ambiguous: prev.ambiguous + 1,
                    }));
                    logType = "warning";
                    break;
                default:
                    categoryDisplay = "❓ UNKNOWN";
                    logType = "error";
            }

            addLog(`> CLASSIFICATION: ${categoryDisplay}`, logType);
            addLog(`> CONFIDENCE: ${classified.confidence}%`, "dim");
            addLog(`✓ TAGGED & STORED`, "success");
            addLog("", "divider");

            // Update classified data with backend response
            setClassifiedData((prev) => [
                ...prev,
                {
                    ...transaction,
                    category: category,
                    classification: category,
                    confidence: classified.confidence,
                    reasoning: classified.reasoning,
                },
            ]);

            setStats((prev) => ({
                ...prev,
                total: transactions.length,
                processed: prev.processed + 1,
            }));

            // Move to next transaction
            setCurrentIndex((prev) => prev + 1);
        } catch (error) {
            console.error("Backend API error:", error);
            addLog(
                `> ERROR: Backend unavailable, using fallback classification`,
                "error"
            );

            // Fallback to frontend classification if backend is down
            const classified = classifyTransaction(transaction, classifiedData);
            addLog(`  ├─ ${classified.reasoning}`, "reasoning");

            const category = classified.category;
            let categoryDisplay = "";
            let logType = "success";

            switch (category) {
                case "BUSINESS_SALES":
                    categoryDisplay = "💰 BUSINESS_SALES";
                    setStats((prev) => ({
                        ...prev,
                        business: prev.business + 1,
                    }));
                    break;
                case "BUSINESS_INVENTORY":
                    categoryDisplay = "📦 BUSINESS_INVENTORY";
                    setStats((prev) => ({
                        ...prev,
                        business: prev.business + 1,
                    }));
                    break;
                case "PERSONAL":
                    categoryDisplay = "🏠 PERSONAL";
                    setStats((prev) => ({
                        ...prev,
                        personal: prev.personal + 1,
                    }));
                    logType = "warning";
                    break;
                default:
                    categoryDisplay = "⚠️  AMBIGUOUS";
                    setStats((prev) => ({
                        ...prev,
                        ambiguous: prev.ambiguous + 1,
                    }));
                    logType = "warning";
            }

            addLog(`> CLASSIFICATION: ${categoryDisplay}`, logType);
            addLog(`> CONFIDENCE: ${classified.confidence}%`, "dim");
            addLog(`✓ TAGGED & STORED`, "success");
            addLog("", "divider");

            setClassifiedData((prev) => [...prev, classified]);
            setStats((prev) => ({
                ...prev,
                total: transactions.length,
                processed: prev.processed + 1,
            }));

            setCurrentIndex((prev) => prev + 1);
        }
    };

    const getLogClass = (type) => {
        switch (type) {
            case "system":
                return "bg-primary-50 border border-primary-200 rounded-lg p-3 mb-2 text-primary-700 font-medium text-sm";
            case "processing":
                return "bg-blue-50 border border-blue-200 rounded-lg p-3 mb-2 text-blue-700 text-sm";
            case "reasoning":
                return "bg-gray-50 border border-gray-200 rounded-lg p-2 mb-2 text-gray-600 text-xs";
            case "success":
                return "bg-green-50 border border-green-200 rounded-lg p-3 mb-2 text-green-700 font-medium text-sm flex items-center gap-2";
            case "warning":
                return "bg-yellow-50 border border-yellow-200 rounded-lg p-3 mb-2 text-yellow-700 text-sm";
            case "error":
                return "bg-red-50 border border-red-200 rounded-lg p-3 mb-2 text-red-700 text-sm";
            case "dim":
                return "text-gray-500 text-xs mb-1 flex items-center gap-2";
            case "divider":
                return "border-t border-gray-200 my-3";
            default:
                return "bg-gray-50 rounded-lg p-2 mb-2 text-gray-700 text-sm";
        }
    };

    return (
        <div className="min-h-screen" style={{ backgroundColor: "#F5F1EB" }}>
            <div className="p-4 md:p-8">
                {/* Header */}
                <div className="max-w-6xl mx-auto mb-6">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="p-3 bg-primary-500 rounded-xl shadow-lg">
                            <Cpu className="w-6 h-6 md:w-8 md:h-8 text-white" />
                        </div>
                        <div>
                            <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
                                Kaash
                            </h1>
                            <p className="text-gray-600 text-sm md:text-base">
                                AI-Powered Transaction Classifier
                            </p>
                        </div>
                    </div>
                </div>

                {/* Stats Dashboard */}
                <div className="max-w-6xl mx-auto mb-6 grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
                    <div className="bg-white border border-gray-200 rounded-lg p-3 md:p-4 shadow-sm">
                        <div className="flex items-center gap-2 mb-1">
                            <Terminal className="w-4 h-4 text-primary-500" />
                            <span className="text-xs text-gray-600">Total</span>
                        </div>
                        <p className="text-xl md:text-2xl font-bold text-gray-900">
                            {stats.total}
                        </p>
                    </div>

                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 md:p-4 shadow-sm">
                        <div className="flex items-center gap-2 mb-1">
                            <TrendingUp className="w-4 h-4 text-blue-600" />
                            <span className="text-xs text-blue-600">
                                Processed
                            </span>
                        </div>
                        <p className="text-xl md:text-2xl font-bold text-blue-700">
                            {stats.processed}
                        </p>
                    </div>

                    <div className="bg-green-50 border border-green-200 rounded-lg p-3 md:p-4 shadow-sm">
                        <div className="flex items-center gap-2 mb-1">
                            <CheckCircle className="w-4 h-4 text-green-600" />
                            <span className="text-xs text-green-600">
                                Business
                            </span>
                        </div>
                        <p className="text-xl md:text-2xl font-bold text-green-700">
                            {stats.business}
                        </p>
                    </div>

                    <div className="bg-gray-50 border border-gray-200 rounded-lg p-3 md:p-4 shadow-sm">
                        <div className="flex items-center gap-2 mb-1">
                            <AlertCircle className="w-4 h-4 text-gray-500" />
                            <span className="text-xs text-gray-600">
                                Personal
                            </span>
                        </div>
                        <p className="text-xl md:text-2xl font-bold text-gray-700">
                            {stats.personal}
                        </p>
                    </div>
                </div>

                {/* Progress Bar */}
                <div className="max-w-6xl mx-auto mb-6">
                    <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
                        <div className="flex justify-between items-center mb-2">
                            <span className="text-sm text-gray-600">
                                Processing Progress
                            </span>
                            <span className="text-sm font-semibold text-primary-600">
                                {Math.round(
                                    (stats.processed / stats.total) * 100
                                ) || 0}
                                %
                            </span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                            <div
                                className="h-full bg-gradient-to-r from-primary-500 to-primary-400 transition-all duration-300 ease-out relative"
                                style={{
                                    width: `${
                                        (stats.processed / stats.total) * 100 ||
                                        0
                                    }%`,
                                }}
                            >
                                <div className="h-full w-full bg-white/30 animate-pulse absolute inset-0"></div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Terminal Window */}
                <div className="max-w-6xl mx-auto">
                    <div className="bg-white border border-gray-200 rounded-lg shadow-xl overflow-hidden">
                        {/* Terminal Header */}
                        <div className="bg-gray-50 border-b border-gray-200 px-4 py-3 flex items-center gap-3">
                            <div className="flex items-center gap-2">
                                <Cpu className="w-4 h-4 text-primary-500" />
                                <span className="text-sm font-medium text-gray-700">
                                    AI Classification Engine
                                </span>
                            </div>
                            <div className="flex-1 text-right">
                                <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
                                    Processing...
                                </span>
                            </div>
                        </div>

                        {/* Terminal Body */}
                        <div
                            ref={terminalRef}
                            className="h-[50vh] md:h-[60vh] overflow-y-auto p-6 bg-white"
                        >
                            {/* Initial Boot Sequence */}
                            {logs.length === 0 && (
                                <div className="space-y-3">
                                    <div className="bg-primary-50 border border-primary-200 rounded-lg p-4">
                                        <div className="flex items-center gap-3 mb-2">
                                            <div className="w-2 h-2 bg-primary-500 rounded-full animate-pulse"></div>
                                            <span className="text-sm font-medium text-primary-700">
                                                Kaash v1.0.0
                                            </span>
                                        </div>
                                        <p className="text-sm text-gray-600">
                                            AI-Powered Transaction
                                            Classification Engine
                                        </p>
                                    </div>

                                    <div className="space-y-2 text-sm text-gray-600">
                                        <div className="flex items-center gap-2">
                                            <div className="w-1.5 h-1.5 bg-gray-400 rounded-full"></div>
                                            <span>
                                                Initializing classification
                                                engine...
                                            </span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <div className="w-1.5 h-1.5 bg-gray-400 rounded-full"></div>
                                            <span>
                                                Loading transaction stream...
                                            </span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <div className="w-1.5 h-1.5 bg-primary-500 rounded-full animate-pulse"></div>
                                            <span className="text-primary-600 font-medium">
                                                System Ready
                                            </span>
                                        </div>
                                    </div>

                                    <div className="border-t border-gray-200 my-3"></div>
                                </div>
                            )}

                            {/* Dynamic Logs */}
                            {logs.map((log, index) => (
                                <div
                                    key={index}
                                    className={getLogClass(log.type)}
                                >
                                    {log.type === "success" && (
                                        <CheckCircle className="w-4 h-4 text-green-500" />
                                    )}
                                    {log.type === "processing" && (
                                        <div className="w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                                    )}
                                    {log.type === "dim" && (
                                        <div className="w-1.5 h-1.5 bg-gray-400 rounded-full"></div>
                                    )}
                                    <div className="flex-1">
                                        {log.type !== "divider" && (
                                            <span className="text-gray-500 text-xs mr-2">
                                                [{log.timestamp}]
                                            </span>
                                        )}
                                        {log.message}
                                    </div>
                                </div>
                            ))}

                            {/* Processing Indicator */}
                            {currentIndex < transactions.length && (
                                <div className="flex items-center gap-2 text-primary-600 mt-4">
                                    <div className="w-2 h-2 bg-primary-500 rounded-full animate-pulse"></div>
                                    <span className="text-sm">
                                        Processing...
                                    </span>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Helper Text */}
                    <p className="text-center text-gray-600 text-sm mt-6 bg-white rounded-lg p-3 border border-gray-200">
                        🧠 Watching AI analyze {transactions.length}{" "}
                        transactions in real-time
                    </p>
                </div>
            </div>
        </div>
    );
};

export default AgentTerminal;
