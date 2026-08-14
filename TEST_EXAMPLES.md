# Test Examples

This document provides example test inputs and expected outputs for the AI Creator Website Designer system.

---

## Test Case 1: Tech Channel

### Input

**Endpoint**: `POST /api/design/generate`

**Request Body**:
```json
{
  "channelUrl": "https://www.youtube.com/@mkbhd",
  "includeColorAnalysis": true
}
```

### Expected Channel Analysis

The system will retrieve:
- **Channel Name**: Marques Brownlee
- **Theme**: Tech/Review
- **Content Type**: Technology reviews, gadget unboxings, tech commentary
- **Video Titles**: Examples like "iPhone 15 Pro Max Review", "Tesla Cybertruck First Look", etc.
- **Subscriber Count**: 15M+ (example)
- **Color Palette**: Likely red/black based on channel branding

### Expected Output

**Status**: `200 OK`

**Response Structure**:
```json
{
  "success": true,
  "message": "Design proposal generated successfully",
  "data": {
    "design": {
      "theme": "Tech",
      "colors": {
        "primary": "#DC2626",
        "secondary": "#1F2937",
        "accent": "#F59E0B",
        "text": {
          "primary": "#111827",
          "secondary": "#6B7280"
        },
        "background": "#FFFFFF"
      },
      "typography": {
        "headingFont": "Inter",
        "bodyFont": "Roboto",
        "fontPairRationale": "Inter provides modern, tech-forward headings with excellent screen readability, while Roboto ensures clean, professional body text that complements tech content."
      },
      "homepage": {
        "sections": [
          {
            "name": "Hero",
            "purpose": "Immediately establish brand identity and showcase latest review",
            "content": "Large hero image with channel name, tagline ('Quality Tech Videos'), and primary CTA to latest video"
          },
          {
            "name": "Latest Reviews",
            "purpose": "Display most recent tech reviews and videos",
            "content": "Grid layout featuring 6 most recent videos with thumbnails, titles, and view counts"
          },
          {
            "name": "About",
            "purpose": "Build credibility and establish expertise",
            "content": "Brief bio highlighting tech expertise, years of experience, and unique review approach"
          },
          {
            "name": "Featured Products",
            "purpose": "Showcase highly-rated products from reviews",
            "content": "Curated selection of top-rated tech products with links to full reviews"
          },
          {
            "name": "Subscribe",
            "purpose": "Convert visitors to subscribers",
            "content": "Subscriber count, channel milestones, and prominent subscribe CTA"
          }
        ]
      },
      "navigation": {
        "menuItems": ["Home", "Reviews", "Videos", "About", "Contact"],
        "style": "horizontal",
        "position": "top"
      },
      "callToAction": {
        "primary": "Subscribe to Channel",
        "secondary": "Watch Latest Review",
        "placement": "Hero section, sticky header, and footer"
      },
      "designRationale": "This design emphasizes the professional, tech-focused nature of the content with a clean, modern aesthetic. The red and black color scheme mirrors the channel's existing branding, creating brand consistency. The layout prioritizes video content while establishing credibility through the about section. Navigation is simple and direct, matching the straightforward nature of tech reviews.",
      "metadata": {
        "generatedAt": "2026-08-14T10:30:00.000Z",
        "channelId": "UCBJycsmduvYEL83R_U4JriQ",
        "channelName": "Marques Brownlee",
        "aiModel": "gpt-4-turbo-preview",
        "colorAnalysis": {
          "extractedColors": ["#DC2626", "#1F2937", "#EF4444"],
          "dominantColor": "#DC2626"
        }
      }
    },
    "channel": {
      "id": "UCBJycsmduvYEL83R_U4JriQ",
      "title": "Marques Brownlee",
      "url": "https://www.youtube.com/channel/UCBJycsmduvYEL83R_U4JriQ"
    }
  }
}
```

---

## Test Case 2: Cooking Channel

### Input

**Endpoint**: `POST /api/design/generate`

**Request Body**:
```json
{
  "channelUrl": "https://www.youtube.com/@TastyOfficial",
  "includeColorAnalysis": true
}
```

### Expected Channel Analysis

- **Channel Name**: Tasty
- **Theme**: Cooking/Food
- **Content Type**: Recipe videos, cooking tutorials, food content
- **Color Palette**: Warm, appetizing colors (reds, oranges, yellows)

### Expected Output

