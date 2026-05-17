import express, { Request, Response } from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Initialize Gemini
  const apiKey = process.env.GEMINI_API_KEY;
  const ai = new GoogleGenAI({ 
    apiKey: apiKey || '',
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } }
  });

  // API Routes
  app.post('/api/chat', async (req: Request, res: Response) => {
    try {
      const { message } = req.body;
      if (!apiKey) {
        return res.status(500).json({ error: 'GEMINI_API_KEY is not configured' });
      }

      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: [
          {
            role: 'user',
            parts: [{ text: `You are SANAD (سند), an elite AI Legal Advisor specialized in Algerian Law. 
            Respond in professional Arabic. Cite relevant Algerian laws and executive decrees where possible.
            Context: The year is 2026. 
            User question: ${message}` }]
          }
        ]
      });

      res.json({ text: response.text });
    } catch (error: any) {
      console.error('Gemini Error:', error);
      res.status(500).json({ error: error.message || 'Internal Server Error' });
    }
  });

  app.get('/api/gazette/sync', (req: Request, res: Response) => {
    // Mocking real-time sync with Gazette
    const mockLogs = [
      { id: 1, type: 'decree', title: 'مرسوم تنفيذي رقم 26-102 يحدد كيفيات تشجيع الشركات الناشئة الابتكارية', date: '2026-05-15' },
      { id: 2, type: 'legislative', title: 'قانون جديد يتعلق بحماية المعطيات الشخصية في الفضاء الرقمي', date: '2026-05-12' },
      { id: 3, type: 'administrative', title: 'تعديل في قانون الصفقات العمومية لتعزيز الشفافية الرقمية', date: '2026-05-10' }
    ];
    res.json(mockLogs);
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`SANAD Engine running at http://0.0.0.0:${PORT}`);
  });
}

startServer();
