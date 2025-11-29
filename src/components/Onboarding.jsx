import React, { useState, useEffect } from "react";
import {
    Smartphone,
    Shield,
    CheckCircle2,
    ArrowRight,
    Lock,
    FileText,
} from "lucide-react";

const Onboarding = ({ onComplete }) => {
    const [screen, setScreen] = useState("MOBILE"); // MOBILE → OTP → CONSENT
    const [mobile, setMobile] = useState("");
    const [otp, setOtp] = useState(["", "", "", ""]);
    const [isVerifying, setIsVerifying] = useState(false);
    const [showToast, setShowToast] = useState(false);
    const [phoneError, setPhoneError] = useState("");

    // Phone validation function
    const validatePhone = (phone) => {
        const phoneRegex = /^[6-9]\d{9}$/;
        if (!phone) {
            return "Mobile number is required";
        }
        if (phone.length !== 10) {
            return "Mobile number must be 10 digits";
        }
        if (!phoneRegex.test(phone)) {
            return "Please enter a valid mobile number";
        }
        return "";
    };

    // Auto-fill OTP when screen changes
    useEffect(() => {
        if (screen === "OTP") {
            setTimeout(() => {
                setOtp(["4", "8", "1", "2"]);
                setShowToast(true);
                setTimeout(() => setShowToast(false), 2000);
            }, 800);
        }
    }, [screen]);

    const handleMobileSubmit = (e) => {
        e.preventDefault();
        const error = validatePhone(mobile);
        if (error) {
            setPhoneError(error);
            return;
        }
        if (mobile.length === 10) {
            setScreen("OTP");
        }
    };

    const handleOTPVerify = () => {
        setIsVerifying(true);
        setTimeout(() => {
            setIsVerifying(false);
            setScreen("CONSENT");
        }, 1500);
    };

    const handleConsentAccept = () => {
        setTimeout(() => {
            const userData = {
                mobile: mobile,
                name: "Kaash Kumar", // Demo user
                joinedAt: new Date().toISOString(),
            };
            onComplete(userData);
        }, 800);
    };

    // SCREEN 1: Mobile Number Input
    if (screen === "MOBILE") {
        return (
            <div
                className="min-h-screen flex items-center justify-center p-4"
                style={{ backgroundColor: "#F5F1EB" }}
            >
                <div className="max-w-md w-full">
                    {/* Logo */}
                    <div className="text-center mb-8">
                        <img
                            src="/kaash2.jpeg"
                            alt="Kaash Logo"
                            className="w-20 h-20 rounded-3xl mb-6 shadow-xl mx-auto object-cover"
                        />
                        <h1 className="text-4xl font-display font-bold text-dark-900 mb-2 tracking-tight">
                            Kaash
                        </h1>
                        <p className="text-dark-600 font-medium">
                            AI-Powered CFO for Micro-Merchants
                        </p>
                    </div>

                    {/* Main Card */}
                    <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100">
                        {/* Hinglish Tagline */}
                        <div className="text-center mb-8">
                            <h2 className="text-xl font-display font-semibold text-gray-700 mb-4">
                                Get instant business loans without collateral
                            </h2>
                        </div>

                        {/* Mobile Input */}
                        <form
                            onSubmit={handleMobileSubmit}
                            className="space-y-6"
                        >
                            <div>
                                <label className="block text-gray-600 text-sm font-medium mb-3">
                                    Mobile Number
                                </label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
                                        <Smartphone className="w-5 h-5 text-gray-400" />
                                    </div>
                                    <div className="absolute inset-y-0 left-12 flex items-center pointer-events-none">
                                        <span className="text-gray-600 font-medium">
                                            +91
                                        </span>
                                    </div>
                                    <input
                                        type="tel"
                                        maxLength="10"
                                        value={mobile}
                                        onChange={(e) => {
                                            const value =
                                                e.target.value.replace(
                                                    /\D/g,
                                                    ""
                                                );
                                            setMobile(value);
                                            if (phoneError) {
                                                setPhoneError("");
                                            }
                                        }}
                                        onBlur={() => {
                                            const error = validatePhone(mobile);
                                            setPhoneError(error);
                                        }}
                                        className="w-full border border-gray-200 rounded-xl pl-24 pr-4 py-4 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all text-lg font-medium tracking-wide bg-white"
                                        style={{ color: "#000000" }}
                                        placeholder="9876543210"
                                    />
                                </div>
                                {phoneError && (
                                    <p className="mt-2 text-sm text-red-600">
                                        {phoneError}
                                    </p>
                                )}
                            </div>

                            <button
                                type="submit"
                                disabled={
                                    mobile.length !== 10 ||
                                    phoneError ||
                                    validatePhone(mobile)
                                }
                                className="w-full bg-dark-900 disabled:bg-gray-300 text-white font-medium py-5 px-6 rounded-2xl hover:bg-dark-800 disabled:cursor-not-allowed transition-all duration-200 flex items-center justify-center gap-2 text-lg group"
                            >
                                Get Started
                                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </button>
                        </form>

                        {/* Trust Indicators */}
                        <div className="mt-8 pt-6 border-t border-gray-100">
                            <div className="flex items-center justify-center gap-6 text-xs text-gray-500">
                                <div className="flex items-center gap-1">
                                    <Lock className="w-4 h-4" />
                                    <span>Bank-grade security</span>
                                </div>
                                <div className="flex items-center gap-1">
                                    <Shield className="w-4 h-4" />
                                    <span>RBI approved</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Footer Stats */}
                    <div className="mt-6 grid grid-cols-3 gap-4 text-center">
                        <div className="bg-white border border-gray-100 rounded-xl p-3 shadow-sm">
                            <p className="text-gray-900 font-bold text-lg">
                                18%
                            </p>
                            <p className="text-gray-500 text-xs">
                                Interest Rate
                            </p>
                        </div>
                        <div className="bg-white border border-gray-100 rounded-xl p-3 shadow-sm">
                            <p className="text-gray-900 font-bold text-lg">
                                2 min
                            </p>
                            <p className="text-gray-500 text-xs">Approval</p>
                        </div>
                        <div className="bg-white border border-gray-100 rounded-xl p-3 shadow-sm">
                            <p className="text-gray-900 font-bold text-lg">
                                ₹5L
                            </p>
                            <p className="text-gray-500 text-xs">Max Loan</p>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    // SCREEN 2: OTP Verification
    if (screen === "OTP") {
        return (
            <div
                className="min-h-screen flex items-center justify-center p-4"
                style={{ backgroundColor: "#F5F1EB" }}
            >
                {/* Truecaller Toast */}
                {showToast && (
                    <div className="fixed top-6 right-6 bg-emerald-500 text-white px-6 py-3 rounded-xl shadow-2xl flex items-center gap-2 animate-bounce z-50">
                        <CheckCircle2 className="w-5 h-5" />
                        <span className="font-medium">
                            Verified via Truecaller
                        </span>
                    </div>
                )}

                <div className="max-w-md w-full">
                    {/* Logo */}
                    <div className="text-center mb-8">
                        <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl mb-4 shadow-xl">
                            <Shield className="w-8 h-8 text-white" />
                        </div>
                        <h1 className="text-3xl font-display font-bold text-gray-900 mb-2">
                            Verify Your Number
                        </h1>
                        <p className="text-gray-500 text-sm">
                            OTP sent to +91 {mobile.slice(0, 5)}***
                            {mobile.slice(8)}
                        </p>
                    </div>

                    {/* Main Card */}
                    <div className="bg-white rounded-3xl p-8 shadow-lg border border-gray-100">
                        <div className="space-y-6">
                            <div>
                                <label className="block text-gray-600 text-sm font-medium mb-4 text-center">
                                    Enter 4-Digit OTP
                                </label>
                                <div className="flex gap-3 justify-center">
                                    {otp.map((digit, index) => (
                                        <input
                                            key={index}
                                            type="text"
                                            maxLength="1"
                                            value={digit}
                                            readOnly
                                            className="w-16 h-16 bg-white border border-gray-200 rounded-xl text-center text-2xl font-bold focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                                            style={{ color: "#000000" }}
                                        />
                                    ))}
                                </div>
                            </div>

                            <button
                                onClick={handleOTPVerify}
                                disabled={
                                    otp.join("").length !== 4 || isVerifying
                                }
                                className="w-full bg-gradient-to-r from-primary-500 to-primary-600 text-white font-semibold py-4 px-6 rounded-xl hover:shadow-lg hover:shadow-primary-500/50 disabled:opacity-50 transition-all flex items-center justify-center gap-2"
                            >
                                {isVerifying ? (
                                    <>
                                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                                        Verifying...
                                    </>
                                ) : (
                                    <>
                                        Verify OTP
                                        <CheckCircle2 className="w-5 h-5" />
                                    </>
                                )}
                            </button>

                            <div className="text-center">
                                <button className="text-gray-500 text-sm hover:text-emerald-500 transition-colors">
                                    Didn't receive? Resend OTP
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    // SCREEN 3: Account Aggregator Consent
    if (screen === "CONSENT") {
        return (
            <div
                className="min-h-screen flex items-center justify-center p-4"
                style={{ backgroundColor: "#F5F1EB" }}
            >
                <div className="max-w-lg w-full">
                    {/* Logo */}
                    <div className="text-center mb-8">
                        <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl mb-4 shadow-xl">
                            <FileText className="w-8 h-8 text-white" />
                        </div>
                        <h1 className="text-3xl font-display font-bold text-gray-900 mb-2">
                            Financial Data Consent
                        </h1>
                        <p className="text-gray-500 text-sm">
                            Powered by Account Aggregator Framework
                        </p>
                    </div>

                    {/* Main Card */}
                    <div className="bg-white rounded-3xl p-8 shadow-lg border border-gray-100">
                        {/* Official AA Header */}
                        <div className="bg-gradient-to-r from-blue-600/20 to-purple-600/20 border border-blue-500/30 rounded-xl p-4 mb-6">
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 bg-emerald-500 rounded-xl flex items-center justify-center">
                                    <Shield className="w-6 h-6 text-white" />
                                </div>
                                <div>
                                    <p className="text-emerald-900 font-semibold">
                                        Sahamati Account Aggregator
                                    </p>
                                    <p className="text-emerald-700 text-xs">
                                        RBI Licensed • ISO 27001 Certified
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Consent Details */}
                        <div className="space-y-4 mb-6">
                            <div className="bg-white border border-gray-200 rounded-xl p-4">
                                <p className="text-gray-500 text-xs mb-2">
                                    Data Requested
                                </p>
                                <p className="text-gray-900 font-medium">
                                    Bank Statements (Last 6 Months)
                                </p>
                            </div>

                            <div className="bg-white border border-gray-200 rounded-xl p-4">
                                <p className="text-gray-500 text-xs mb-2">
                                    Purpose
                                </p>
                                <p className="text-gray-900 font-medium">
                                    Credit Assessment & Loan Eligibility
                                </p>
                            </div>

                            <div className="grid grid-cols-2 gap-3">
                                <div className="bg-white border border-gray-200 rounded-xl p-4">
                                    <p className="text-gray-500 text-xs mb-1">
                                        Data From
                                    </p>
                                    <p className="text-gray-900 font-medium text-sm">
                                        Your Bank
                                    </p>
                                </div>
                                <div className="bg-white border border-gray-200 rounded-xl p-4">
                                    <p className="text-gray-500 text-xs mb-1">
                                        Shared With
                                    </p>
                                    <p className="text-gray-900 font-medium text-sm">
                                        Kaash LSP
                                    </p>
                                </div>
                            </div>

                            <div className="bg-white border border-gray-200 rounded-xl p-4">
                                <p className="text-gray-500 text-xs mb-2">
                                    Consent Valid Until
                                </p>
                                <p className="text-gray-900 font-medium">
                                    November 29, 2026 (1 year)
                                </p>
                            </div>
                        </div>

                        {/* Security Features */}
                        <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 mb-6">
                            <div className="flex items-start gap-3">
                                <Lock className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                                <div>
                                    <p className="text-yellow-900 text-sm font-medium mb-1">
                                        Your Data Rights
                                    </p>
                                    <ul className="text-yellow-800 text-xs space-y-1">
                                        <li>
                                            • No passwords shared, only
                                            read-only access
                                        </li>
                                        <li>
                                            • Revoke consent anytime from your
                                            bank app
                                        </li>
                                        <li>
                                            • Data encrypted with 256-bit AES
                                            encryption
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>

                        {/* Slide to Confirm Button */}
                        <button
                            onClick={handleConsentAccept}
                            className="w-full bg-gradient-to-r from-primary-500 to-primary-600 text-white font-semibold py-5 px-6 rounded-xl hover:shadow-lg hover:shadow-primary-500/50 transition-all flex items-center justify-center gap-3 group"
                        >
                            <span className="text-lg">
                                Slide to Accept Consent
                            </span>
                            <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
                        </button>

                        <p className="text-center text-gray-500 text-xs mt-4">
                            By accepting, you agree to Kaash's{" "}
                            <span className="text-emerald-500 underline">
                                Terms of Service
                            </span>{" "}
                            and{" "}
                            <span className="text-emerald-500 underline">
                                Privacy Policy
                            </span>
                        </p>
                    </div>

                    {/* Trust Badge */}
                    <div className="mt-6 text-center">
                        <div className="inline-flex items-center gap-2 bg-white border border-gray-200 rounded-full px-4 py-2 shadow-sm">
                            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                            <span className="text-gray-700 text-xs">
                                Trusted by 10,000+ merchants
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return null;
};

export default Onboarding;
