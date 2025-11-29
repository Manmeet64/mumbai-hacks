# Agent Munim: 4-Hour Hackathon Execution Plan

## 🎯 Goal
Build a production-quality agentic AI fintech demo that showcases:
1. Real-time transaction classification AI
2. Financial statement generation
3. OCEN loan simulation
4. Mobile-first, accessible UX

---

## ⏱️ Time-Boxed Phases

### **Phase 1: Foundation (45 minutes)**
**Goal:** Project setup + Core architecture

#### Tasks:
- [x] Create Vite + React + Tailwind project
- [ ] Install dependencies: recharts, lucide-react, framer-motion
- [ ] Setup folder structure (components/, data/, utils/, hooks/)
- [ ] Create base layout with Header component
- [ ] Setup color scheme (fintech blue/green palette)
- [ ] Create responsive grid system

**Deliverable:** Empty app with navigation shell

---

### **Phase 2: Data Layer (30 minutes)**
**Goal:** Synthetic data that tells a compelling story

#### Tasks:
- [ ] Create `data/transactions.js` - 300 realistic UPI transactions over 6 months
  - 60% business (inventory, wholesale, sales)
  - 30% personal (Netflix, school fees, groceries)
  - 10% ambiguous (requires contextual logic)

- [ ] Create `data/merchants.js` - Merchant metadata
  - Business keywords: D-Mart, Metro, Wholesale, Traders, BharatPe
  - Personal keywords: Netflix, Swiggy, PVR, Amazon, Zomato

- [ ] Create `data/lenders.js` - OCEN partner banks
  - BharatPe: 18-22% rates
  - Kinara Capital: 20-24% rates
  - Axis Bank: 16-20% rates (premium tier)

**Sample Transaction Structure:**
```javascript
{
  id: "UPI/2234/12345",
  date: "2025-05-15T09:30:00Z",
  merchant: "D-MART STORE MUMBAI",
  amount: 2500,
  type: "DR", // Debit
  category: null, // To be classified by AI
  confidence: null,
  reasoning: null
}
```

**Deliverable:** 3 JSON files with rich, realistic data

---

### **Phase 3: The AI Brain (60 minutes)**
**Goal:** Build the classification engine (the core "agentic" logic)

#### Tasks:
- [ ] Create `utils/classifier.js` - Multi-layer classification system

**Layer 1: Keyword Matching (Basic)**
```javascript
function classifyByKeyword(merchant) {
  const businessKeywords = ['MART', 'WHOLESALE', 'METRO', 'TRADERS', 'STOCK'];
  const personalKeywords = ['NETFLIX', 'SWIGGY', 'PVR', 'AMAZON PRIME'];
  // Returns: { category, confidence }
}
```

**Layer 2: Contextual Reasoning (Advanced)**
```javascript
function classifyByContext(transaction) {
  const { merchant, amount, time } = transaction;

  // Example: D-Mart logic
  if (merchant.includes('MART')) {
    if (isBusinessHours(time) && amount > 500) {
      return { category: 'BUSINESS_INVENTORY', confidence: 85 };
    }
    if (isNightTime(time) && amount < 200) {
      return { category: 'PERSONAL_GROCERY', confidence: 72 };
    }
  }
}
```

**Layer 3: Pattern Learning (Simulated)**
```javascript
function applyPatternLearning(transactions) {
  // Analyze frequency: If 'Cafe Coffee Day' appears 30 times in mornings
  // near same location -> likely BUSINESS expense (client meetings)
}
```

- [ ] Create `utils/riskEngine.js` - Calculate credit scores
```javascript
function calculateRiskScore(classifiedTransactions) {
  const businessRatio = businessExpenses / totalExpenses;
  const salesConsistency = daysWithSales / totalDays;
  const avgRevenue = totalRevenue / 6; // monthly average

  // Risk tiers
  if (businessRatio > 0.7 && salesConsistency > 0.8) return 'TIER_1'; // 14-16%
  if (businessRatio > 0.5 && salesConsistency > 0.6) return 'TIER_2'; // 18-22%
  return 'TIER_3'; // 24-28%
}
```

