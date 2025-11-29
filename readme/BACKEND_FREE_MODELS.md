# 🆓 Backend with FREE AI Models (No GPT API Key Needed)

## Quick Start: Google Gemini (100% Free)

### **Step 1: Get Free API Key (2 minutes)**

1. Go to https://makersuite.google.com/app/apikey
2. Click "Create API Key"
3. Copy your key (starts with `AIzaSy...`)

### **Step 2: Install Dependencies**

```bash
cd /Users/manmeetsingh/Desktop
mkdir creditai-backend
cd creditai-backend

python3 -m venv venv
source venv/bin/activate

pip install fastapi uvicorn langchain langchain-google-genai pydantic python-dotenv
```

### **Step 3: Create `.env` File**

```bash
# .env
GOOGLE_API_KEY=AIzaSyC...your-key-here
```

---

## 📝 **Complete Backend Code (Gemini Version)**

### **File: `app/__init__.py`**
```python
# Empty file
```

### **File: `app/models.py`**
```python
from pydantic import BaseModel
from typing import List

class Transaction(BaseModel):
    id: str
    merchant: str
    amount: float
    date: str
    type: str

class ClassifyRequest(BaseModel):
    transactions: List[Transaction]

class ClassifiedTransaction(BaseModel):
    id: str
    merchant: str
    amount: float
    date: str
    type: str
    classification: str
    confidence: int
    reasoning: str

class RiskProfile(BaseModel):
    tier: str
    interestRate: int
    eligibleAmount: int
    reasoning: str

class ClassifyResponse(BaseModel):
    classifiedTransactions: List[ClassifiedTransaction]
    riskProfile: RiskProfile
```

---

### **File: `app/agents.py`** (WITH GEMINI - FREE)

```python
from langchain_google_genai import ChatGoogleGenerativeAI
from langchain.prompts import PromptTemplate
from typing import List
from datetime import datetime
import os
import json

# Initialize FREE Gemini model
llm = ChatGoogleGenerativeAI(
    model="gemini-1.5-flash",  # FREE tier with generous quota
    google_api_key=os.getenv("GOOGLE_API_KEY"),
    temperature=0.3
)

def classify_single_transaction(merchant: str, amount: float, date: str, tx_type: str) -> dict:
    """
    Classify transaction using FREE Google Gemini
    """

    # Parse datetime
    try:
        dt = datetime.fromisoformat(date.replace('Z', '+00:00'))
        hour = dt.hour
    except:
        hour = 12  # Default to noon if parsing fails

    # Layer 1: Quick keyword check
    merchant_upper = merchant.upper()
    keywords_business = ['DMART', 'WHOLESALE', 'METRO', 'TRADERS', 'SUPPLIER']
    keywords_revenue = ['PHONEPE', 'PAYTM', 'BHARATPE', 'UPI-PAYMENT']
    keywords_personal = ['NETFLIX', 'SWIGGY', 'ZOMATO', 'PVR', 'AMAZON']

    if any(kw in merchant_upper for kw in keywords_business):
        initial_hint = "likely business expense"
    elif any(kw in merchant_upper for kw in keywords_revenue):
        initial_hint = "likely business revenue"
    elif any(kw in merchant_upper for kw in keywords_personal):
        initial_hint = "likely personal expense"
    else:
        initial_hint = "needs analysis"

    # Layer 2 & 3: AI reasoning with Gemini
    classification_prompt = f"""You are a financial AI agent for Indian micro-merchants.

TRANSACTION:
- Merchant: {merchant}
- Amount: ₹{amount}
- Time: {hour}:00 ({date})
- Type: {tx_type} (CR=credit received, DR=debit paid)
- Initial hint: {initial_hint}

CLASSIFY AS:
1. BUSINESS_REVENUE - Money from customers (PhonePe, UPI payments)
2. BUSINESS_EXPENSE - Business costs (D-Mart, wholesale, inventory)
3. PERSONAL_EXPENSE - Personal spending (Swiggy, Netflix, entertainment)
4. AMBIGUOUS - Cannot determine

CONSIDER:
- Business hours (6 AM - 11 PM) vs personal time
- Amount (₹500+ = business, ₹50-200 = personal)
- Merchant type (wholesale = business, entertainment = personal)

RESPOND ONLY WITH VALID JSON (no markdown, no extra text):
{{"category": "BUSINESS_EXPENSE", "confidence": 87, "reasoning": "D-Mart is a wholesale supplier. Morning transaction at 9:30 AM suggests bulk purchase..."}}
"""

    try:
        response = llm.invoke(classification_prompt)

        # Clean response (remove markdown if present)
        content = response.content.strip()
        if content.startswith('```json'):
            content = content.split('```json')[1].split('```')[0].strip()
        elif content.startswith('```'):
            content = content.split('```')[1].split('```')[0].strip()

        result = json.loads(content)
        return result
    except Exception as e:
        print(f"AI Error: {e}")
        # Fallback to keyword-based classification
        if any(kw in merchant_upper for kw in keywords_business):
            return {
                "category": "BUSINESS_EXPENSE",
                "confidence": 70,
                "reasoning": f"Keyword-based classification: {merchant} appears to be a business supplier"
            }
        elif any(kw in merchant_upper for kw in keywords_personal):
            return {
                "category": "PERSONAL_EXPENSE",
                "confidence": 70,
                "reasoning": f"Keyword-based classification: {merchant} appears to be personal spending"
            }
        else:
            return {
                "category": "AMBIGUOUS",
                "confidence": 50,
                "reasoning": "Could not classify with confidence"
            }


