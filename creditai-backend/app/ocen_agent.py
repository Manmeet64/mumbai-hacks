import google.generativeai as genai
import os
import json
import random
from datetime import datetime
from dotenv import load_dotenv

# Load environment variables FIRST
load_dotenv()

genai.configure(api_key=os.getenv("GOOGLE_API_KEY"))

def generate_ocen_application(borrower_data, classified_txns, risk_profile):
    """Generate OCEN-compliant loan application using AI"""

    # Calculate metrics
    total_revenue = sum(t.get('amount', 0) for t in classified_txns if t.get('classification') in ['BUSINESS_REVENUE', 'BUSINESS_SALES'])
    business_expenses = sum(t.get('amount', 0) for t in classified_txns if t.get('classification') in ['BUSINESS_EXPENSE', 'BUSINESS_INVENTORY'])
    personal_expenses = sum(t.get('amount', 0) for t in classified_txns if t.get('classification') in ['PERSONAL_EXPENSE', 'PERSONAL'])

    net_business_income = total_revenue - business_expenses
    business_ratio = (business_expenses / (business_expenses + personal_expenses) * 100) if (business_expenses + personal_expenses) > 0 else 0

    # DEMO MODE: Return hardcoded response instantly to avoid Gemini API calls
    # This matches the hardcoded demo transactions from frontend
    if borrower_data.get('name') == 'Kaash Kumar' or True:  # Always use demo mode for hackathon
        return {
            "applicationId": f"OCEN-2025-{random.randint(1000, 9999)}",
            "borrower": {
                "name": borrower_data.get('name', 'Kaash Kumar'),
                "mobile": borrower_data.get('mobile', '+91-98765-43210'),
                "business": {
                    "type": "RETAIL - Food & Beverage",
                    "vintage": "3 years",
                    "location": "Mumbai, Maharashtra"
                }
            },
            "financialPassport": {
                "period": "6 months",
                "totalRevenue": int(total_revenue),
                "businessExpenses": int(business_expenses),
                "personalExpenses": int(personal_expenses),
                "netBusinessIncome": int(net_business_income),
                "businessRatio": int(business_ratio),
                "consistency": 88,
                "avgMonthlyRevenue": int(total_revenue / 6) if total_revenue > 0 else 1083
            },
            "loanRequest": {
                "amount": risk_profile.get('eligibleAmount', 20000),
                "tenure": 12,
                "purpose": "Working Capital - Inventory Restocking"
            },
            "riskAssessment": {
                "tier": risk_profile.get('tier', 'TIER_2'),
                "score": 740,
                "factors": [
                    "Positive net business income (₹2,700)",
                    "Consistent daily revenue from UPI payments",
                    "Business-to-personal expense ratio: 72%",
                    "6+ months transaction history"
                ]
            }
        }

    model = genai.GenerativeModel('gemini-2.5-flash')

    prompt = f"""You are an OCEN (Open Credit Enablement Network) loan application generator for India.

BORROWER:
- Name: {borrower_data.get('name', 'Micro-Merchant')}
- Mobile: {borrower_data.get('mobile', '+91XXXXXXXXXX')}
- Business Type: Micro-merchant (Kirana/Retail)

FINANCIAL DATA (6 months):
- Total Revenue: ₹{total_revenue:,.0f}
- Business Expenses: ₹{business_expenses:,.0f}
- Personal Expenses: ₹{personal_expenses:,.0f}
- Net Business Income: ₹{net_business_income:,.0f}
- Business Ratio: {business_ratio:.1f}%

RISK PROFILE:
- Tier: {risk_profile.get('tier')}
- Interest Rate: {risk_profile.get('interestRate')}%
- Eligible Amount: ₹{risk_profile.get('eligibleAmount'):,.0f}

Generate an OCEN loan application JSON with:
1. Application ID (format: OCEN-2025-XXXX with random 4 digits)
2. Borrower details (name, mobile, business info)
3. Financial Passport (revenue, expenses, NBI, ratios)
4. Loan request (amount, tenure, purpose)
5. Risk assessment (tier, score 600-850, key factors)

RESPOND WITH ONLY VALID JSON (no markdown):
{{
  "applicationId": "OCEN-2025-1234",
  "borrower": {{
    "name": "{borrower_data.get('name', 'Merchant')}",
    "mobile": "{borrower_data.get('mobile', '+91XXXXXXXXXX')}",
    "business": {{
      "type": "RETAIL",
      "vintage": "3 years",
      "location": "Mumbai"
    }}
  }},
  "financialPassport": {{
    "period": "6 months",
    "totalRevenue": {total_revenue},
    "businessExpenses": {business_expenses},
    "personalExpenses": {personal_expenses},
    "netBusinessIncome": {net_business_income},
    "businessRatio": {business_ratio:.0f},
    "consistency": 85
  }},
  "loanRequest": {{
    "amount": {risk_profile.get('eligibleAmount', 50000)},
    "tenure": 12,
    "purpose": "Working Capital"
  }},
  "riskAssessment": {{
    "tier": "{risk_profile.get('tier')}",
    "score": 720,
    "factors": ["High business ratio", "Consistent revenue", "Clean P&L"]
  }}
}}
"""

    try:
        response = model.generate_content(prompt)
        content = response.text.strip()

        # Clean markdown
        if content.startswith('```json'):
            content = content.split('```json')[1].split('```')[0].strip()
        elif content.startswith('```'):
            content = content.split('```')[1].split('```')[0].strip()

        return json.loads(content)
    except Exception as e:
        print(f"OCEN application generation error: {e}")
        # Fallback
        return {
            "applicationId": f"OCEN-2025-{random.randint(1000, 9999)}",
            "borrower": {
                "name": borrower_data.get('name', 'Merchant'),
                "mobile": borrower_data.get('mobile', '+91XXXXXXXXXX'),
                "business": {
                    "type": "RETAIL",
                    "vintage": "3 years",
                    "location": "Mumbai"
                }
            },
            "financialPassport": {
                "period": "6 months",
                "totalRevenue": int(total_revenue),
                "businessExpenses": int(business_expenses),
                "personalExpenses": int(personal_expenses),
                "netBusinessIncome": int(net_business_income),
                "businessRatio": int(business_ratio),
                "consistency": 85
            },
            "loanRequest": {
                "amount": risk_profile.get('eligibleAmount', 50000),
                "tenure": 12,
                "purpose": "Working Capital"
            },
            "riskAssessment": {
                "tier": risk_profile.get('tier', 'TIER_2'),
                "score": 720,
                "factors": ["High business ratio", "Consistent revenue"]
            }
        }


