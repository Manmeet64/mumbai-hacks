// Unified Color Palette & Theme for Kaash
// One consistent design system across all components

export const colors = {
    // Primary Brand Colors
    primary: {
        50: "#F0FDF4",
        100: "#DCFCE7",
        200: "#BBF7D0",
        300: "#86EFAC",
        400: "#4ADE80",
        500: "#22C55E", // Main brand color
        600: "#16A34A",
        700: "#15803D",
        800: "#166534",
        900: "#14532D",
    },

    // Secondary (Blue for fintech trust)
    secondary: {
        50: "#EFF6FF",
        100: "#DBEAFE",
        200: "#BFDBFE",
        300: "#93C5FD",
        400: "#60A5FA",
        500: "#3B82F6",
        600: "#2563EB",
        700: "#1D4ED8",
        800: "#1E40AF",
        900: "#1E3A8A",
    },

    // Neutral (backgrounds, text)
    neutral: {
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
    },

    // Semantic colors
    success: "#22C55E",
    warning: "#F59E0B",
    error: "#EF4444",
    info: "#3B82F6",
};

export const theme = {
    // Background colors
    bg: {
        page: colors.neutral[50],
        card: "#FFFFFF",
        cardHover: colors.neutral[100],
        dark: colors.neutral[900],
        darker: "#0A0F1E",
        gradient: "linear-gradient(135deg, #22C55E 0%, #16A34A 100%)",
        gradientDark: "linear-gradient(135deg, #0F172A 0%, #1E293B 100%)",
    },

    // Text colors
    text: {
        primary: colors.neutral[900],
        secondary: colors.neutral[600],
        tertiary: colors.neutral[400],
        inverse: "#FFFFFF",
        brand: colors.primary[600],
    },

    // Border colors
    border: {
        light: colors.neutral[200],
        medium: colors.neutral[300],
        dark: colors.neutral[700],
        brand: colors.primary[500],
    },

    // Button colors
    button: {
        primary: colors.primary[500],
        primaryHover: colors.primary[600],
        secondary: colors.secondary[500],
        secondaryHover: colors.secondary[600],
    },

    // Chart colors (for data visualization)
    chart: {
        revenue: colors.primary[500],
        expense: colors.error,
        business: colors.secondary[500],
        personal: colors.warning,
        ambiguous: colors.neutral[400],
    },
};

export default theme;
