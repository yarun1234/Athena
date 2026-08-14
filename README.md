# AI Creator Website Designer

> **Hackathon Project**: An AI-powered system that generates personalized website design proposals for content creators by analyzing their YouTube channels.

## 🎯 Problem Statement

Build a system that generates a website design proposal for a content creator. The system accepts a YouTube channel URL as input and automatically analyzes the creator's content to generate a website design recommendation.

## ✨ Features

- **YouTube Channel Analysis**: Retrieves and analyzes channel data using YouTube Data API v3
- **AI-Powered Design Generation**: Uses OpenAI GPT-4 to generate comprehensive design proposals based on channel theme, content, and branding
- **Smart Color Selection**: AI chooses appropriate colors based on channel theme and content type
- **Production-Ready Architecture**: Modular, scalable, and follows best practices
- **Comprehensive Validation**: Joi-based request validation with detailed error messages
- **Rate Limiting**: Prevents API abuse with configurable rate limits
- **Error Handling**: Centralized error handling with semantic error types

> **Note**: Direct color extraction from thumbnails has been disabled to avoid requiring Visual Studio C++ build tools on Windows. The AI system intelligently selects appropriate colors based on the channel's theme and content instead.

## 🏗️ Architecture

This project follows a strict modular architecture with clear separation of concerns:

```
src/
├── router/          # API routes with Joi validation middleware
├── middleware/      # Custom middleware (validation, error handling, rate limiting)
├── controller/      # HTTP request handlers (thin layer)
├── services/        # Core business logic
│   ├── youtube.service.js     # YouTube API integration
│   └── design.service.js      # AI design generation
├── models/          # Validation schemas
├── utils/           # Helper functions
│   ├── response.util.js       # Response formatting
│   ├── youtube.util.js        # URL parsing
│   └── color.util.js          # Color extraction & analysis
├── constant/        # Constants, enums, error definitions
├── app.js           # Express app configuration
└── server.js        # Server entry point
```

## 🚀 Getting Started

### Prerequisites

