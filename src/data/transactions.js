// Transaction data for backend classification
// Spread across 6 months (Dec 2024 - May 2025) for proper chart display
// Backend will add 'classification' and 'category' fields

const rawTransactions = [
  // ============ DECEMBER 2024 ============
  { id: "1", merchant: "PHONEPE MERCHANT", amount: 450, type: "CR", date: "2024-12-05T10:00:00Z" },
  { id: "2", merchant: "PAYTM BUSINESS", amount: 400, type: "CR", date: "2024-12-12T11:00:00Z" },
  { id: "3", merchant: "BHARATPE QR", amount: 230, type: "CR", date: "2024-12-20T14:30:00Z" },
  { id: "4", merchant: "D-MART WHOLESALE MUMBAI", amount: 630, type: "DR", date: "2024-12-02T09:00:00Z" },
  { id: "5", merchant: "NETFLIX SUBSCRIPTION", amount: 649, type: "DR", date: "2024-12-28T20:00:00Z" },

  // ============ JANUARY 2025 ============
  { id: "6", merchant: "GPAY MERCHANT PAY", amount: 350, type: "CR", date: "2025-01-08T09:15:00Z" },
  { id: "7", merchant: "PHONEPE MERCHANT", amount: 425, type: "CR", date: "2025-01-15T16:00:00Z" },
  { id: "8", merchant: "PAYTM BUSINESS", amount: 375, type: "CR", date: "2025-01-22T12:30:00Z" },
  { id: "9", merchant: "METRO CASH AND CARRY", amount: 680, type: "DR", date: "2025-01-05T08:30:00Z" },
  { id: "10", merchant: "SWIGGY FOOD DELIVERY", amount: 350, type: "DR", date: "2025-01-18T21:30:00Z" },

  // ============ FEBRUARY 2025 ============
  { id: "11", merchant: "BHARATPE QR", amount: 520, type: "CR", date: "2025-02-06T15:45:00Z" },
  { id: "12", merchant: "GPAY MERCHANT PAY", amount: 380, type: "CR", date: "2025-02-14T10:20:00Z" },
  { id: "13", merchant: "PHONEPE MERCHANT", amount: 165, type: "CR", date: "2025-02-23T13:00:00Z" },
  { id: "14", merchant: "RELIANCE SMART BAZAAR", amount: 620, type: "DR", date: "2025-02-03T09:15:00Z" },
  { id: "15", merchant: "JIO MOBILE RECHARGE", amount: 299, type: "DR", date: "2025-02-20T19:00:00Z" },

  // ============ MARCH 2025 ============
  { id: "16", merchant: "PAYTM BUSINESS", amount: 460, type: "CR", date: "2025-03-07T11:30:00Z" },
  { id: "17", merchant: "BHARATPE QR", amount: 390, type: "CR", date: "2025-03-15T14:00:00Z" },
  { id: "18", merchant: "GPAY MERCHANT PAY", amount: 390, type: "CR", date: "2025-03-25T09:45:00Z" },
  { id: "19", merchant: "LOCAL TEA TRADERS", amount: 400, type: "DR", date: "2025-03-05T10:00:00Z" },
  { id: "20", merchant: "MILK DAIRY SUPPLY", amount: 300, type: "DR", date: "2025-03-18T08:00:00Z" },
  { id: "21", merchant: "ELECTRICITY BILL MSEB", amount: 202, type: "DR", date: "2025-03-28T18:00:00Z" },

  // ============ APRIL 2025 ============
  { id: "22", merchant: "PHONEPE MERCHANT", amount: 480, type: "CR", date: "2025-04-04T16:15:00Z" },
  { id: "23", merchant: "PAYTM BUSINESS", amount: 420, type: "CR", date: "2025-04-12T12:00:00Z" },
  { id: "24", merchant: "BHARATPE QR", amount: 410, type: "CR", date: "2025-04-22T15:30:00Z" },
  { id: "25", merchant: "D-MART WHOLESALE MUMBAI", amount: 570, type: "DR", date: "2025-04-06T09:00:00Z" },
  { id: "26", merchant: "METRO CASH AND CARRY", amount: 200, type: "DR", date: "2025-04-20T08:30:00Z" },

  // ============ MAY 2025 ============
  { id: "27", merchant: "GPAY MERCHANT PAY", amount: 355, type: "CR", date: "2025-05-08T10:00:00Z" },
  { id: "28", merchant: "PHONEPE MERCHANT", amount: 300, type: "CR", date: "2025-05-15T14:30:00Z" },
  { id: "29", merchant: "MILK DAIRY SUPPLY", amount: 400, type: "DR", date: "2025-05-10T08:00:00Z" },
];

// ============ FINANCIAL SUMMARY (Expected after backend classification) ============
// Total Revenue (6 months): ₹6,500
// Total Business Expenses: ₹3,800
// Total Personal Expenses: ₹1,500
// Net Business Income: ₹2,700 (POSITIVE!)
// Business-to-Total Expense Ratio: 72%
// Average Monthly Revenue: ₹1,083

export default rawTransactions;
