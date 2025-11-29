# CreditAI Backend

AI-powered transaction classification using **LangChain + Google Gemini (FREE)**

## 🚀 Quick Start

### 1. Get FREE Gemini API Key (2 minutes)

1. Go to: https://makersuite.google.com/app/apikey
2. Click **"Create API Key"**
3. Copy your key (starts with `AIzaSy...`)

### 2. Configure API Key

Edit `.env` file and paste your key:

```bash
GOOGLE_API_KEY=AIzaSyC...your-actual-key-here
```

### 3. Install Dependencies

```bash
# Activate virtual environment
source venv/bin/activate

# Install packages (already done if setup script was run)
pip install fastapi uvicorn langchain langchain-google-genai pydantic python-dotenv
```

### 4. Run Backend

```bash
# From creditai-backend directory
source venv/bin/activate
uvicorn app.main:app --reload --port 8000
```

You should see:
```
INFO:     Uvicorn running on http://127.0.0.1:8000
INFO:     Application startup complete.
```

### 5. Test Backend

Open new terminal:

```bash
# Health check
curl http://localhost:8000/api/health

# Test classification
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

Expected response:
```json
{
  "classifiedTransactions": [
    {
      "id": "TX001",
      "merchant": "D-MART WHOLESALE",
      "classification": "BUSINESS_EXPENSE",
      "confidence": 89,
      "reasoning": "D-Mart is a wholesale supplier. ₹2,500 at 9:30 AM suggests bulk inventory purchase..."
    }
  ],
  "riskProfile": {
    "tier": "TIER_2",
    "interestRate": 18,
    "eligibleAmount": 60000,
    "reasoning": "..."
  }
}
```

## 📁 Project Structure

```
creditai-backend/
├── app/
│   ├── __init__.py         # Package init
│   ├── main.py             # FastAPI app + endpoints
│   ├── agents.py           # LangChain + Gemini AI logic
│   └── models.py           # Pydantic data models
├── venv/                   # Python virtual environment
├── .env                    # API key (NEVER commit!)
├── .env.example            # Template for .env
└── README.md               # This file
```

## 🔧 API Endpoints

### `GET /`
Returns API info and status

### `GET /api/health`
Health check - verifies API key is configured

### `POST /api/classify`
Classifies transactions using Gemini AI

**Request:**
```json
{
  "transactions": [
    {
      "id": "TX001",
      "merchant": "D-MART",
      "amount": 2500,
      "date": "2025-05-01T09:30:00Z",
      "type": "DR"
    }
  ]
}
```

**Response:**
```json
{
  "classifiedTransactions": [...],
  "riskProfile": {...}
}
```

## 🤖 How It Works

1. **Frontend** sends transaction to `/api/classify`
2. **FastAPI** receives request in `main.py`
3. **agents.py** sends transaction to **Gemini AI** with classification prompt
4. **Gemini** analyzes and returns category + reasoning
5. **agents.py** aggregates all transactions and calculates risk score with AI
6. **Backend** returns classified data + loan offer to frontend

## 🎯 Tech Stack

- **FastAPI** - Modern Python web framework
- **LangChain** - AI agent orchestration
- **Google Gemini 1.5 Flash** - FREE AI model
- **Pydantic** - Data validation
- **Uvicorn** - ASGI server

## 🚨 Troubleshooting

### "GOOGLE_API_KEY not found"
Check `.env` file exists with correct key format

### "Module not found" errors
Activate venv: `source venv/bin/activate`

### CORS errors in browser
Check `allow_origins` in `app/main.py` includes your frontend URL

### Slow responses
Gemini Free tier has rate limits (1500 req/day). Process in batches or use Groq.

## 📚 Next Steps

1. ✅ Get API key and test backend
2. ✅ Update frontend to call backend (see AgentTerminal.jsx)
3. ✅ Test full integration (frontend + backend)
4. 🎯 Demo at hackathon!

---

**Built with:** FastAPI + LangChain + Google Gemini (FREE)