**Response Structure** (Key differences from Tech example):
```json
{
  "design": {
    "theme": "Cooking",
    "colors": {
      "primary": "#EF4444",
      "secondary": "#F59E0B",
      "accent": "#10B981",
      "text": {
        "primary": "#1F2937",
        "secondary": "#6B7280"
      },
      "background": "#FFFBEB"
    },
    "typography": {
      "headingFont": "Playfair Display",
      "bodyFont": "Lato",
      "fontPairRationale": "Playfair Display brings elegance and appetite appeal to headings, while Lato ensures easy readability for recipe instructions."
    },
    "homepage": {
      "sections": [
        {
          "name": "Hero",
          "purpose": "Entice visitors with beautiful food photography",
          "content": "Large hero video of latest recipe, channel name, and tagline"
        },
        {
          "name": "Popular Recipes",
          "purpose": "Showcase most-loved recipes",
          "content": "Grid of top 8 recipes with appetizing thumbnails and recipe names"
        },
        {
          "name": "Recipe Categories",
          "purpose": "Help visitors discover content by meal type",
          "content": "Category cards: Breakfast, Lunch, Dinner, Desserts, Snacks"
        },
        {
          "name": "About",
          "purpose": "Connect with audience and share food philosophy",
          "content": "Story behind the channel and cooking approach"
        }
      ]
    },
    "navigation": {
      "menuItems": ["Home", "Recipes", "Videos", "Categories", "About", "Contact"],
      "style": "horizontal",
      "position": "top"
    },
    "callToAction": {
      "primary": "Subscribe for Daily Recipes",
      "secondary": "Browse Recipes",
      "placement": "Hero, floating button, footer"
    },
    "designRationale": "The warm, appetizing color palette creates an inviting atmosphere that makes visitors hungry. The elegant serif headings paired with clean sans-serif body text balances sophistication with readability. Recipe categories are prominent to help visitors quickly find content. The design prioritizes beautiful food photography to showcase the visual appeal of the recipes."
  }
}
```

---

## Test Case 3: Gaming Channel

### Input

**Request Body**:
```json
{
  "channelUrl": "https://www.youtube.com/@PewDiePie",
  "includeColorAnalysis": true
}
```

### Expected Output Highlights

```json
{
  "design": {
    "theme": "Gaming",
    "colors": {
      "primary": "#8B5CF6",
      "secondary": "#3B82F6",
      "accent": "#EF4444"
    },
    "typography": {
      "headingFont": "Rajdhani",
      "bodyFont": "Roboto"
    },
    "navigation": {
      "menuItems": ["Home", "Let's Plays", "Reviews", "Live Streams", "Merch", "About", "Contact"],
      "style": "horizontal with hamburger on mobile"
    }
  }
}
```

---

## Test Case 4: Education Channel

### Input

**Request Body**:
```json
{
  "channelUrl": "https://www.youtube.com/@CrashCourse",
  "includeColorAnalysis": true
}
```

### Expected Output Highlights

```json
{
  "design": {
    "theme": "Education",
    "colors": {
      "primary": "#2563EB",
      "secondary": "#10B981",
      "accent": "#F59E0B"
    },
    "typography": {
      "headingFont": "Montserrat",
      "bodyFont": "Open Sans"
    },
    "homepage": {
      "sections": [
        {
          "name": "Course Catalog",
          "purpose": "Showcase available courses",
          "content": "Grid of course series with subjects"
        }
      ]
    }
  }
}
```

---

## Test Case 5: Error Case - Invalid URL

### Input

**Request Body**:
```json
{
  "channelUrl": "https://www.google.com"
}
```

### Expected Output

**Status**: `400 Bad Request`

**Response**:
```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Request validation failed",
    "details": [
      {
        "field": "channelUrl",
        "message": "URL must be a YouTube channel URL",
        "type": "string.pattern.base"
      }
    ]
  }
}
```

---

## Test Case 6: Error Case - Channel Not Found

### Input

**Request Body**:
```json
{
  "channelUrl": "https://www.youtube.com/channel/UCinvalidchannelid123"
}
```

### Expected Output

**Status**: `404 Not Found`

**Response**:
```json
{
  "success": false,
  "error": {
    "code": "CHANNEL_NOT_FOUND",
    "message": "YouTube channel not found or is private",
    "details": {
      "channelId": "UCinvalidchannelid123"
    }
  }
}
```

---

## Test Case 7: Analyze Channel Only (Debug Endpoint)

### Input

**Endpoint**: `POST /api/design/analyze-channel`

**Request Body**:
```json
{
  "channelUrl": "https://www.youtube.com/@mkbhd"
}
```

### Expected Output

**Status**: `200 OK`

**Response**:
```json
{
  "success": true,
  "message": "YouTube channel analyzed successfully",
  "data": {
    "channel": {
      "id": "UCBJycsmduvYEL83R_U4JriQ",
      "title": "Marques Brownlee",
      "description": "MKBHD: Quality Tech Videos | YouTuber | Geek | Consumer Electronics | Tech Head | Internet Personality!",
      "customUrl": "@mkbhd",
      "publishedAt": "2008-03-21T22:32:06Z",
      "thumbnails": {
        "high": {
          "url": "https://yt3.ggpht.com/..."
        }
      },
      "statistics": {
        "viewCount": "3000000000",
        "subscriberCount": "15000000",
        "videoCount": "1500"
      },
      "branding": {
        "keywords": "tech review technology gadgets"
      }
    },
    "videos": [
      {
        "title": "iPhone 15 Pro Max Review",
        "description": "...",
        "publishedAt": "2024-01-15T10:00:00Z",
        "thumbnails": {
          "high": {
            "url": "https://..."
          }
        }
      }
    ],
    "thumbnails": [
      "https://yt3.ggpht.com/...",
      "https://i.ytimg.com/..."
    ]
  }
}
```

