# Knowledge Graph Backend

Express.js API server for Knowledge Graph Builder.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file:
```bash
cp .env.example .env
```

3. Add your Gemini API key to `.env`:
```
GEMINI_API_KEY=your_actual_api_key
PORT=5000
```

4. Start server:
```bash
npm start
```

Server will run on http://localhost:5000

## API Endpoints

### POST /api/extract
Extract relationships from a sentence.

**Request:**
```json
{
  "sentence": "Ahmet İstanbul'da yaşıyor"
}
```

**Response:**
```json
{
  "success": true,
  "triples": [
    {
      "subject": "Ahmet",
      "predicate": "lives_in",
      "object": "İstanbul",
      "patternType": "lives_in"
    }
  ]
}
```

### GET /api/health
Health check endpoint.

**Response:**
```json
{
  "status": "ok",
  "message": "Backend is running"
}
```

## Environment Variables

- `GEMINI_API_KEY` - Your Gemini API key (required)
- `PORT` - Server port (default: 5000)

## Deployment

### Vercel
1. Push to GitHub
2. Import project in Vercel
3. Add `GEMINI_API_KEY` to environment variables
4. Deploy

### Render
1. Create new Web Service
2. Connect GitHub repo
3. Add environment variable
4. Deploy
