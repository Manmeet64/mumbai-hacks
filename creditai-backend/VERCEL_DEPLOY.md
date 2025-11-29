# 🚀 Deploy CreditAI Backend to Vercel (Serverless)

## ✅ What's Been Created

### New Files for Vercel Deployment:
1. **`api/index.py`** - Vercel serverless entry point (uses Mangum adapter)
2. **`vercel.json`** - Vercel configuration
3. **`requirements.txt`** - Updated dependencies (added mangum)

---

## 📋 Deployment Steps

### Step 1: Install Vercel CLI
```bash
npm install -g vercel
```

### Step 2: Login to Vercel
```bash
vercel login
```

### Step 3: Add Environment Variable
You need to add your Google API key as a Vercel environment variable:

```bash
# From the project directory
cd /Users/manmeetsingh/Desktop/creditai-backend

# Add the secret
vercel env add GOOGLE_API_KEY
# When prompted, paste: AIzaSyBc5RU_DDR4JPEUC2hTfPQ1UhThyFQXRF4
# Select: Production, Preview, Development (all three)
```

### Step 4: Deploy
```bash
# First deployment (will ask questions)
vercel

# Follow the prompts:
# - Set up and deploy? Y
# - Which scope? (select your account)
# - Link to existing project? N
# - Project name? creditai-backend
# - Directory? ./
# - Override settings? N
```

### Step 5: Deploy to Production
```bash
vercel --prod
```

---

## 🌐 After Deployment

You'll get a URL like: `https://creditai-backend.vercel.app`

### Update Frontend
Change the API URL in your React app:

**File: `/Users/manmeetsingh/Desktop/agent-munim/src/components/AgentTerminalBatch.jsx`**

```javascript
// BEFORE (local):
const response = await fetch("http://localhost:8000/api/classify", {

// AFTER (production):
const response = await fetch("https://creditai-backend.vercel.app/api/classify", {
```

---

## 🔧 How It Works

### Vercel Serverless Architecture:

```
User Request
    ↓
Vercel Edge Network (CDN)
    ↓
api/index.py (Python Serverless Function)
    ↓
Mangum Adapter (converts ASGI → AWS Lambda format)
    ↓
FastAPI Application
    ↓
Google Gemini API
    ↓
Response back to user
```

### Key Changes for Serverless:

1. **Entry Point**: `api/index.py` instead of `app/main.py`
2. **Mangum Adapter**: Converts FastAPI (ASGI) to serverless format
3. **Environment Variables**: Stored in Vercel dashboard
4. **Cold Starts**: First request may be slower (~2-5 seconds)
5. **Stateless**: Each request is independent (no server memory)

---

## ⚡ Performance Notes

### Pros:
- ✅ Free hosting (Vercel has generous free tier)
- ✅ Auto-scaling (handles traffic spikes)
- ✅ Global CDN (fast worldwide)
- ✅ No server management
- ✅ Automatic HTTPS

### Cons:
- ⚠️ Cold starts (first request after idle is slower)
- ⚠️ 10-second timeout on free tier (may need Pro for long AI calls)
- ⚠️ No persistent connections (each request is fresh)

---

## 🐛 Troubleshooting

### If deployment fails:

1. **Check logs:**
```bash
vercel logs
```

2. **Test locally with Vercel Dev:**
```bash
vercel dev
```

3. **Common Issues:**
   - Missing `mangum` package → Run `pip install mangum`
   - API key not set → Check `vercel env ls`
   - Timeout errors → Upgrade to Vercel Pro (60s timeout)

---

## 🎯 Alternative: Deploy Backend Separately

If Vercel timeouts are an issue, consider:

1. **Railway.app** - Better for long-running Python apps
2. **Render.com** - Free tier with persistent servers
3. **Google Cloud Run** - Serverless with longer timeouts
4. **AWS Lambda** - Industry standard serverless

---

## 📝 Current Status

- ✅ Vercel configuration files created
- ✅ Mangum adapter integrated
- ✅ Environment variable setup documented
- ⏳ Ready to deploy with `vercel --prod`

**Next Step:** Run `vercel login` and `vercel --prod` from the creditai-backend directory!
