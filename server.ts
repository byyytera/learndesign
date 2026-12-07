import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const isProd = process.env.NODE_ENV === 'production';

const ALLOWED_MODELS = new Set([
  'gemini-4-hydrogen',
  'gemini-3.1-flash-lite',
]);

interface ChatMessageInput {
  role: 'user' | 'model';
  text: string;
}

function getAiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  app.post('/api/chat', async (req, res) => {
    try {
      const {
        message,
        history = [],
        lang = 'en',
        context = '',
        model = 'gemini-4-hydrogen',
      } = req.body as {
        message?: string;
        history?: ChatMessageInput[];
        lang?: 'en' | 'ar';
        context?: string;
        model?: string;
      };

      const trimmedMessage = typeof message === 'string' ? message.trim() : '';
      if (!trimmedMessage) {
        res.status(400).json({ error: 'Message is required.' });
        return;
      }

      const ai = getAiClient();
      if (!ai) {
        res.status(503).json({
          error:
            lang === 'ar'
              ? 'مفتاح Gemini API غير مهيأ على الخادم. يرجى التحقق من Settings > Secrets.'
              : 'Gemini API key is not configured on the server. Please verify GEMINI_API_KEY in Settings > Secrets.',
        });
        return;
      }

      const chosenModel = ALLOWED_MODELS.has(model) ? model : 'gemini-4-hydrogen';

      const systemInstruction = [
        'You are the LEARN DESIGN Studio Mentor, an expert graphic design educator created for LEARN DESIGN by NEURON (an Artificial Intelligence & Informatics Club initiative created and managed by Nofi).',
        'Your job is to teach graphic design clearly, practically, and calmly — covering visual hierarchy, typography pairings, color harmony & 60-30-10 ratios, WCAG contrast, grid systems, poster composition, branding, packaging, and ethical Canva template workflows.',
        `Respond primarily in ${lang === 'ar' ? 'Arabic (with clear English design terminology in parentheses where helpful)' : 'English'}.`,
        context ? `The learner is currently exploring: ${context}. Tailor examples to this context when relevant.` : '',
        'Structure responses cleanly with concrete visual reasoning, specific typographic or color ratios, and actionable studio next steps. Keep answers concise (under 180 words unless asked for a deep breakdown). Do not use markdown code blocks unless showing CSS/hex tokens.',
      ]
        .filter(Boolean)
        .join(' ');

      const sanitizedHistory = Array.isArray(history)
        ? history
            .filter(
              (item): item is ChatMessageInput =>
                Boolean(item) &&
                (item.role === 'user' || item.role === 'model') &&
                typeof item.text === 'string' &&
                item.text.trim().length > 0
            )
            .slice(-12)
            .map((item) => ({
              role: item.role,
              parts: [{ text: item.text.trim() }],
            }))
        : [];

      const chat = ai.chats.create({
        model: chosenModel,
        history: sanitizedHistory,
        config: {
          systemInstruction,
        },
      });

      const response = await chat.sendMessage({ message: trimmedMessage });
      const replyText = response.text?.trim();

      if (!replyText) {
        res.status(502).json({ error: 'Empty response returned from Gemini model.' });
        return;
      }

      res.json({
        reply: replyText,
        model: chosenModel,
      });
    } catch (error: unknown) {
      const msg = error instanceof Error ? error.message : 'Unexpected server error while contacting Gemini.';
      const status = msg.includes('429') || msg.includes('RESOURCE_EXHAUSTED')
        ? 429
        : msg.includes('403') || msg.includes('PERMISSION_DENIED') || msg.includes('API_KEY_INVALID')
        ? 403
        : 500;
      res.status(status).json({ error: msg });
    }
  });

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`LEARN DESIGN server running at http://localhost:${PORT}`);
  });
}

startServer();
