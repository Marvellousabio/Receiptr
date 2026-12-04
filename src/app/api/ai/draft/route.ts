import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenAI } from '@google/genai';
import { z } from 'zod';
import { createRateLimiter } from '@/lib/middleware/rateLimit';

const aiDraftLimiter = createRateLimiter({ windowMs: 60 * 1000, maxRequests: 10 });

const RequestSchema = z.object({
  prompt: z.string().trim().min(3, 'Describe what the document is for').max(2000, 'Description too long'),
  type: z.enum(['receipt', 'invoice']).optional(),
});

// What we ask Gemini to return. Unknown values come back as empty strings / 0
// and are listed in missingFields so the UI can highlight them.
const DraftSchema = z.object({
  type: z.enum(['receipt', 'invoice']),
  customerName: z.string(),
  items: z.array(z.object({
    description: z.string(),
    quantity: z.number(),
    price: z.number(),
  })),
  paymentMethod: z.enum(['Cash', 'Card', 'Transfer', 'Other']),
  dueDate: z.string(),
  notes: z.string(),
  terms: z.string(),
  missingFields: z.array(z.string()),
});

export type AiDraft = z.infer<typeof DraftSchema>;

const SYSTEM_PROMPT = `You turn a business owner's plain-language description into a receipt or invoice draft for a Nigerian small business (currency: Naira, ₦).

Rules:
- Only use facts stated in the description. Never invent customer names, prices or quantities.
- If a value is not given, use "" for text, 0 for price, 1 for quantity, and add the field name to missingFields
  (use these names: "customerName", "items", "items[N].price", "items[N].description", "dueDate").
- Prices are per unit in Naira. "5k" = 5000, "1.2m" = 1200000. If a total is given for several units, divide to get the unit price.
- type: "invoice" if the customer still has to pay (bill, invoice, owes, due), "receipt" if payment already happened. Use the hint if given.
- paymentMethod: Cash, Card, Transfer (bank transfer, POS transfer, sent money) or Other. Default "Cash" for receipts, "Other" for invoices.
- dueDate: YYYY-MM-DD, only for invoices. Resolve relative dates ("in 2 weeks", "end of month") from today's date. If an invoice gives no due date, use 14 days from today and do not mark it missing.
- notes: a short friendly note for the customer only if the description implies one, else "".
- terms: for invoices, short payment terms if mentioned (e.g. bank details, late fees), else "".
- Write item descriptions in clean title case, e.g. "Logo Design", "Bag of Rice (50kg)".`;

export async function POST(request: NextRequest) {
  const limited = aiDraftLimiter(request);
  if (limited) return limited;

  if (!process.env.GEMINI_API_KEY) {
    return NextResponse.json({ error: 'AI drafting is not configured' }, { status: 503 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 });
  }

  const parsed = RequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message ?? 'Invalid request' }, { status: 400 });
  }

  const { prompt, type } = parsed.data;
  const today = new Date().toISOString().slice(0, 10);

  try {
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    const response = await ai.models.generateContent({
      model: process.env.GEMINI_MODEL || 'gemini-2.5-flash',
      contents: `Today is ${today}.${type ? ` Document type hint: ${type}.` : ''}\n\nDescription:\n${prompt}`,
      config: {
        systemInstruction: SYSTEM_PROMPT,
        responseMimeType: 'application/json',
        responseJsonSchema: z.toJSONSchema(DraftSchema),
        temperature: 0.2,
      },
    });

    const draft = DraftSchema.safeParse(JSON.parse(response.text ?? ''));
    if (!draft.success) {
      return NextResponse.json({ error: 'The AI returned an incomplete draft. Try rephrasing.' }, { status: 502 });
    }

    const data = draft.data;
    // Sanitize numbers so the form never receives negatives or fractional quantities
    data.items = data.items
      .filter((item) => item.description.trim() || item.price > 0)
      .map((item) => ({
        description: item.description.trim().slice(0, 200),
        quantity: Math.max(1, Math.round(item.quantity) || 1),
        price: Math.max(0, Math.round(item.price * 100) / 100),
      }));
    if (data.items.length === 0 && !data.missingFields.includes('items')) {
      data.missingFields.push('items');
    }
    if (data.type === 'receipt') data.dueDate = '';

    return NextResponse.json({ draft: data });
  } catch (error) {
    console.error('AI draft error:', error);
    return NextResponse.json({ error: 'Could not generate a draft right now. Please try again.' }, { status: 502 });
  }
}