**Deliverable:** Working classification engine with test cases

---

### **Phase 4: The Agent Terminal (75 minutes)**
**Goal:** The "wow factor" - Matrix-style AI reasoning display

#### Component Structure:
```jsx
<AgentTerminal
  transactions={rawTransactions}
  onComplete={handleClassificationComplete}
/>
```

#### Features:
1. **Auto-scrolling log stream**
   - Each transaction processed line-by-line
   - Simulated 200ms delay between logs (for effect)

2. **Reasoning Display**
   ```
   [09:23:45] > LOADING TRANSACTION #127/300
   [09:23:45] > MERCHANT: D-MART STORE MUMBAI
   [09:23:45] > AMOUNT: ₹2,500 | TIME: 09:30 AM
   [09:23:46] > ANALYZING CONTEXT...
   [09:23:46]   ├─ Keyword Match: 'MART' (Business Indicator)
   [09:23:46]   ├─ Time Analysis: Business Hours (09:00-18:00)
   [09:23:46]   ├─ Amount Pattern: High Value (>₹1000)
   [09:23:47] > CLASSIFICATION: BUSINESS_INVENTORY
   [09:23:47] > CONFIDENCE: 87%
   [09:23:47] ✓ TAGGED & STORED
   ```

3. **Progress Indicators**
   - Transaction count: 127/300
   - Business vs Personal ratio (real-time update)
   - Confidence score distribution

4. **Visual Polish**
   - Green monospace font (Matrix aesthetic)
   - Dark terminal background
   - Smooth auto-scroll
   - Typing animation effect (optional, if time permits)

**Deliverable:** Interactive terminal component with live classification

---

### **Phase 5: Financial Dashboard (45 minutes)**
**Goal:** Clean P&L visualization with charts

#### Component Structure:
```jsx
<Dashboard
  classifiedData={transactions}
  businessMetrics={metrics}
/>
```

#### Sections:
1. **Summary Cards (Top Row)**
   - Total Revenue: ₹3,24,000
   - Business Expenses: ₹1,89,000
   - Net Business Income: ₹1,35,000
   - Business Ratio: 68%

2. **Monthly Trend Chart** (Recharts LineChart)
   - X-axis: May, Jun, Jul, Aug, Sep, Oct
   - Y-axis: Revenue vs Expenses
   - Shows business growth trajectory

3. **Category Breakdown** (Recharts PieChart)
   - Inventory: 45%
   - Sales: 35%
   - Personal: 20%

4. **Risk Profile Card**
   - Credit Tier: TIER_1
   - Estimated Rate: 18%
   - Eligible Amount: ₹50,000

**Deliverable:** Responsive dashboard with 3 charts

---

### **Phase 6: OCEN Loan Card (30 minutes)**
**Goal:** The "payoff" - show the loan offer

#### Component Structure:
```jsx
<LoanOfferCard
  amount={50000}
  interestRate={18}
  lender="BharatPe"
  tier="TIER_1"
/>
```

#### Design:
- Card with gradient background
- Lender logo (BharatPe, Kinara, Axis)
- Loan details:
  - Pre-Approved Amount: ₹50,000
  - Interest Rate: 18% p.a.
  - Tenure: 12 months
  - Monthly EMI: ₹4,583
- "Accept Offer" CTA button
- Comparison text: "You save ₹18,000 vs local lender (48%)"

**Agent Reasoning Log (Terminal shows):**
```
[09:30:12] > INITIATING OCEN HANDSHAKE...
[09:30:13] > SENDING P&L TO BHARATPE API...
[09:30:14] > RISK TIER: TIER_1 CONFIRMED
[09:30:15] > NEGOTIATING RATE... BASE: 20% → ADJUSTED: 18%
[09:30:16]   ├─ Sales Consistency Bonus: -1.0%
[09:30:16]   ├─ Business Ratio Bonus: -1.0%
[09:30:17] ✓ OFFER RECEIVED: ₹50,000 @ 18%
```

**Deliverable:** Polished loan offer card with animation

---

