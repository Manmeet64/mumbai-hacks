from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from mangum import Mangum
import sys
import os

# Add parent directory to path so we can import app modules
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from app.models import ClassifyRequest, ClassifyResponse, OCENLoanRequest, OCENResponse
from app.agents import classify_batch_transactions, calculate_risk_score
from app.ocen_agent import generate_ocen_application, simulate_lender_offers

app = FastAPI(
    title="CreditAI Backend (Vercel Serverless)",
    version="1.0.0",
    description="AI-powered transaction classification using Google Gemini"
)

# CORS for frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, specify your frontend domain
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def root():
    return {
        "message": "CreditAI Agent Backend API",
        "model": "Google Gemini 1.5 Flash (FREE)",
        "framework": "LangChain",
        "status": "running",
        "deployment": "Vercel Serverless"
    }

@app.post("/api/classify", response_model=ClassifyResponse)
def classify_transactions(request: ClassifyRequest):
    """
    Classify UPI transactions using FREE Gemini AI
    """
    transactions_dict = [tx.dict() for tx in request.transactions]
    classified = classify_batch_transactions(transactions_dict)
    risk_profile = calculate_risk_score(classified)

    return {
        "classifiedTransactions": classified,
        "riskProfile": risk_profile
    }

@app.get("/api/health")
def health_check():
    """Check if backend and Gemini API are configured correctly"""
    api_key_present = bool(os.getenv("GOOGLE_API_KEY"))

    return {
        "status": "healthy",
        "agent": "Google Gemini",
        "model": "gemini-pro",
        "api_key_configured": api_key_present,
        "deployment": "Vercel Serverless"
    }

@app.post("/api/ocen/apply", response_model=OCENResponse)
def apply_ocen_loan(request: OCENLoanRequest):
    """
    Apply for OCEN loan using classified transactions
    """
    borrower_data = {
        "name": request.borrowerName,
        "mobile": request.borrowerMobile
    }

    ocen_application = generate_ocen_application(
        borrower_data,
        request.classifiedTransactions,
        request.riskProfile
    )

    lender_response = simulate_lender_offers(
        ocen_application,
        request.riskProfile
    )

    return {
        "applicationId": ocen_application.get('applicationId', 'OCEN-2025-0000'),
        "status": "OFFERS_RECEIVED",
        "ocenApplication": ocen_application,
        "offers": lender_response.get('offers', []),
        "bestOffer": lender_response.get('bestOffer', {}),
        "reasoning": lender_response.get('reasoning', 'Best offer selected')
    }

# Mangum handler for Vercel
handler = Mangum(app)