---

## Test Case 8: Health Check

### Input

**Endpoint**: `GET /api/health`

### Expected Output

**Status**: `200 OK`

**Response**:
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

---

## Test Case 9: Status Check

### Input

**Endpoint**: `GET /api/status`

### Expected Output

**Status**: `200 OK`

**Response**:
```json
{
  "success": true,
  "message": "Status retrieved successfully",
  "data": {
    "service": "AI Creator Website Designer",
    "version": "1.0.0",
    "environment": "development",
    "timestamp": "2026-08-14T10:30:00.000Z",
    "uptime": 3600.5,
    "configuration": {
      "youtubeApiConfigured": true,
      "openaiApiConfigured": true,
      "maxVideosAnalyzed": "10",
      "maxThumbnailsAnalyzed": "5"
    }
  }
}
```

---

## Test Case 10: Rate Limiting

### Input

**Scenario**: Make 11 requests within 15 minutes

### Expected Output (11th request)

**Status**: `429 Too Many Requests`

**Response**:
```json
{
  "success": false,
  "error": {
    "code": "RATE_LIMIT_EXCEEDED",
    "message": "Too many requests. Please try again later",
    "details": {
      "retryAfter": "2026-08-14T10:45:00.000Z"
    }
  }
}
```

---

## Testing with cURL

### Generate Design
```bash
curl -X POST http://localhost:3000/api/design/generate \
  -H "Content-Type: application/json" \
  -d '{
    "channelUrl": "https://www.youtube.com/@mkbhd",
    "includeColorAnalysis": true
  }'
```

### Analyze Channel
```bash
curl -X POST http://localhost:3000/api/design/analyze-channel \
  -H "Content-Type: application/json" \
  -d '{
    "channelUrl": "https://www.youtube.com/@mkbhd"
  }'
```

### Health Check
```bash
curl http://localhost:3000/api/health
```

### Status Check
```bash
curl http://localhost:3000/api/status
```

---

## Testing with Postman

### Collection Setup

1. Create new collection: "AI Creator Website Designer"
2. Set base URL variable: `{{baseUrl}}` = `http://localhost:3000`

### Requests

1. **Generate Design**
   - Method: POST
   - URL: `{{baseUrl}}/api/design/generate`
   - Body (JSON):
     ```json
     {
       "channelUrl": "https://www.youtube.com/@mkbhd"
     }
     ```

2. **Analyze Channel**
   - Method: POST
   - URL: `{{baseUrl}}/api/design/analyze-channel`
   - Body (JSON):
     ```json
     {
       "channelUrl": "https://www.youtube.com/@mkbhd"
     }
     ```

3. **Health Check**
   - Method: GET
   - URL: `{{baseUrl}}/api/health`

4. **Status**
   - Method: GET
   - URL: `{{baseUrl}}/api/status`

---

## Performance Expectations

| Endpoint | Expected Response Time | Notes |
|----------|------------------------|-------|
| Health Check | < 50ms | No external APIs |
| Status Check | < 50ms | No external APIs |
| Analyze Channel | 1-3 seconds | YouTube API calls only |
| Generate Design | 5-15 seconds | YouTube + OpenAI APIs |

**Factors affecting response time**:
- YouTube API response time
- Number of videos/thumbnails to analyze
- OpenAI API response time (GPT-4 is slower than GPT-3.5)
- Network latency

---

## Validation Test Cases

### Valid Channel URLs

✅ All of these should work:
```
https://www.youtube.com/@mkbhd
https://www.youtube.com/channel/UCBJycsmduvYEL83R_U4JriQ
https://www.youtube.com/c/mkbhd
https://www.youtube.com/user/marquesbrownlee
youtube.com/@mkbhd
www.youtube.com/@mkbhd
```

### Invalid Channel URLs

❌ All of these should fail with `VALIDATION_ERROR`:
```
https://www.google.com
https://youtube.com/watch?v=abc123
https://youtu.be/abc123
not a url at all
https://vimeo.com/123456
```

---

## Conclusion

These test cases cover:
- ✅ Happy path scenarios (various channel types)
- ✅ Error cases (invalid input, not found)
- ✅ Edge cases (rate limiting)
- ✅ Debug endpoints (analyze, health, status)
- ✅ Various channel themes (tech, cooking, gaming, education)

All test cases should be run to verify the system works correctly across different scenarios.
