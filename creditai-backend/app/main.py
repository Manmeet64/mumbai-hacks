from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.models import ClassifyRequest, ClassifyResponse, OCENLoanRequest, OCENResponse
from app.agents import classify_batch_transactions, calculate_risk_score
from app.ocen_agent import generate_ocen_application, simulate_lender_offers
import os
from dotenv import load_dotenv

load_dotenv()

app = FastAPI(
    title="CreditAI Backend (Free Gemini)",
    version="1.0.0",
    description="AI-powered transaction classification using LangChain + Google Gemini"
)

# CORS for React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://localhost:5173",
        "http://localhost:5174"
    ],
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
        "status": "running"
    }

@app.post("/api/classify", response_model=ClassifyResponse)
def classify_transactions(request: ClassifyRequest):
    """
    Classify UPI transactions using FREE Gemini AI

    This endpoint:
    1. Receives transaction data from frontend
    2. Sends each transaction to Gemini for AI classification
    3. Aggregates results and calculates risk profile
    4. Returns classified transactions + loan offer
    """
    # Convert to dict
    transactions_dict = [tx.dict() for tx in request.transactions]

    # Classify with AI
    classified = classify_batch_transactions(transactions_dict)

    # Calculate risk with AI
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
        "model": "gemini-2.5-flash",
        "api_key_configured": api_key_present,
        "endpoints": [
            "POST /api/classify - Classify transactions",
            "POST /api/ocen/apply - Apply for OCEN loan",
            "GET /api/health - Health check"
        ]
    }

@app.post("/api/ocen/apply", response_model=OCENResponse)
def apply_ocen_loan(request: OCENLoanRequest):
    """
    Apply for OCEN loan using classified transactions

    Flow:
    1. Generate OCEN-compliant application with AI
    2. Simulate multiple lender offers with AI
    3. Select best offer based on total cost
    4. Return complete OCEN response

    This demonstrates:
    - AI-powered document generation (OCEN application)
    - AI-powered lender simulation
    - Intelligent offer selection
    """
    # Step 1: Prepare borrower data
    borrower_data = {
        "name": request.borrowerName,
        "mobile": request.borrowerMobile
    }

    # Step 2: Generate OCEN application using AI
    ocen_application = generate_ocen_application(
        borrower_data,
        request.classifiedTransactions,
        request.riskProfile
    )

    # Step 3: Simulate lender offers using AI
    lender_response = simulate_lender_offers(
        ocen_application,
        request.riskProfile
    )

    # Step 4: Return complete response
    return {
        "applicationId": ocen_application.get('applicationId', 'OCEN-2025-0000'),
        "status": "OFFERS_RECEIVED",
        "ocenApplication": ocen_application,
        "offers": lender_response.get('offers', []),
        "bestOffer": lender_response.get('bestOffer', {}),
        "reasoning": lender_response.get('reasoning', 'Best offer selected')
    }
