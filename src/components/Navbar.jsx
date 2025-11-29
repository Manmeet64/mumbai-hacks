import React from "react";
import { Menu, X } from "lucide-react";
import { theme } from "../utils/theme";

const Navbar = ({ transparent = false, phase, user, onGetStarted }) => {
    const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
    const [showUserMenu, setShowUserMenu] = React.useState(false);
    const [isScrolled, setIsScrolled] = React.useState(false);

    const isLanding = phase === "LANDING" || phase === "ONBOARDING";

    // Handle scroll detection for landing page navbar
    React.useEffect(() => {
        if (!isLanding || !transparent) return;

        const handleScroll = () => {
            const scrollTop = window.scrollY;
            setIsScrolled(scrollTop > 50);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, [isLanding, transparent]);

    // Close user menu on outside click
    React.useEffect(() => {
        const handleClickOutside = (event) => {
            if (showUserMenu && !event.target.closest(".user-menu-container")) {
                setShowUserMenu(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () =>
            document.removeEventListener("mousedown", handleClickOutside);
    }, [showUserMenu]);

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-out ${
                transparent && !isScrolled
                    ? "bg-transparent"
                    : "bg-white shadow-lg border-b border-gray-100"
            }`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <div className="flex items-center gap-2">
                        <img
                            src="/kaash2.jpeg"
                            alt="Kaash Logo"
                            className="w-10 h-10 rounded-xl object-cover"
                        />
                        <span
                            className={`text-xl font-bold ${
                                transparent && !isScrolled
                                    ? "text-white"
                                    : "text-gray-900"
                            }`}
                        >
                            Kaash
                        </span>
                    </div>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center gap-8">
                        {isLanding && (
                            <>
                                <a
                                    href="#home"
                                    className={`text-sm font-medium hover:opacity-80 transition-opacity ${
                                        transparent && !isScrolled
                                            ? "text-white"
                                            : "text-gray-700"
                                    }`}
                                >
                                    Home
                                </a>
                                <a
                                    href="#ai-demo"
                                    className={`text-sm font-medium hover:opacity-80 transition-opacity ${
                                        transparent && !isScrolled
                                            ? "text-white"
                                            : "text-gray-700"
                                    }`}
                                >
                                    AI Demo
                                </a>
                                <a
                                    href="#how-it-works"
                                    className={`text-sm font-medium hover:opacity-80 transition-opacity ${
                                        transparent && !isScrolled
                                            ? "text-white"
                                            : "text-gray-700"
                                    }`}
                                >
                                    How It Works
                                </a>
                                <a
                                    href="#comparison"
                                    className={`text-sm font-medium hover:opacity-80 transition-opacity ${
                                        transparent && !isScrolled
                                            ? "text-white"
                                            : "text-gray-700"
                                    }`}
                                >
                                    Compare
                                </a>
                            </>
                        )}
                        {user ? (
                            <div className="relative user-menu-container">
                                <button
                                    onClick={() =>
                                        setShowUserMenu(!showUserMenu)
                                    }
                                    className={`p-2 rounded-xl transition-all duration-500 flex items-center gap-2 ${
                                        transparent && !isScrolled
                                            ? "bg-white/10 hover:bg-white/20"
                                            : "bg-gray-100 hover:bg-gray-200"
                                    }`}
                                >
                                    <div
                                        className={`w-8 h-8 rounded-xl flex items-center justify-center ${
                                            transparent && !isScrolled
                                                ? "bg-white/20"
                                                : "bg-emerald-500"
                                        }`}
                                    >
                                        <span
                                            className={`text-sm font-bold ${
                                                transparent && !isScrolled
                                                    ? "text-white"
                                                    : "text-white"
                                            }`}
                                        >
                                            {user.name
                                                ? user.name
                                                      .charAt(0)
                                                      .toUpperCase()
                                                : user.phone?.slice(-1) || "U"}
                                        </span>
                                    </div>
                                </button>

                                {showUserMenu && (
                                    <div className="absolute right-0 top-full mt-2 w-64 bg-white rounded-xl shadow-lg border border-gray-200 p-4 z-50">
                                        <div className="text-sm text-gray-600 mb-2">
                                            Consent Status
                                        </div>
                                        <div className="text-xs text-green-600 bg-green-50 px-3 py-2 rounded-lg">
                                            ✅ Financial data consent approved
                                        </div>
                                        <div className="text-xs text-gray-500 mt-2">
                                            Valid until: Nov 29, 2026
                                        </div>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <button
                                onClick={onGetStarted}
                                className={`px-4 py-2 rounded-lg font-semibold transition-all duration-500 ${
                                    transparent && !isScrolled
                                        ? "bg-white text-emerald-700 hover:bg-gray-50"
                                        : "bg-emerald-500 text-white hover:bg-emerald-600"
                                }`}
                            >
                                Get Started
                            </button>
                        )}
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    >
                        {mobileMenuOpen ? (
                            <X
                                className={
                                    transparent && !isScrolled
                                        ? "text-white"
                                        : "text-gray-900"
                                }
                                size={24}
                            />
                        ) : (
                            <Menu
                                className={
                                    transparent && !isScrolled
                                        ? "text-white"
                                        : "text-gray-900"
                                }
                                size={24}
                            />
                        )}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {mobileMenuOpen && (
                <div className="md:hidden bg-white border-t border-gray-200">
                    <div className="px-4 py-4 space-y-3">
                        {isLanding && (
                            <>
                                <a
                                    href="#home"
                                    className="block text-gray-700 font-medium"
                                >
                                    Home
                                </a>
                                <a
                                    href="#ai-demo"
                                    className="block text-gray-700 font-medium"
                                >
                                    AI Demo
                                </a>
                                <a
                                    href="#how-it-works"
                                    className="block text-gray-700 font-medium"
                                >
                                    How It Works
                                </a>
                                <a
                                    href="#comparison"
                                    className="block text-gray-700 font-medium"
                                >
                                    Compare
                                </a>
                            </>
                        )}
                        <button
                            onClick={onGetStarted}
                            className="w-full bg-emerald-500 text-white px-4 py-2 rounded-lg font-semibold"
                        >
                            Get Started
                        </button>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
