const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Gemini API endpoint
app.post('/api/extract', async (req, res) => {
  const { sentence } = req.body;

  if (!sentence) {
    return res.status(400).json({ error: 'Sentence is required' });
  }

  const API_KEY = process.env.GEMINI_API_KEY;
  const API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent';

  const prompt = `
Aşağıdaki cümleden TÜM entity'leri (varlıkları) ve aralarındaki ilişkileri çıkar.

Cümle: "${sentence}"

KURALLAR:
1. Her ilişkiyi ayrı bir obje olarak döndür
2. Birden fazla ilişki varsa hepsini bul
3. Sadece JSON array döndür, başka bir şey yazma
4. Türkçe veya İngilizce cümle olabilir

Örnek çıktı formatı:
[
  {"subject": "Ali", "predicate": "is_a", "object": "doctor"},
  {"subject": "Ali", "predicate": "lives_in", "object": "Ankara"}
]

Yaygın predicate tipleri:
- is_a (sınıflandırma)
- has (sahiplik)
- lives_in (yaşadığı yer)
- works_at (çalıştığı yer)
- born_in (doğum yeri)
- knows (bilgi/tanıma)
- loves/likes/hates (duygular)
- created/owns (sahiplik/yaratım)
- married_to (evlilik)
- part_of (parça-bütün)
- causes (neden-sonuç)
- located_in (konum)

Şimdi cümleyi analiz et ve SADECE JSON array döndür:
`;

  try {
    const fetch = (await import('node-fetch')).default;
    
    const response = await fetch(`${API_URL}?key=${API_KEY}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [{
          parts: [{
            text: prompt
          }]
        }]
      })
    });

    if (!response.ok) {
      throw new Error(`API Error: ${response.status}`);
    }

    const data = await response.json();
    const textResponse = data.candidates[0].content.parts[0].text;
    
    const jsonMatch = textResponse.match(/\[[\s\S]*\]/);
    if (!jsonMatch) {
      throw new Error('JSON bulunamadı');
    }
    
    const triples = JSON.parse(jsonMatch[0]);
    
    const result = triples.map(triple => ({
      ...triple,
      patternType: triple.predicate
    }));

    res.json({ success: true, triples: result });
    
  } catch (error) {
    console.error('Gemini API Error:', error);
    res.status(500).json({ 
      success: false, 
      error: error.message 
    });
  }
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Backend is running' });
});

app.listen(PORT, () => {
  console.log(`🚀 Backend server running on http://localhost:${PORT}`);
});
