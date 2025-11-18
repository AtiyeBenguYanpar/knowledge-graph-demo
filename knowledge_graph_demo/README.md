# Knowledge Graph Builder Demo

AI-powered knowledge graph generator using Gemini API.

![Knowledge Graph](https://img.shields.io/badge/AI-Gemini-blue)
![React](https://img.shields.io/badge/React-18-blue)
![Node.js](https://img.shields.io/badge/Node.js-Express-green)

## 🎯 Features

- ✅ AI-powered relationship extraction using Google Gemini
- ✅ Interactive knowledge graph visualization
- ✅ Turkish and English language support
- ✅ Multi-sentence and paragraph processing
- ✅ Real-time graph updates
- ✅ Secure API key handling (backend)

## 📁 Project Structure

```
knowledge_graph_demo/
├── frontend/          # React application
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── services/      # API services
│   │   ├── utils/         # Utility functions
│   │   ├── App.js         # Main app
│   │   └── App.css        # Styles
│   ├── public/
│   └── package.json
│
├── backend/           # Express API server
│   ├── server.js          # Main server
│   ├── package.json
│   └── .env.example       # Environment template
│
└── README.md          # This file
```

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ installed
- Gemini API key ([Get it here](https://ai.google.dev/))

### 1. Backend Setup

```bash
cd backend
npm install

# Create .env file
cp .env.example .env

# Edit .env and add your API key
# GEMINI_API_KEY=your_actual_api_key_here

npm start
```

Backend will run on **http://localhost:5000**

### 2. Frontend Setup

Open a new terminal:

```bash
cd frontend
npm install

# Create .env file
cp .env.example .env

# The default backend URL is already set
# REACT_APP_BACKEND_URL=http://localhost:5000

npm start
```

Frontend will run on **http://localhost:3000**

## 🧪 Testing

1. **Backend Health Check:**
   ```
   http://localhost:5000/api/health
   ```
   Should return: `{"status":"ok","message":"Backend is running"}`

2. **Frontend:**
   - Open http://localhost:3000
   - Try example sentences
   - Or enter your own text

## 📝 Example Usage

### Single Sentence
```
Ahmet İstanbul'da yaşayan bir doktor
```

### Paragraph
```
Ahmet İstanbul'da yaşıyor. Ayşe doktor. Mehmet Google'da çalışıyor.
```

### English
```
Einstein was a genius physicist who developed relativity theory
```

## 🌐 Deployment

### Backend (Vercel/Render/Railway)

1. Push code to GitHub
2. Connect repo to deployment platform
3. Add environment variable:
   ```
   GEMINI_API_KEY=your_api_key
   ```
4. Deploy

### Frontend (Vercel/Netlify)

1. Update `.env`:
   ```
   REACT_APP_BACKEND_URL=https://your-backend-url.com
   ```
2. Deploy frontend

## 🔑 Environment Variables

### Backend
```env
GEMINI_API_KEY=your_gemini_api_key    # Required
PORT=5000                              # Optional (default: 5000)
```

### Frontend
```env
REACT_APP_BACKEND_URL=http://localhost:5000    # Backend URL
```

## 🛠️ Technologies

### Frontend
- React 18
- ReactFlow (graph visualization)
- Fetch API

### Backend
- Node.js
- Express.js
- Gemini API
- CORS

## 📊 How It Works

1. **User enters text** (sentence or paragraph)
2. **Frontend** sends to backend via `/api/extract`
3. **Backend** calls Gemini API with structured prompt
4. **Gemini** extracts relationships (subject-predicate-object)
5. **Backend** returns JSON triples
6. **Frontend** converts to graph format
7. **ReactFlow** visualizes the knowledge graph

## 🔒 Security

- ✅ API key stored in backend `.env` (not in frontend)
- ✅ `.env` files in `.gitignore`
- ✅ CORS configured for security
- ✅ Input validation on backend

## 📄 License

MIT

## 👨‍💻 Author

Knowledge Graph Builder Demo

## 🤝 Contributing

1. Fork the project
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📞 Support

If you have any questions or issues:
- Open an issue on GitHub
- Check the documentation in `/backend/README.md` and `/frontend/README.md`

## 🎓 Learn More

- [Gemini API Documentation](https://ai.google.dev/docs)
- [React Documentation](https://react.dev/)
- [ReactFlow Documentation](https://reactflow.dev/)
- [Express.js Documentation](https://expressjs.com/)

---

**Happy Knowledge Graphing! 🚀**
