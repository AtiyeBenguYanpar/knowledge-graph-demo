const BACKEND_URL = process.env.REACT_APP_BACKEND_URL || 'http://localhost:5000';

/**
 * Backend üzerinden Gemini API'ye cümle gönderip ilişkileri çıkarır
 */
export async function extractWithLLM(sentence) {
  try {
    const response = await fetch(`${BACKEND_URL}/api/extract`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ sentence })
    });

    if (!response.ok) {
      throw new Error(`Backend Error: ${response.status}`);
    }

    const data = await response.json();
    
    if (!data.success) {
      throw new Error(data.error || 'Backend error');
    }

    return data.triples;
    
  } catch (error) {
    console.error('Backend API Error:', error);
    throw error;
  }
}