### **Phase 7: User Flow Integration (30 minutes)**
**Goal:** Connect all phases into a cohesive journey

#### App State Machine:
```javascript
const [phase, setPhase] = useState('ONBOARDING');
// Phases: ONBOARDING → SCANNING → DASHBOARD → OFFER → ACCEPTED
```

#### Screens:
1. **Onboarding** (5s)
   - "Welcome to Agent Munim"
   - "Connect Bank Account" button
   - Simulates AA consent flow

2. **Scanning** (30s auto-play)
   - Agent Terminal in full-screen
   - Auto-progresses to Dashboard when complete

3. **Dashboard** (User can explore)
   - Shows P&L charts
   - "Apply for Loan" button triggers Phase 4

4. **Offer** (10s animation)
   - Terminal shows OCEN negotiation
   - Loan card appears

5. **Success** (Final screen)
   - "Loan Approved! ₹50,000 disbursed to your account"
   - Confetti animation (if time permits)

**Deliverable:** Complete user journey with state management

---

### **Phase 8: Polish & Mobile Optimization (30 minutes)**
**Goal:** Make it hackathon-ready

#### Tasks:
- [ ] Responsive design testing (mobile-first)
- [ ] Add loading states and error handling
- [ ] Optimize animations for low-end devices
- [ ] Add keyboard shortcuts for demo (Space = pause, Enter = skip to next phase)
- [ ] Create README with demo instructions
- [ ] Test on mobile hotspot (simulate low bandwidth)

**Deliverable:** Production-ready demo

---

## 🎨 Design System

### Color Palette
```javascript
{
  primary: '#10B981', // Green (trust, money)
  secondary: '#3B82F6', // Blue (fintech, tech)
  terminal: '#0F172A', // Dark slate (Matrix vibes)
  terminalText: '#10B981', // Green text
  success: '#22C55E',
  warning: '#F59E0B',
  error: '#EF4444',
  neutral: '#64748B'
}
```

### Typography
- **Headers:** font-family: 'Inter', sans-serif (bold)
- **Terminal:** font-family: 'JetBrains Mono', monospace
- **Body:** font-family: 'Inter', sans-serif

---

## 📦 Tech Stack

### Core
- **React 18** (Vite for speed)
- **Tailwind CSS** (rapid styling)
- **Recharts** (charts)
- **Framer Motion** (animations)
- **Lucide React** (icons)

### No Backend Required
- All data is local JSON
- No API calls (instant load, works offline)
- Simulated delays for UX realism

---

## 🚀 Launch Checklist

Before demo:
- [ ] Test on 3 devices (desktop, tablet, mobile)
- [ ] Verify terminal scrolls smoothly
- [ ] Check charts render correctly
- [ ] Ensure loan card displays properly
- [ ] Test "happy path" end-to-end (< 2 minutes)
- [ ] Prepare fallback: Screenshots in case live demo fails

---

## 🎤 Demo Script (2 minutes)

**[0:00-0:15]** "Meet Raju, a chaiwala earning ₹80K/month via UPI. Banks reject him because his transactions mix ₹50K business with ₹30K personal expenses."

**[0:15-0:30]** "Agent Munim is his AI CFO. Watch it connect to his bank and analyze 6 months of UPI data."

**[0:30-1:15]** [Show Terminal] "Our AI doesn't just count money—it reasons. See it classify 'D-Mart at 9 AM' as business inventory, but 'Netflix' as personal. It uses time, amount, and merchant patterns."

**[1:15-1:45]** [Show Dashboard] "The result: A clean P&L showing ₹1.35 Lakh net business income. This is Raju's Financial Passport."

**[1:45-2:00]** [Show Loan Card] "Our AI negotiates with BharatPe via OCEN. Raju gets ₹50K at 18%—half the informal rate. That's ₹18,000 saved per year."

**[2:00]** "Agent Munim: Turning UPI data into affordable credit for 63 million micro-merchants."

---

**Total Estimated Time:** 4 hours 30 minutes (with 30-minute buffer)
**Priority:** If running late, skip Phase 8 polish and focus on Terminal (Phase 4) quality