def classify_batch_transactions(transactions: List[dict]) -> List[dict]:
    """Classify multiple transactions"""
    classified = []

    for tx in transactions:
        result = classify_single_transaction(
            merchant=tx.get("merchant"),
            amount=tx.get("amount"),
            date=tx.get("date"),
            tx_type=tx.get("type")
        )

        classified.append({
            **tx,
            "classification": result["category"],
            "confidence": result["confidence"],
            "reasoning": result["reasoning"]
        })

    return classified


def calculate_risk_score(classified_transactions: List[dict]) -> dict:
    """Calculate credit risk using Gemini AI"""

    # Aggregate metrics
    total_revenue = sum(t["amount"] for t in classified_transactions
                       if t["classification"] == "BUSINESS_REVENUE")
    total_business_expense = sum(t["amount"] for t in classified_transactions
                                if t["classification"] == "BUSINESS_EXPENSE")
    total_personal_expense = sum(t["amount"] for t in classified_transactions
                                if t["classification"] == "PERSONAL_EXPENSE")

    total_expenses = total_business_expense + total_personal_expense
    business_ratio = (total_business_expense / total_expenses * 100) if total_expenses > 0 else 0

    net_income = total_revenue - total_business_expense
    avg_monthly_income = net_income / 6

    # AI risk assessment with Gemini
    risk_prompt = f"""You are a credit risk analyst for Indian micro-merchants (non-GST).

FINANCIALS (6 months):
- Revenue: ₹{total_revenue:,.0f}
- Business Expenses: ₹{total_business_expense:,.0f}
- Personal Expenses: ₹{total_personal_expense:,.0f}
- Business Ratio: {business_ratio:.1f}%
- Net Income: ₹{net_income:,.0f}
- Avg Monthly: ₹{avg_monthly_income:,.0f}

RISK TIERS (realistic for micro-merchants):
- TIER_1 (14-16%): Clean P&L, 80%+ business ratio
- TIER_2 (18-22%): Average, 60-80% business ratio
- TIER_3 (24-28%): Weak, <60% business ratio

We compete with local lenders (36-120% rates), not banks.

DETERMINE:
1. Tier (TIER_1, TIER_2, TIER_3)
2. Interest Rate (14-28%)
3. Loan Amount (2-4x monthly income, max ₹2L)
4. Reasoning

RESPOND ONLY WITH VALID JSON:
{{"tier": "TIER_2", "interestRate": 18, "eligibleAmount": 60000, "reasoning": "Average risk. 65% business ratio. Net ₹10K/month..."}}
"""

    try:
        response = llm.invoke(risk_prompt)

        # Clean response
        content = response.content.strip()
        if content.startswith('```json'):
            content = content.split('```json')[1].split('```')[0].strip()
        elif content.startswith('```'):
            content = content.split('```')[1].split('```')[0].strip()

        return json.loads(content)
    except Exception as e:
        print(f"Risk scoring error: {e}")
        # Fallback calculation
        if business_ratio >= 80:
            tier, rate = "TIER_1", 16
        elif business_ratio >= 60:
            tier, rate = "TIER_2", 18
        else:
            tier, rate = "TIER_3", 24

        eligible = int(avg_monthly_income * 2.5) if avg_monthly_income > 0 else 50000
        eligible = min(eligible, 200000)  # Cap at 2L

        return {
            "tier": tier,
            "interestRate": rate,
            "eligibleAmount": eligible,
            "reasoning": f"{tier}: Business ratio {business_ratio:.0f}%, avg monthly income ₹{avg_monthly_income:,.0f}"
        }
