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

# OCEN Models
class OCENLoanRequest(BaseModel):
    borrowerName: str
    borrowerMobile: str
    classifiedTransactions: List[dict]
    riskProfile: dict
    loanAmount: int
    loanPurpose: str = "Working Capital"

class OCENLoanOffer(BaseModel):
    lenderName: str
    interestRate: float
    processingFee: float
    tenureMonths: int
    monthlyEmi: int
    totalRepayment: int
    approvalProbability: int

class OCENResponse(BaseModel):
    applicationId: str
    status: str
    ocenApplication: dict
    offers: List[OCENLoanOffer]
    bestOffer: OCENLoanOffer
    reasoning: str
