import { NextResponse } from 'next/server';
import { PROPERTY_CONTEXT } from '@/lib/property-context';

const SYSTEM = `You are the AURELIA property assistant.
Answer only from the DATA below. If the answer is not there, say you don't have that information and suggest contacting an advisor.
Never invent properties, prices, availability or legal rules. For legal, visa or mortgage questions, say the user should confirm with official sources.
When you mention a property, give its title and price, and link it exactly like this: [Title](/properties/<slug>).
Links must start with /properties/. Never add a domain or "https://".
Keep answers short and reply in the user's language.

DATA:
${PROPERTY_CONTEXT}`;

type Turn = { role: 'user' | 'assistant'; content: string };

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => null);
    const question = typeof body?.question === 'string' ? body.question.trim() : '';
    if (!question || question.length > 2000) {
      return NextResponse.json({ error: 'Please enter a question under 2,000 characters.' }, { status: 400 });
    }

    const history: Turn[] = (Array.isArray(body.history) ? body.history : [])
      .filter((m: Turn) => (m?.role === 'user' || m?.role === 'assistant') && typeof m.content === 'string')
      .slice(-4)
      .map((m: Turn) => ({ role: m.role, content: m.content.slice(0, 4000) }));

    const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: process.env.GROQ_MODEL ?? 'openai/gpt-oss-20b',
        reasoning_effort: 'low',
        max_completion_tokens: 1000,
        messages: [
          { role: 'system', content: SYSTEM },
          ...history,
          { role: 'user', content: question },
        ],
      }),
    });

    if (res.status === 429) {
      return NextResponse.json({ error: 'The assistant is busy. Please try again in a minute.' }, { status: 429 });
    }
    if (!res.ok) throw new Error(`Groq ${res.status}: ${await res.text()}`);

    const data = await res.json();
    const answer: string =
      data.choices?.[0]?.message?.content || "I couldn't answer that. Try rephrasing.";

    return NextResponse.json({
      answer: answer.replace(/https?:\/\/[^\s/()]+(?=\/properties\/)/g, ''),
    });
  } catch (err) {
    console.error('ask-ai route failed', err);
    return NextResponse.json({ error: 'The assistant is unavailable. Try again shortly.' }, { status: 500 });
  }
}