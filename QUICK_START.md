# Quick Start Guide

Get the AI Creator Website Designer running in under 5 minutes!

## Prerequisites Checklist

- [ ] Node.js v18+ installed ([Download](https://nodejs.org/))
- [ ] YouTube Data API Key ([Get Key](https://console.cloud.google.com/apis/credentials))
- [ ] OpenAI API Key ([Get Key](https://platform.openai.com/api-keys))

## Step-by-Step Setup

### 1. Get Your API Keys

#### YouTube Data API Key
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing
3. **IMPORTANT - Enable YouTube Data API v3**:
   - Go to [APIs & Services → Library](https://console.cloud.google.com/apis/library)
   - Search for "YouTube Data API v3"
   - Click on it and press **ENABLE** button
   - Wait 1-2 minutes for activation
4. Create API Key:
   - Go to **Credentials** → **Create Credentials** → **API Key**
   - Copy your API key immediately
5. **API Key Configuration** (Important):
   - Click on your newly created API key to edit
   - Under "API restrictions", select "Restrict key"
   - Check only "YouTube Data API v3"
   - Click **Save**

#### OpenAI API Key
1. Go to [OpenAI Platform](https://platform.openai.com/api-keys)
2. Sign in or create account
3. Click **Create new secret key**
4. Copy your API key (you won't see it again!)

### 2. Install Dependencies

```bash
cd Athena
npm install
```

This installs all required packages (Express, Joi, OpenAI, etc.)

### 3. Configure Environment

Create a `.env` file in the project root:

```bash
cp .env.example .env
```

Edit `.env` and add your API keys:

```env
PORT=3000
NODE_ENV=development

# Add your actual keys here
YOUTUBE_API_KEY=AIzaSy...
OPENAI_API_KEY=sk-proj-...

OPENAI_MODEL=gpt-4o-mini
MAX_VIDEOS_TO_ANALYZE=10
MAX_THUMBNAILS_TO_ANALYZE=5
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=10
```

### 4. Start the Server

```bash
npm start
```

You should see:
```
========================================
🚀 AI Creator Website Designer
========================================
Environment: development
Server running on: http://localhost:3000
Health check: http://localhost:3000/api/health
Status: http://localhost:3000/api/status
========================================
```

### 5. Test It!

#### Quick Health Check
```bash
curl http://localhost:3000/api/health
```

Expected response:
```json
{
  "success": true,
  "message": "Service is running",
  "data": {
    "status": "healthy"
  }
}
```

#### Generate Your First Design

```bash
curl -X POST http://localhost:3000/api/design/generate \
  -H "Content-Type: application/json" \
  -d '{
    "channelUrl": "https://www.youtube.com/@mkbhd"
  }'
```

This will take 5-15 seconds and return a complete design proposal!

---

## Common Issues

### ❌ "Missing required environment variables"
**Solution**: Make sure your `.env` file has both `YOUTUBE_API_KEY` and `OPENAI_API_KEY`

### ❌ "YouTube API error" or "API method are blocked"
**This is the most common issue!**

**Solution**: 
1. **Enable the API** (most common fix):
   - Visit: https://console.cloud.google.com/apis/library/youtube.googleapis.com
   - Make sure you're in the correct project
   - Click the blue **ENABLE** button
   - Wait 1-2 minutes for it to activate
   
2. **Check your API key**:
   - Copy it exactly from Google Cloud Console
   - No extra spaces or characters in `.env`
   
3. **Remove restrictions** (for testing):
   - Go to your API key settings
   - Temporarily set "API restrictions" to "Don't restrict key"
   - Test again
   
4. Check quota hasn't been exceeded (unlikely for new keys)

### ❌ "OpenAI API error"
**Solution**:
1. Verify your OpenAI API key is correct
2. Check your OpenAI account has credits
3. Ensure you have access to GPT-4 Turbo (or change to `gpt-3.5-turbo` in `.env`)

### ❌ Port already in use
**Solution**: Change `PORT=3000` in `.env` to another port (e.g., `PORT=3001`)

---

## Development Mode

For auto-restart on file changes:

```bash
npm run dev
```

This uses nodemon to watch for file changes and automatically restart the server.

---

## Next Steps

1. **Explore API Endpoints**: See [README.md](README.md) for full API documentation
2. **Test Different Channels**: Try various YouTube channels (tech, cooking, gaming, etc.)
3. **Review Examples**: Check [TEST_EXAMPLES.md](TEST_EXAMPLES.md) for more test cases
4. **Understand AI Prompts**: Read [AI_PROMPTS.md](AI_PROMPTS.md) to see how designs are generated
5. **Check Assumptions**: Review [ASSUMPTIONS.md](ASSUMPTIONS.md) to understand design decisions

---

## Useful Commands

```bash
# Install dependencies
npm install

# Start server (production)
npm start

# Start server (development with auto-restart)
npm run dev

# Run tests
npm test

# Check health
curl http://localhost:3000/api/health

# Generate design
curl -X POST http://localhost:3000/api/design/generate \
  -H "Content-Type: application/json" \
  -d '{"channelUrl": "https://www.youtube.com/@channelname"}'
```

---

## API Endpoints Summary

| Method | Endpoint | Purpose |
|--------|----------|---------|
| GET | `/api/health` | Health check |
| GET | `/api/status` | Detailed status |
| POST | `/api/design/generate` | Generate design proposal |
| POST | `/api/design/analyze-channel` | Analyze channel only (debug) |

---

## Project Structure

```
Athena/
├── src/
│   ├── constant/        # Error codes, constants
│   ├── controller/      # Request handlers
│   ├── middleware/      # Validation, error handling
│   ├── models/          # Validation schemas
│   ├── router/          # API routes
│   ├── services/        # Business logic
│   ├── utils/           # Helper functions
│   ├── app.js           # Express app setup
│   └── server.js        # Server entry point
├── .env                 # Your API keys (not in git)
├── .env.example         # Environment template
├── package.json         # Dependencies
└── README.md            # Full documentation
```

---

## Ready to Build!

You're all set! The system is now ready to generate AI-powered website designs for any YouTube channel. 

Try it with your favorite creators and see what designs it generates! 🎨
