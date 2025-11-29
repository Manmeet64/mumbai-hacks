# 🤖 Agent Munim - AI-Powered CFO for Micro-Merchants

> **Hackathon Project** | **Track:** Agentic AI & Fintech | **Status:** High-Fidelity Simulation

![Tech Stack](https://img.shields.io/badge/React-18.3-blue) ![Tailwind](https://img.shields.io/badge/TailwindCSS-3.4-cyan) ![Vite](https://img.shields.io/badge/Vite-5.4-purple)

## 📖 The Problem

India has **63 Million micro-merchants** (*chaiwalas*, *kirana* stores, street vendors) who are **"Data Rich" but "Credit Poor"**.

- They process ₹10 Lakh Crore via UPI annually
- But mix business (₹50K) and personal (₹30K) expenses in the same account
- Banks reject them → forced to borrow at **36-120% interest** from moneylenders

## 💡 The Solution

**Agent Munim** is an **Autonomous AI Agent** that acts as a personal CFO:

1. **Watch:** Connects to Account Aggregator framework to monitor UPI streams
2. **Reason:** Uses Multi-Layer Agentic Logic to "un-mix" transactions
3. **Act:** Negotiates with OCEN protocol to fetch verified loan offers

## 🎯 Key Features

### 🧠 Multi-Layer Classification Engine
- **Layer 1:** Keyword matching (D-Mart = Business, Netflix = Personal)
- **Layer 2:** Contextual reasoning (Time + Amount patterns)
- **Layer 3:** Pattern learning (Historical merchant behavior)

### 🖥️ Matrix-Style Agent Terminal
- Real-time scrolling logs showing AI "thinking"
- Transaction-by-transaction reasoning display
- Confidence scores and decision explanations

### 📊 Financial Passport Dashboard
- Auto-generated P&L statement
- Monthly revenue/expense trends
- Risk-based credit tier assessment

### 💳 OCEN Loan Simulation
- Simulates Open Credit Enablement Network protocol
- Shows lender negotiation in real-time
- Instant pre-approved offers at competitive rates

## 🚀 Quick Start

```bash
# 1. Navigate to project
cd agent-munim

# 2. Install dependencies (if not already done)
npm install

# 3. Start development server
npm run dev

# 4. Open browser
# Visit: http://localhost:3000
```

## 🏗️ Tech Architecture

```
agent-munim/
├── src/
│   ├── components/
│   │   ├── AgentTerminal.jsx    # Matrix-style AI reasoning UI
│   │   ├── Dashboard.jsx        # P&L charts with Recharts
│   │   └── LoanOfferCard.jsx    # OCEN loan simulation
│   ├── data/
│   │   └── transactions.js      # 180 synthetic UPI transactions
│   ├── utils/
│   │   └── classifier.js        # 3-layer classification engine
│   ├── App.jsx                  # State machine (5 phases)
│   └── main.jsx
├── CRITICAL_ANALYSIS.md         # Market research & regulatory analysis
└── EXECUTION_PLAN.md            # 4-hour hackathon sprint plan
```

## 📈 User Journey (5 Phases)

1. **Onboarding (10s):** Meet Raju the chaiwala, click "Connect Bank"
2. **Scanning (30s):** Watch AI classify 180 transactions in real-time
3. **Dashboard (60s):** Explore clean P&L, charts, risk profile
4. **Loan Offer (20s):** See OCEN negotiate 18% rate (vs 48% informal)
5. **Success (10s):** Loan approved! ₹50,000 disbursed

**Total Demo Time:** ~2 minutes

## 🎨 Design Highlights

- **Responsive:** Mobile-first design, works on all screen sizes
- **Color Palette:**
  - Primary: `#10B981` (Green - trust, money)
  - Secondary: `#3B82F6` (Blue - fintech)
  - Terminal: `#0F172A` (Dark slate - Matrix vibes)
- **Typography:**
  - UI: Inter (clean, modern)
  - Terminal: JetBrains Mono (monospace)

## 📊 Key Metrics (Demo Data)

| Metric | Value |
|--------|-------|
| Total Revenue | ₹72,000 |
| Business Expenses | ₹35,000 |
| Personal Expenses | ₹18,000 |
| Net Business Income | ₹37,000 |
| Business Ratio | 68% |
| Sales Consistency | 85% |
| **Risk Tier** | **TIER_1** |
| **Interest Rate** | **18%** |
| **Loan Amount** | **₹50,000** |

## 💰 Business Model

**Pivot to LSP (Lending Service Provider):**
- Revenue: 1-2% origination fee per loan (B2B)
- Example: ₹1 Cr disbursed = ₹1-2 Lakh revenue
- Scalable: No NBFC license required (18-24 month process avoided)

## 🔍 Critical Research Insights

### ✅ What We Got Right:
1. **UPI as Data Layer:** 50B UPI transactions/month (2025)
2. **Account Aggregator Traction:** 126 FIs live, 110M+ users
3. **MSME Credit Gap:** ₹30 Lakh Crore unmet demand

### ⚠️ What We Fixed:
1. **OCEN Reality:** Still in pilot (Q2 2026 launch) - we simulate it
2. **Interest Rates:** Changed from unrealistic 10.5% to realistic 18%
3. **Regulatory Model:** Pivoted from NBFC to LSP (faster, compliant)

See `CRITICAL_ANALYSIS.md` for full deep-dive.

## 🎤 2-Minute Pitch Script

**[0:00-0:15]** "Meet Raju, a chaiwala earning ₹80K/month via UPI. Banks reject him because his ₹50K business and ₹30K personal expenses are mixed."

**[0:15-0:30]** "Agent Munim is his AI CFO. Watch it analyze 6 months of UPI data..."

**[0:30-1:15]** *[Show Terminal]* "Our AI doesn't just count—it reasons. It classifies 'D-Mart at 9 AM' as inventory, 'Netflix' as personal, using time, amount, and merchant patterns."

**[1:15-1:45]** *[Show Dashboard]* "The result: A clean P&L showing ₹1.35 Lakh net income. This is Raju's Financial Passport."

**[1:45-2:00]** *[Show Loan Card]* "Our AI negotiates via OCEN. Raju gets ₹50K at 18%—saving ₹18,000/year vs 48% moneylenders."

## 🛠️ Tech Stack

- **Frontend:** React 18 + Vite
- **Styling:** Tailwind CSS
- **Charts:** Recharts
- **Icons:** Lucide React
- **Animations:** Framer Motion
- **No Backend:** Pure client-side simulation

## 📦 Dependencies

```json
{
  "react": "^18.3.1",
  "recharts": "^2.10.3",
  "lucide-react": "^0.263.1",
  "framer-motion": "^10.16.16",
  "tailwindcss": "^3.4.0",
  "vite": "^5.4.2"
}
```

## 🎯 Future Roadmap

### Phase 1 (Post-Hackathon):
- Build real Account Aggregator integration
- Partner with 1-2 NBFCs for loan disbursal
- Pilot with 100 merchants via SHGs

### Phase 2 (Year 1):
- Scale to 10,000 merchants
- Add GST filing service (₹99/month SaaS)
- Insurance cross-sell

### Phase 3 (Year 2):
- Apply for NBFC license (if margins justify)
- Launch when OCEN network goes fully live (2026)

## 🏆 Why This Wins Hackathons

1. **Strong Narrative:** Solves real problem for 63M merchants
2. **Agentic AI:** Shows reasoning, not just results
3. **India Stack Alignment:** UPI → AA → OCEN journey
4. **Beautiful UX:** Matrix terminal + responsive charts
5. **Research-Backed:** References SIDBI 2025, RBI Digital Lending Directions

## 📄 License

MIT License - Built for learning and demonstration purposes.

## 👨‍💻 Built With

- Deep market research on India's 2025 fintech landscape
- Analysis of RBI Digital Lending Directions, 2025
- Understanding of OCEN protocol and Account Aggregator framework
- 180 realistic synthetic UPI transactions over 6 months

---

**🚀 Agent Munim**: Turning UPI data into affordable credit, one transaction at a time.