```

---

### **File: `app/main.py`**

```python
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.models import ClassifyRequest, ClassifyResponse
from app.agents import classify_batch_transactions, calculate_risk_score
import os
from dotenv import load_dotenv

load_dotenv()

app = FastAPI(
    title="CreditAI Backend (Free Gemini)",
    version="1.0.0"
)

# CORS for React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:5173", "http://localhost:5174"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def root():
    return {
        "message": "CreditAI Agent Backend API",
        "model": "Google Gemini 1.5 Flash (FREE)",
        "status": "running"
    }

@app.post("/api/classify", response_model=ClassifyResponse)
def classify_transactions(request: ClassifyRequest):
    """
    Classify UPI transactions using FREE Gemini AI
    """
    # Convert to dict
    transactions_dict = [tx.dict() for tx in request.transactions]

    # Classify with AI
    classified = classify_batch_transactions(transactions_dict)

    # Calculate risk
    risk_profile = calculate_risk_score(classified)

    return {
        "classifiedTransactions": classified,
        "riskProfile": risk_profile
    }

@app.get("/api/health")
def health_check():
    api_key_present = bool(os.getenv("GOOGLE_API_KEY"))
    return {
        "status": "healthy",
        "agent": "LangChain + Google Gemini",
        "model": "gemini-1.5-flash",
        "api_key_configured": api_key_present
    }
```

---

## 🧪 **Testing**

### **Start Backend:**
```bash
cd /Users/manmeetsingh/Desktop/creditai-backend
source venv/bin/activate
uvicorn app.main:app --reload --port 8000
```

### **Test API:**
```bash
curl -X POST http://localhost:8000/api/classify \
  -H "Content-Type: application/json" \
  -d '{
    "transactions": [
      {
        "id": "TX001",
        "merchant": "D-MART WHOLESALE",
        "amount": 2500,
        "date": "2025-05-01T09:30:00Z",
        "type": "DR"
      }
    ]
  }'
```

---

## 🚀 **Alternative: Groq (Even Faster)**

If Gemini is slow, use **Groq** (FREE + ultra-fast):

```bash
pip install langchain-groq
```

```python
# app/agents.py
from langchain_groq import ChatGroq

llm = ChatGroq(
    model="llama-3.1-70b-versatile",
    groq_api_key=os.getenv("GROQ_API_KEY"),  # Get from console.groq.com
    temperature=0.3
)
# Everything else stays the same!
```

**Get API key:** https://console.groq.com/keys (instant, no credit card)

---

## 📊 **Gemini vs Groq vs GPT**

| Feature | Gemini Flash | Groq (Llama 3.1) | GPT-3.5 |
|---------|-------------|------------------|---------|
| **Cost** | FREE ✅ | FREE ✅ | $0.50/1M tokens 💰 |
| **Speed** | ~2 sec/request | ~0.5 sec/request ⚡ | ~1 sec/request |
| **Quality** | Excellent 🌟 | Very Good | Excellent 🌟 |
| **Quota** | 1500 req/day | 14,400 req/day | Pay per use |
| **Setup** | 2 min | 5 min | Need credit card |

**For hackathon:** Use **Gemini** (good balance) or **Groq** (fastest).

---

## ✅ **Project Structure**

```
creditai-backend/
├── .env                    # GOOGLE_API_KEY=AIzaSy...
├── app/
│   ├── __init__.py
│   ├── main.py            # FastAPI app with Gemini
│   ├── models.py          # Pydantic models
│   └── agents.py          # Gemini-powered agents
└── venv/
```

---

**You're ready to build with 100% FREE AI models!** 🚀
