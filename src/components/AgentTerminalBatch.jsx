import React, { useState, useEffect, useRef } from "react";
import {
    Terminal,
    Cpu,
    TrendingUp,
    CheckCircle,
    AlertCircle,
    WifiOff,
    RefreshCw,
} from "lucide-react";
import { classifyTransaction } from "../utils/classifier";
import { classifyTransactions, checkApiHealth } from "../config/api";
import Navbar from "./Navbar";

const BATCH_SIZE = 10; // Process 10 transactions per batch

const AgentTerminalBatch = ({ transactions, onComplete }) => {
    const [logs, setLogs] = useState([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [classifiedData, setClassifiedData] = useState([]);
    const [allResults, setAllResults] = useState([]);
    const [batchesProcessed, setBatchesProcessed] = useState(false);
    const [apiHealthy, setApiHealthy] = useState(null);
    const [isCheckingHealth, setIsCheckingHealth] = useState(true);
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

    // Check API health on mount
    useEffect(() => {
        const performHealthCheck = async () => {
            addLog("> Initializing AI engine...", "system");
            const result = await checkApiHealth();

            if (result.success) {
                setApiHealthy(true);
                addLog(`✓ AI ready for analysis`, "success");
                addLog("", "divider");
            } else {
                setApiHealthy(false);
                addLog(`> Using offline classification mode`, "warning");
                addLog("", "divider");
            }

            setIsCheckingHealth(false);
        };

        performHealthCheck();
    }, []);

    // Process all transactions in batches first, then display one by one
    useEffect(() => {
        if (!batchesProcessed && transactions.length > 0 && !isCheckingHealth) {
            processBatches();
        }
    }, [transactions, isCheckingHealth]);

    // Display results one by one after batches are processed
    useEffect(() => {
        if (batchesProcessed && currentIndex < allResults.length) {
            const timer = setTimeout(() => {
                displayResult(allResults[currentIndex], currentIndex);
            }, 40); // Fast animation

            return () => clearTimeout(timer);
        } else if (batchesProcessed && currentIndex >= allResults.length) {
            // All displayed, show completion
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
        }
    }, [currentIndex, batchesProcessed, allResults]);

    const addLog = (message, type = "default") => {
        const timestamp = new Date().toLocaleTimeString("en-US", {
            hour12: false,
        });
        setLogs((prev) => [...prev, { message, type, timestamp }]);
    };

    const processBatches = async () => {
        addLog("> INITIATING AI CLASSIFICATION...", "system");
        addLog(
            `> Reading ${transactions.length} transactions from bank statement...`,
            "info"
        );
        addLog("", "divider");

        const totalBatches = Math.ceil(transactions.length / BATCH_SIZE);
        let allClassified = [];

        // Thinking messages
        const thinkingMessages = [
            "Analyzing transaction patterns...",
            "Identifying business vs personal expenses...",
            "Detecting revenue streams...",
            "Calculating merchant categories...",
            "Evaluating expense consistency...",
            "Building financial profile...",
        ];

        let messageIndex = 0;
        const messageInterval = setInterval(() => {
            if (messageIndex < thinkingMessages.length && !batchesProcessed) {
                addLog(`> ${thinkingMessages[messageIndex]}`, "thinking");
                messageIndex++;
            }
        }, 2000); // Show new message every 2 seconds

        for (let i = 0; i < totalBatches; i++) {
            const start = i * BATCH_SIZE;
            const end = Math.min(start + BATCH_SIZE, transactions.length);
            const batch = transactions.slice(start, end);

            try {
                const result = await classifyTransactions(batch);

                if (!result.success) {
                    throw new Error(result.error);
                }

                const data = result.data;
                allClassified = [
                    ...allClassified,
                    ...data.classifiedTransactions,
                ];
            } catch (error) {
                console.error(`Batch ${i + 1} error:`, error);
                if (i === 0) {
                    clearInterval(messageInterval);
                    addLog(`> Processing locally...`, "warning");
                }

                // Fallback to frontend classification for this batch
                const fallbackResults = batch.map((tx) => {
                    const classified = classifyTransaction(tx, allClassified);
                    return {
                        ...tx,
                        classification: classified.category,
                        confidence: classified.confidence,
                        reasoning: classified.reasoning,
                    };
                });
                allClassified = [...allClassified, ...fallbackResults];
            }
        }

        clearInterval(messageInterval);

        addLog("", "divider");
        addLog(`✓ CLASSIFICATION COMPLETE`, "success");
        addLog("> Preparing financial insights...", "system");
        addLog("", "divider");

        setAllResults(allClassified);
        setBatchesProcessed(true);
        setStats((prev) => ({ ...prev, total: transactions.length }));
    };

    const displayResult = (classified, index) => {
        const transaction = transactions[index];
        const { id, merchant, amount, type } = transaction;

        // Display transaction info
        addLog(`> TRANSACTION #${index + 1}/${transactions.length}`, "system");
        addLog(`  MERCHANT: ${merchant}`, "default");
        addLog(
            `  AMOUNT: ₹${amount.toLocaleString()} | TYPE: ${
                type === "DR" ? "DEBIT" : "CREDIT"
            }`,
            "default"
        );

        // Show AI reasoning
        addLog(`  ├─ ${classified.reasoning}`, "reasoning");

        // Classification result
        const category = classified.classification || classified.category;
        let categoryDisplay = "";
        let logType = "success";

        switch (category) {
            case "BUSINESS_REVENUE":
            case "BUSINESS_SALES":
                categoryDisplay = "💰 BUSINESS_REVENUE";
                setStats((prev) => ({ ...prev, business: prev.business + 1 }));
                break;
            case "BUSINESS_EXPENSE":
            case "BUSINESS_INVENTORY":
                categoryDisplay = "📦 BUSINESS_EXPENSE";
                setStats((prev) => ({ ...prev, business: prev.business + 1 }));
                break;
            case "PERSONAL_EXPENSE":
            case "PERSONAL":
                categoryDisplay = "🏠 PERSONAL_EXPENSE";
                setStats((prev) => ({ ...prev, personal: prev.personal + 1 }));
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
        addLog("", "divider");

        // Update state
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
            processed: prev.processed + 1,
        }));

        setCurrentIndex((prev) => prev + 1);
    };

    const getLogClass = (type) => {
        switch (type) {
            case "system":
                return "bg-emerald-50 border border-emerald-200 rounded-lg p-3 mb-2 text-emerald-700 font-medium text-sm";
            case "processing":
                return "bg-blue-50 border border-blue-200 rounded-lg p-3 mb-2 text-blue-700 text-sm flex items-center gap-2";
            case "thinking":
                return "bg-purple-50 border border-purple-200 rounded-lg p-3 mb-2 text-purple-700 text-sm italic flex items-center gap-2";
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
            case "info":
                return "bg-cyan-50 border border-cyan-200 rounded-lg p-3 mb-2 text-cyan-700 text-sm";
            case "divider":
                return "border-t border-gray-200 my-3";
            default:
                return "bg-gray-50 rounded-lg p-2 mb-2 text-gray-700 text-sm";
        }
    };

    return (
        <div className="min-h-screen" style={{ backgroundColor: "#F5F1EB" }}>
            <Navbar phase="SCANNING" />

            <div className="p-4 md:p-8 pt-20">
                {/* Header */}
                <div className="max-w-6xl mx-auto mb-6">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="p-3 bg-primary-500 rounded-xl shadow-lg">
                            <Cpu className="w-6 h-6 md:w-8 md:h-8 text-white" />
                        </div>
                        <div>
                            <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
                                Transaction Analysis
                            </h1>
                            <p className="text-primary-600 text-sm md:text-base font-medium">
                                Building your Financial Passport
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
                                {batchesProcessed
                                    ? "Display Progress"
                                    : "Batch Processing..."}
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
                        <div className="bg-gradient-to-r from-emerald-50 to-teal-50 border-b border-emerald-200 px-4 py-3 flex items-center gap-3">
                            <div className="flex items-center gap-2">
                                <Cpu className="w-4 h-4 text-emerald-600" />
                                <span className="text-sm font-medium text-emerald-900">
                                    AI Transaction Analyzer
                                </span>
                            </div>
                            <div className="flex-1 text-right">
                                <span className="text-xs text-emerald-700 bg-emerald-100 px-2 py-1 rounded-full font-medium">
                                    Processing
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
                                <div className="space-y-2">
                                    <div className="text-emerald-600 font-semibold text-lg">
                                        Kaash - AI CFO Assistant
                                    </div>
                                    <div className="text-gray-600 text-sm">
                                        Intelligent Transaction Classification &
                                        Financial Analysis
                                    </div>
                                    <div className="border-t border-gray-200 my-3"></div>
                                    <div className="text-gray-500 text-sm">
                                        > Starting analysis engine...
                                    </div>
                                    <div className="text-emerald-600 animate-pulse text-sm font-medium">
                                        ✓ Ready to analyze transactions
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
                                    {log.type !== "divider" && (
                                        <span className="text-gray-600 text-xs mr-2">
                                            [{log.timestamp}]
                                        </span>
                                    )}
                                    {log.message}
                                </div>
                            ))}

                            {/* Blinking Cursor */}
                            {!batchesProcessed ||
                            currentIndex < allResults.length ? (
                                <div className="text-emerald-400 animate-pulse mt-2">
                                    ▊
                                </div>
                            ) : null}
                        </div>
                    </div>

                    {/* Helper Text */}
                    <p className="text-center text-gray-600 text-sm mt-4 font-medium">
                        Analyzing {transactions.length} transactions to build
                        your Financial Passport
                    </p>
                </div>
            </div>
        </div>
    );
};

export default AgentTerminalBatch;
