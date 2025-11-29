/** @type {import('tailwindcss').Config} */
export default {
    content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
    theme: {
        extend: {
            colors: {
                primary: {
                    50: "#F0F9F4",
                    100: "#DCF4E3",
                    200: "#BBE9CC",
                    300: "#86D7A6",
                    400: "#4ABA76",
                    500: "#059669", // Darker premium green
                    600: "#047857",
                    700: "#065F46",
                    800: "#064E3B",
                    900: "#022C22",
                    DEFAULT: "#059669",
                },
                dark: {
                    50: "#F8FAFC",
                    100: "#F1F5F9",
                    200: "#E2E8F0",
                    300: "#CBD5E1",
                    400: "#94A3B8",
                    500: "#64748B",
                    600: "#475569",
                    700: "#334155",
                    800: "#1E293B",
                    900: "#0F172A",
                    DEFAULT: "#0F172A",
                },
                gray: {
                    50: "#FAFAFA",
                    100: "#F5F5F5",
                    200: "#E5E5E5",
                    300: "#D4D4D4",
                    400: "#A3A3A3",
                    500: "#737373",
                    600: "#525252",
                    700: "#404040",
                    800: "#262626",
                    900: "#171717",
                    DEFAULT: "#737373",
                },
                terminal: "#0F172A",
                "terminal-text": "#10B981",
            },
            fontFamily: {
                sans: ['"DM Sans"', "system-ui", "sans-serif"],
                display: [
                    '"Neue Montreal"',
                    '"DM Sans"',
                    "system-ui",
                    "sans-serif",
                ],
                mono: ['"JetBrains Mono"', "Monaco", "monospace"],
            },
            animation: {
                "fade-in": "fadeIn 0.5s ease-in-out",
                "slide-up": "slideUp 0.6s ease-out",
            },
            keyframes: {
                fadeIn: {
                    "0%": { opacity: "0" },
                    "100%": { opacity: "1" },
                },
                slideUp: {
                    "0%": { transform: "translateY(20px)", opacity: "0" },
                    "100%": { transform: "translateY(0)", opacity: "1" },
                },
            },
        },
    },
    plugins: [],
};