- **Node.js**: v18 or higher
- **YouTube Data API Key**: [Get API Key](https://console.cloud.google.com/apis/credentials)
- **OpenAI API Key**: [Get API Key](https://platform.openai.com/api-keys)

#### Getting Your YouTube API Key

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. **Enable YouTube Data API v3** (CRITICAL STEP):
   - Navigate to [APIs & Services → Library](https://console.cloud.google.com/apis/library)
   - Search for "YouTube Data API v3"
   - Click on it and press the blue **ENABLE** button
   - Wait 1-2 minutes for the API to activate
4. Create an API Key:
   - Go to [Credentials](https://console.cloud.google.com/apis/credentials)
   - Click **Create Credentials** → **API Key**
   - Copy your API key immediately
5. Configure API Key (Recommended):
   - Click on your API key to edit it
   - Under "API restrictions", select "Restrict key"
   - Choose "YouTube Data API v3" from the list
   - Click **Save**

> ⚠️ **Common Issue**: If you see "Requests to this API method are blocked", it means the YouTube Data API v3 is not enabled. Go back to step 3 above.

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Athena
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   ```bash
   cp .env.example .env
   ```

   Edit `.env` and add your API keys:
   ```env
   PORT=3000
   NODE_ENV=development
   
   YOUTUBE_API_KEY=your_youtube_api_key_here
   OPENAI_API_KEY=your_openai_api_key_here
   OPENAI_MODEL=gpt-4o-mini
   
   MAX_VIDEOS_TO_ANALYZE=10
   MAX_THUMBNAILS_TO_ANALYZE=5
   
   RATE_LIMIT_WINDOW_MS=900000
   RATE_LIMIT_MAX_REQUESTS=10
   ```

4. **Start the server**
   ```bash
   # Development mode
   npm run dev
   
   # Production mode
   npm start
   ```

The server will start on `http://localhost:3000`

## 📡 API Endpoints

### 1. Generate Design Proposal

**Endpoint**: `POST /api/design/generate`

**Description**: Generates a complete website design proposal by analyzing a YouTube channel.

**Request Body**:
```json
{
  "channelUrl": "https://www.youtube.com/@channelname",
  "includeColorAnalysis": true
}
```

**Response** (200 OK):
```json
{
  "success": true,
  "message": "Design proposal generated successfully",
  "data": {
    "design": {
      "theme": "Tech",
      "colors": {
        "primary": "#2563EB",
        "secondary": "#7C3AED",
        "accent": "#F59E0B",
        "text": {
          "primary": "#1F2937",
          "secondary": "#6B7280"
        },
        "background": "#FFFFFF"
      },
      "typography": {
        "headingFont": "Montserrat",
        "bodyFont": "Inter",
        "fontPairRationale": "Montserrat provides strong, modern headings while Inter ensures excellent readability for body text"
      },
      "homepage": {
        "sections": [
          {
            "name": "Hero",
            "purpose": "Capture attention and communicate value proposition",
            "content": "Large heading, channel tagline, subscribe CTA"
          },
          {
            "name": "Latest Videos",
            "purpose": "Showcase recent content",
            "content": "Grid of 6 most recent videos with thumbnails"
          }
        ]
      },
      "navigation": {
        "menuItems": ["Home", "Videos", "About", "Blog", "Contact"],
        "style": "horizontal",
        "position": "top"
      },
      "callToAction": {
        "primary": "Subscribe to Channel",
        "secondary": "Watch Latest Video",
        "placement": "Hero section and sticky footer"
      },
      "designRationale": "This design emphasizes the tech-focused content...",
      "metadata": {
        "generatedAt": "2026-08-14T10:30:00.000Z",
        "channelId": "UCxxxxxx",
        "channelName": "Channel Name",
        "aiModel": "gpt-4-turbo-preview"
      }
    },
    "channel": {
      "id": "UCxxxxxx",
      "title": "Channel Name",
      "url": "https://www.youtube.com/channel/UCxxxxxx"
    }
  }
}
```

### 2. Analyze Channel (Debug Endpoint)

**Endpoint**: `POST /api/design/analyze-channel`

**Description**: Analyzes a YouTube channel without generating a design. Useful for debugging.

**Request Body**:
```json
{
  "channelUrl": "https://www.youtube.com/@channelname"
}
```

### 3. Health Check

**Endpoint**: `GET /api/health`

**Description**: Simple health check to verify the service is running.

**Response** (200 OK):
```json
{
  "success": true,
  "message": "Service is running",
  "data": {
    "status": "healthy",
    "timestamp": "2026-08-14T10:30:00.000Z",
    "uptime": 3600.5,
    "environment": "development",
    "version": "1.0.0"
  }
}
```

### 4. Status Check

**Endpoint**: `GET /api/status`

**Description**: Detailed status with configuration information.

## 🧪 Testing

### Test with cURL

```bash
# Generate design proposal
curl -X POST http://localhost:3000/api/design/generate \
  -H "Content-Type: application/json" \
  -d '{
    "channelUrl": "https://www.youtube.com/@mkbhd"
  }'

# Health check
curl http://localhost:3000/api/health
```

### Test with Postman

1. Import the following endpoints:
   - POST `http://localhost:3000/api/design/generate`
   - POST `http://localhost:3000/api/design/analyze-channel`
   - GET `http://localhost:3000/api/health`
   - GET `http://localhost:3000/api/status`

2. Set request body (for POST endpoints):
   ```json
   {
     "channelUrl": "https://www.youtube.com/@channelname"
   }
   ```

## 📝 Error Handling

The API uses semantic error codes and detailed error messages:

**Error Response Format**:
```json
{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "Human-readable error message",
    "details": {
      "additionalInfo": "..."
    }
  }
}
```

**Error Codes**:
- `VALIDATION_ERROR` (400): Invalid request data
- `CHANNEL_NOT_FOUND` (404): YouTube channel not found
- `INSUFFICIENT_DATA` (422): Channel lacks sufficient data for design generation
- `YOUTUBE_API_ERROR` (400): YouTube API request failed
- `AI_SERVICE_ERROR` (500): OpenAI API or design generation failed
- `RATE_LIMIT_EXCEEDED` (429): Too many requests
- `INTERNAL_ERROR` (500): Unexpected server error

## 🔒 Security Features

- **Helmet.js**: Secure HTTP headers
- **CORS**: Configurable cross-origin resource sharing
- **Rate Limiting**: Prevents API abuse (10 requests per 15 minutes by default)
- **Input Validation**: Joi-based validation on all endpoints
- **Error Sanitization**: Production mode hides internal error details

## 🎨 Design Generation Process

1. **Channel Analysis**:
   - Fetches channel metadata (title, description, statistics)
   - Retrieves recent videos (titles, descriptions, thumbnails)
   - Extracts branding information

2. **Color Extraction**:
   - Analyzes thumbnail images using color-thief
   - Calculates dominant colors
   - Generates complementary color palette

3. **AI Generation**:
   - Constructs comprehensive prompt with channel data and color analysis
   - Sends to OpenAI GPT-4
   - Parses and validates the design proposal

4. **Response Formatting**:
   - Adds metadata (timestamp, channel info, AI model used)
   - Returns structured JSON design proposal

## 📚 Documentation Files

- **README.md**: This file - setup and API documentation
- **AI_PROMPTS.md**: Details of AI prompts used for design generation
- **ASSUMPTIONS.md**: List of assumptions made during development
- **TEST_EXAMPLES.md**: Example test inputs and outputs

## 🛠️ Tech Stack

- **Runtime**: Node.js (v18+)
- **Framework**: Express.js
- **Validation**: Joi
- **HTTP Client**: Axios
- **AI**: OpenAI GPT-4
- **Image Processing**: Sharp, color-thief-node
- **Security**: Helmet, CORS, express-rate-limit

## 📦 Project Structure Details

### Separation of Concerns

1. **Router Layer**: Defines routes, applies validation middleware
2. **Middleware Layer**: Validation, error handling, rate limiting
3. **Controller Layer**: Thin HTTP handlers, delegates to services
4. **Service Layer**: Core business logic, external API integration
5. **Model Layer**: Validation schemas, data structures
6. **Utility Layer**: Reusable helper functions
7. **Constant Layer**: Application-wide constants and enums

### Key Design Patterns

- **Dependency Injection**: Services are loosely coupled
- **Centralized Error Handling**: All errors flow through error middleware
- **Async Handler Pattern**: Eliminates try-catch in every controller
- **Validation Middleware**: Joi schemas applied at route level
- **Factory Pattern**: App creation is encapsulated

## 🚨 Troubleshooting

### Common Issues

1. **"Missing required environment variables"**
   - Ensure `.env` file exists and contains all required keys
   - Check `.env.example` for required variables

2. **"YouTube API error" or "Requests to this API method are blocked"**
   - **Most Common Fix**: Enable YouTube Data API v3
     - Go to [API Library](https://console.cloud.google.com/apis/library/youtube.googleapis.com)
     - Click **ENABLE** on YouTube Data API v3
     - Wait 1-2 minutes for activation
   - Check API Key Restrictions:
     - Go to [Credentials](https://console.cloud.google.com/apis/credentials)
     - Click your API key → Under "API restrictions", ensure "YouTube Data API v3" is selected
     - For testing, temporarily set to "Don't restrict key"
   - Verify API key is correctly copied in `.env` (no extra spaces)
   - Check API quota limits (10,000 units/day default)

3. **"Channel not found"**
   - Verify the channel URL is correct
   - Ensure the channel is public (not private or deleted)

4. **"OpenAI API error"**
   - Verify OpenAI API key is valid
   - Check OpenAI account has sufficient credits
   - **Model Access**: If you see "model does not exist", use `gpt-4o-mini` (recommended), `gpt-4o`, or `gpt-3.5-turbo` in your `.env` file
   - Visit [OpenAI Platform](https://platform.openai.com/) to check your account status and available models

## 📄 License

ISC

## 👥 Contributors

Hackathon Project 2026

---

**Note**: This is a hackathon project demonstrating production-ready code architecture and best practices in Node.js backend development.
