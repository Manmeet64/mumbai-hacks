import google.generativeai as genai
from typing import List
from datetime import datetime
import os
import json
from dotenv import load_dotenv

# Load environment variables FIRST
load_dotenv()

# Configure Gemini with API key
genai.configure(api_key=os.getenv("GOOGLE_API_KEY"))

def get_llm():
    """Initialize Gemini model"""
    return genai.GenerativeModel('gemini-2.5-flash')

def classify_single_transaction(merchant: str, amount: float, date: str, tx_type: str) -> dict:
    """Classify transaction using keywords FIRST, AI only for ambiguous cases"""

    # Parse datetime
    try:
        dt = datetime.fromisoformat(date.replace('Z', '+00:00'))
        hour = dt.hour
    except:
        hour = 12

    # Layer 1: Quick keyword check - USE THIS DIRECTLY FOR CLEAR CASES
    merchant_upper = merchant.upper()
    keywords_business = ['DMART', 'WHOLESALE', 'METRO', 'TRADERS', 'SUPPLIER', 'CASH AND CARRY', 'MILK DAIRY', 'TEA TRADERS', 'SUGAR WHOLESALERS']
    keywords_revenue = ['PHONEPE', 'PAYTM', 'BHARATPE', 'UPI-PAYMENT', 'GPAY', 'MERCHANT PAY', 'QR']
    keywords_personal = ['NETFLIX', 'SWIGGY', 'ZOMATO', 'PVR', 'AMAZON', 'JIO', 'CINEMA', 'SCHOOL FEES', 'ELECTRICITY BILL', 'MSEB']

    # IMMEDIATE CLASSIFICATION FOR CLEAR CASES (skip AI)
    if any(kw in merchant_upper for kw in keywords_revenue) and tx_type == 'CR':
        return {
            "category": "BUSINESS_REVENUE",
            "confidence": 90,
            "reasoning": f"{merchant} is a payment gateway. CR transaction indicates customer payment."
        }
    elif any(kw in merchant_upper for kw in keywords_business) and tx_type == 'DR':
        return {
            "category": "BUSINESS_EXPENSE",
            "confidence": 90,
            "reasoning": f"{merchant} is a business supplier. DR transaction indicates inventory/supply purchase."
        }
    elif any(kw in merchant_upper for kw in keywords_personal) and tx_type == 'DR':
        return {
            "category": "PERSONAL_EXPENSE",
            "confidence": 90,
            "reasoning": f"{merchant} is a personal service. DR transaction indicates personal spending."
        }

    # Only ambiguous cases reach here
    initial_hint = "needs AI analysis"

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
{{"category": "BUSINESS_EXPENSE", "confidence": 87, "reasoning": "D-Mart is a wholesale supplier. Morning transaction at 9:30 AM suggests bulk purchase for inventory restocking before store opens."}}
"""

    try:
        model = get_llm()
        response = model.generate_content(classification_prompt)

        # Clean response (remove markdown if present)
        content = response.text.strip()
        if content.startswith('```json'):
            content = content.split('```json')[1].split('```')[0].strip()
        elif content.startswith('```'):
            content = content.split('```')[1].split('```')[0].strip()

        result = json.loads(content)
        return result
    except Exception as e:
        print(f"AI Error for {merchant}: {e}")
        # Fallback to keyword-based classification
        if any(kw in merchant_upper for kw in keywords_revenue):
            return {
                "category": "BUSINESS_REVENUE",
                "confidence": 75,
                "reasoning": f"Keyword-based classification: {merchant} appears to be business revenue (UPI payment)"
            }
        elif any(kw in merchant_upper for kw in keywords_business):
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
                "reasoning": "Could not classify with confidence (AI error fallback)"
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
- TIER_1 (14-16%): Clean P&L, 80%+ business ratio, strong revenue
- TIER_2 (18-22%): Average, 60-80% business ratio, stable revenue
- TIER_3 (24-28%): Weak, <60% business ratio or irregular revenue

We compete with local lenders (36-120% rates), not banks.

DETERMINE:
1. Tier (TIER_1, TIER_2, TIER_3)
2. Interest Rate (14-28%)
3. Loan Amount (2-4x monthly income, max ₹2L)
4. Reasoning (explain why this tier/rate)

RESPOND ONLY WITH VALID JSON:
{{"tier": "TIER_2", "interestRate": 18, "eligibleAmount": 60000, "reasoning": "Average risk profile. Business ratio 65% shows some personal expense mixing. Monthly income ₹10,500 is stable. Loan amount is 6x monthly income."}}
"""

    try:
        model = get_llm()
        response = model.generate_content(risk_prompt)

        # Clean response
        content = response.text.strip()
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