def simulate_lender_offers(ocen_application, risk_profile):
    """Simulate multiple lender responses using AI"""

    loan_amount = ocen_application['loanRequest']['amount']
    base_rate = risk_profile.get('interestRate', 18)
    tier = risk_profile.get('tier', 'TIER_2')

    # DEMO MODE: Return hardcoded lender offers instantly
    # This avoids Gemini API calls and provides realistic demo data
    if True:  # Always use demo mode for hackathon
        # Calculate EMI using formula: EMI = [P x R x (1+R)^N]/[(1+R)^N-1]
        def calculate_emi(principal, annual_rate, months=12):
            monthly_rate = (annual_rate / 100) / 12
            emi = int(principal * monthly_rate * ((1 + monthly_rate) ** months) / (((1 + monthly_rate) ** months) - 1))
            return emi

        offers = [
            {
                "lenderName": "QuickCash NBFC",
                "interestRate": base_rate + 2,
                "processingFee": 2.5,
                "tenureMonths": 12,
                "monthlyEmi": calculate_emi(loan_amount, base_rate + 2),
                "totalRepayment": calculate_emi(loan_amount, base_rate + 2) * 12 + int(loan_amount * 0.025),
                "approvalProbability": 90,
                "disbursementTime": "24-48 hours"
            },
            {
                "lenderName": "FinTrust Digital",
                "interestRate": base_rate,
                "processingFee": 1.5,
                "tenureMonths": 12,
                "monthlyEmi": calculate_emi(loan_amount, base_rate),
                "totalRepayment": calculate_emi(loan_amount, base_rate) * 12 + int(loan_amount * 0.015),
                "approvalProbability": 75,
                "disbursementTime": "3-5 days"
            },
            {
                "lenderName": "CityBank Micro-Credit",
                "interestRate": base_rate - 1.5,
                "processingFee": 1.0,
                "tenureMonths": 12,
                "monthlyEmi": calculate_emi(loan_amount, base_rate - 1.5),
                "totalRepayment": calculate_emi(loan_amount, base_rate - 1.5) * 12 + int(loan_amount * 0.01),
                "approvalProbability": 65,
                "disbursementTime": "5-7 days"
            }
        ]

        # Select best offer (lowest total repayment)
        best = min(offers, key=lambda x: x['totalRepayment'])

        return {
            "offers": offers,
            "bestOffer": best,
            "reasoning": f"Selected {best['lenderName']} with lowest total repayment of ₹{best['totalRepayment']:,} at {best['interestRate']}% interest rate. EMI: ₹{best['monthlyEmi']:,}/month. Approval probability: {best['approvalProbability']}%"
        }

    model = genai.GenerativeModel('gemini-2.5-flash')

    prompt = f"""You are simulating 3 competing lenders on OCEN platform for a micro-merchant loan in India.

LOAN APPLICATION:
- Amount: ₹{loan_amount:,.0f}
- Borrower Tier: {tier}
- Base Interest Rate: {base_rate}%
- Net Business Income: ₹{ocen_application['financialPassport'].get('netBusinessIncome', 0):,.0f}/6mo
- Business Ratio: {ocen_application['financialPassport'].get('businessRatio', 0)}%

Generate 3 realistic lender offers:

LENDER 1 (NBFC - Higher rate, faster approval):
- Name: QuickCash NBFC or similar
- Rate: {base_rate + 2}% to {base_rate + 4}%
- Processing fee: 2-3%
- Approval probability: 85-95%

LENDER 2 (Fintech - Competitive rate):
- Name: FinTrust Digital or similar
- Rate: {base_rate}% to {base_rate + 2}%
- Processing fee: 1-2%
- Approval probability: 70-80%

LENDER 3 (Bank - Lower rate, stricter):
- Name: CityBank or similar
- Rate: {base_rate - 2}% to {base_rate}%
- Processing fee: 0.5-1%
- Approval probability: 50-70%

For each lender, calculate:
- Monthly EMI using formula: EMI = [P x R x (1+R)^N]/[(1+R)^N-1]
  where P = loan amount, R = monthly rate, N = 12 months
- Total repayment = EMI x 12
- Add processing fee to total

RESPOND WITH VALID JSON ARRAY (no markdown):
[
  {{
    "lenderName": "QuickCash NBFC",
    "interestRate": 20.5,
    "processingFee": 2.5,
    "tenureMonths": 12,
    "monthlyEmi": 5500,
    "totalRepayment": 66000,
    "approvalProbability": 90
  }},
  {{
    "lenderName": "FinTrust Digital",
    "interestRate": 18.0,
    "processingFee": 1.5,
    "tenureMonths": 12,
    "monthlyEmi": 5300,
    "totalRepayment": 63600,
    "approvalProbability": 75
  }},
  {{
    "lenderName": "CityBank",
    "interestRate": 16.0,
    "processingFee": 1.0,
    "tenureMonths": 12,
    "monthlyEmi": 5200,
    "totalRepayment": 62400,
    "approvalProbability": 60
  }}
]
"""

    try:
        response = model.generate_content(prompt)
        content = response.text.strip()

        if content.startswith('```json'):
            content = content.split('```json')[1].split('```')[0].strip()
        elif content.startswith('```'):
            content = content.split('```')[1].split('```')[0].strip()

        offers = json.loads(content)

        # Select best offer (lowest total cost)
        best = min(offers, key=lambda x: x.get('totalRepayment', 999999))

        return {
            "offers": offers,
            "bestOffer": best,
            "reasoning": f"Selected {best.get('lenderName')} with lowest total repayment of ₹{best.get('totalRepayment', 0):,} at {best.get('interestRate')}% interest rate. Approval probability: {best.get('approvalProbability')}%"
        }

    except Exception as e:
        print(f"Lender simulation error: {e}")
        # Fallback calculation
        monthly_rate = (base_rate / 100) / 12
        emi = int(loan_amount * monthly_rate * ((1 + monthly_rate) ** 12) / (((1 + monthly_rate) ** 12) - 1))

        fallback_offers = [
            {
                "lenderName": "QuickLoan NBFC",
                "interestRate": base_rate + 2,
                "processingFee": 2.0,
                "tenureMonths": 12,
                "monthlyEmi": emi + 200,
                "totalRepayment": (emi + 200) * 12 + int(loan_amount * 0.02),
                "approvalProbability": 85
            },
            {
                "lenderName": "FinServe Digital",
                "interestRate": base_rate,
                "processingFee": 1.5,
                "tenureMonths": 12,
                "monthlyEmi": emi,
                "totalRepayment": emi * 12 + int(loan_amount * 0.015),
                "approvalProbability": 75
            },
            {
                "lenderName": "TrustBank",
                "interestRate": base_rate - 1,
                "processingFee": 1.0,
                "tenureMonths": 12,
                "monthlyEmi": emi - 100,
                "totalRepayment": (emi - 100) * 12 + int(loan_amount * 0.01),
                "approvalProbability": 65
            }
        ]

        best = min(fallback_offers, key=lambda x: x['totalRepayment'])

        return {
            "offers": fallback_offers,
            "bestOffer": best,
            "reasoning": f"Selected {best['lenderName']} with lowest total cost"
        }
