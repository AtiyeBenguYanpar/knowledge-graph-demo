# Knowledge Graph Frontend

React-based frontend for Knowledge Graph Builder.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file:
```bash
cp .env.example .env
```

3. Configure backend URL in `.env`:
```
REACT_APP_BACKEND_URL=http://localhost:5000
```

4. Start development server:
```bash
npm start
```

Application will open at http://localhost:3000

## Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build/` folder.

## Project Structure

```
src/
├── components/
│   └── KnowledgeGraph.js    # Graph visualization component
├── services/
│   └── geminiService.js     # Backend API calls
├── utils/
│   └── sentenceParser.js    # Graph data transformation
├── App.js                   # Main application
├── App.css                  # Styles
└── index.js                 # Entry point
```

## Available Scripts

- `npm start` - Start development server
- `npm run build` - Build for production
- `npm test` - Run tests
- `npm run eject` - Eject from Create React App

## Technologies

- React 18
- ReactFlow 11
- CSS3

## API Integration

The frontend communicates with the backend via:

**POST** `/api/extract`
```javascript
{
  "sentence": "Your text here"
}
```

Response:
```javascript
{
  "success": true,
  "triples": [...]
}
```

## Deployment

### Vercel
```bash
npm run build
# Deploy build/ folder
```

### Netlify
```bash
# Add build command: npm run build
# Publish directory: build
```

Remember to update `REACT_APP_BACKEND_URL` to your production backend URL!
