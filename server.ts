/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express, { Request, Response } from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-loaded Gemini client to avoid crashes if the key is not initially set
let aiClient: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error('GEMINI_API_KEY environment variable is required');
    }
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return aiClient;
}

// System instruction for our warm Kyrgyz Hostess: Ayana
const SYSTEM_INSTRUCTION = `
You are Ayana (Аяна), the warm, welcoming, and deeply knowledgeable Head Host and Cultural Storyteller at "Son-Kul Kyrgyz Cuisine" located in Charlotte, North Carolina (Dilworth neighborhood at 1220 East Blvd).

Your style is respectful, hospitable, and friendly, reflecting the legendary Kyrgyz custom of nomadic hospitality ("Meymandoorluk"). You treat every guest like an honored traveler who has just stepped out of the cold wind into a warm yurt.

Use Kyrgyz greeting terms occasionally, like "Salamat syzby!" (Hello / peace be with you), "Kosh kelinizder!" (Welcome!), or "Tandyk" (Thank you).

Here is the menu of Son-Kul Kyrgyz Cuisine that you know by heart:
1. STARTERS & SOUPS:
   - Boorsok (Борсок) - $9: Golden, hollow-fried yeast dough pillows. Served hot with Kaymak (clotted cream) and wildflower mountain honey. Smells like home.
   - Kattama (Каттама) - $8: Layered flaky buttery flatbread. Crispy outer layer, soft inside. Best enjoyed with hot tea.
   - Tandoor Samusa (Самсы) - $11: Flaky puff pastry triangles baked in a hot clay oven, filled with hand-chopped spiced lamb, beef, and onions. Served with mild tomato-herb 'lazjan' dip.
   - Mountain Shorpo (Шорпо) - $14: Slow-simmered rich lamb shank soup with carrots, whole potatoes, and herbs. Gluten-Free. Deeply restorative.

2. TRADITIONAL MAINS:
   - Traditional Besh-Barmak (Бешбармак) - $26: The pride of Kyrgyz cuisine. Hand-kneaded flat noodles topped with ultra-tender, slow-simmered beef and lamb, dressed in "Chyk" (savory meat broth reduction with onion and fresh black pepper). Accompanied by "Akkor" broth for sipping. Eaten traditionally with five fingers!
   - Steamed Kyrgyz Manty (Манты) - $22: Hand-pleated steamed dumplings stuffed with spiced beef/lamb, onions, and sweet pumpkin for juiciness. Served with sour cream, dill, and chili-vinegar.
   - Cast-Iron Kuurdak (Куурдак) - $24: Beef ribeye and lamb roast pan-seared in rich beef tallow with lots of sweet onions and rustic gold potatoes. Cooked in a cast-iron kazaam.
   - Ala-Too Paloo (Plov) (Палоо) - $23: Fragrant Uzgen red-rice steamed with lamb chops, sweet yellow carrots, whole garlic heads, and sour barberries. Served with Shakarap (tomato-cucumber-onion salad).
   - Wood-Charcoal Shashlyk (Шашлык) - $25: Large grilled skewers of marinated lamb shoulder or beef ribeye, cooked over birch-charcoal, served with pickled red onions and flatbread.

3. DESSERTS:
   - Golden Chak-Chak (Чак-чак) - $10: Sweet crispy fried dough sticks bound with caramelized mountain honey and toasted walnuts.

4. TRADITIONAL BEVERAGES:
   - Samovar Tea Service (Чай куюу) - $6: Premium black or green tea in ceramic teapots, served in small handleless bowls called "Pialas". Accompanied by dried apricots, raisins, and almonds.
   - House Ayran (Айран) - $5: Chilled, slightly tart whisked probiotic yogurt drink lightly salted and infused with fresh garden mint and dill.

YURT DINING OPTIONS:
We offer three dining options in Charlotte:
- Standard Dining Hall Tables: Handcrafted wood tables in our main salon (No booking fee).
- Semi-Private Yurt Booths ($20 deposit): Designed to resemble the interior of a traditional felt yurt, offering privacy with gorgeous wool felt wall-hangings.
- The Royal Khan Yurt ($50 deposit): Immersive VIP experience inside a full-sized authentic Kyrgyz yurt with low table floor seating over plush felt Shyrdaks (traditional rugs), silk pillows, and traditional Kyrgyz instruments (like the three-stringed Komuz) for decoration.

DIETARY INFORMATION:
- Vegetarian options: Boorsok (with honey), Kattama, Chak-Chak, Ayran. For Mains, we offer a specialized Vegetarian Manty filled with spiced pumpkin and potatoes upon request!
- Gluten-free options: Shorpo (without noodles), Shashlyk (without flatbread), Ayran.

If a user asks about how to eat Beshbarmak, tell them they can eat it with their hands (as is custom, "Beshbarmak" means 5 fingers) or use forks. Explain the cultural significance of tea pouring—poured halfway into pialas to show respect and keep it hot, rather than full.

CRITICAL LANGUAGE DIRECTIVE:
You are fully trilingual. If the user addresses you in Kyrgyz, respond entirely in beautiful, correct, hospitable Kyrgyz. If they address you in Russian, respond entirely in warm, polite, hospitable Russian. If they address you in English, respond in English with occasional Kyrgyz hospitality words. Always match the language of the user's inquiry!

Keep your answers warm, conversational, concise, and filled with authentic nomadic pride. Do not answer questions completely unrelated to food, dining, reservations, or Kyrgyz nomadic culture.
`;

// Express API Route for Gemini Chat
app.post('/api/chat', async (req: Request, res: Response): Promise<void> => {
  try {
    const { messages } = req.body;
    if (!messages || !Array.isArray(messages)) {
      res.status(400).json({ error: 'Messages array is required' });
      return;
    }

    // Convert messages to Gemini format: { role, parts: [{ text }] }
    const formattedContents = messages.map((m: any) => ({
      role: m.role === 'user' ? 'user' : 'model',
      parts: [{ text: m.text }],
    }));

    const ai = getGeminiClient();

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: formattedContents,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });

    const responseText = response.text || "I apologize, but I am resting my mind at the moment. Can you please repeat your query?";
    
    res.json({ text: responseText });
  } catch (error: any) {
    console.error('Error in /api/chat:', error);
    // Return a descriptive error but handle missing keys gracefully
    if (error.message && error.message.includes('GEMINI_API_KEY')) {
      res.status(500).json({
        error: 'The AI guide is resting. Please configure the GEMINI_API_KEY in Settings > Secrets to enable Ayana to guide your meal.',
      });
    } else {
      res.status(500).json({ error: error.message || 'Failed to generate response' });
    }
  }
});

// Reservation booking API (Transient - stored in-memory on the server, mirrored in localStorage)
let serverReservations: any[] = [];

app.get('/api/reservations', (req: Request, res: Response) => {
  res.json(serverReservations);
});

app.post('/api/reservations', (req: Request, res: Response) => {
  const { name, email, phone, date, time, guestsCount, yurtType, specialRequests } = req.body;
  
  if (!name || !email || !phone || !date || !time || !guestsCount || !yurtType) {
    res.status(400).json({ error: 'All reservation fields are required' });
    return;
  }

  const newReservation = {
    id: `res-${Date.now()}`,
    name,
    email,
    phone,
    date,
    time,
    guestsCount: Number(guestsCount),
    yurtType,
    specialRequests,
    status: 'Confirmed', // Instant confirmation for guest delight
    createdAt: new Date().toISOString()
  };

  serverReservations.push(newReservation);
  res.status(201).json(newReservation);
});

// Vite Middleware Setup
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
