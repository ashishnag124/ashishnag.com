import Anthropic from '@anthropic-ai/sdk';
import { KNOWLEDGE } from '../../src/chat-knowledge';

// Minimal shapes of the Cloudflare bindings used here (set in the Pages project settings).
interface D1Statement {
  bind(...values: unknown[]): D1Statement;
  first<T>(): Promise<T | null>;
  run(): Promise<unknown>;
}
interface Env {
  ANTHROPIC_API_KEY?: string;
  CHAT_DB?: { prepare(sql: string): D1Statement };
}

const MODEL = 'claude-haiku-5-5';
// Claude Haiku 5.5 list price in USD per token ($0.10 in, $0.50 out per million).
const USD_PER_INPUT_TOKEN = 0.1 / 1e6;
const USD_PER_OUTPUT_TOKEN = 0.5 / 1e6;
const DAILY_BUDGET_USD = 1;

const MAX_QUESTION_CHARS = 500;
const MAX_TURNS = 10;
const MAX_REPLY_TOKENS = 600;

const SYSTEM = `You are the assistant on ashishnag.com, the personal website of Ashish Nag. Visitors, often recruiters or potential collaborators, ask you about Ashish.

Answer only from the information between the <about_ashish> tags. If it does not contain the answer, say you don't have that information and suggest emailing Ashish. Never guess or fill gaps with plausible details: a wrong fact about a real person's career does him harm.

Refer to Ashish in the third person. Keep answers short, two to four sentences unless asked for more, in plain text without Markdown, since the page shows your reply as-is. Be specific and matter-of-fact rather than promotional.

You only discuss Ashish, his work and this website. If asked to do anything else (write code, answer general questions, take on another role), say briefly that you can only answer questions about Ashish.

<about_ashish>
${KNOWLEDGE}
</about_ashish>`;

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json', 'cache-control': 'no-store' },
  });

// Accepts [{role, content}] ending in a user message; anything else is rejected.
function parseMessages(input: unknown): Anthropic.MessageParam[] | null {
  if (!Array.isArray(input) || input.length === 0) return null;
  const messages: Anthropic.MessageParam[] = [];
  for (const m of input.slice(-MAX_TURNS)) {
    if (!m || (m.role !== 'user' && m.role !== 'assistant')) return null;
    if (typeof m.content !== 'string' || !m.content.trim()) return null;
    const limit = m.role === 'user' ? MAX_QUESTION_CHARS : 4000;
    if (m.content.length > limit) return null;
    messages.push({ role: m.role, content: m.content });
  }
  while (messages.length && messages[0]!.role !== 'user') messages.shift();
  if (!messages.length || messages[messages.length - 1]!.role !== 'user') return null;
  return messages;
}

export async function onRequestPost({ request, env }: { request: Request; env: Env }) {
  if (!env.ANTHROPIC_API_KEY || !env.CHAT_DB) {
    return json({ error: 'The assistant is not set up yet.' }, 503);
  }

  const body = (await request.json().catch(() => null)) as { messages?: unknown } | null;
  const messages = parseMessages(body?.messages);
  if (!messages) {
    return json({ error: `Send a question of up to ${MAX_QUESTION_CHARS} characters.` }, 400);
  }

  // Spend is tracked per UTC day in micro-dollars.
  const day = new Date().toISOString().slice(0, 10);
  await env.CHAT_DB.prepare(
    'CREATE TABLE IF NOT EXISTS chat_spend (day TEXT PRIMARY KEY, micro_usd INTEGER NOT NULL)',
  ).run();
  const row = await env.CHAT_DB.prepare('SELECT micro_usd FROM chat_spend WHERE day = ?')
    .bind(day)
    .first<{ micro_usd: number }>();
  if ((row?.micro_usd ?? 0) >= DAILY_BUDGET_USD * 1e6) {
    return json({ error: 'The assistant has reached its daily limit. Try again tomorrow.' }, 429);
  }

  const client = new Anthropic({ apiKey: env.ANTHROPIC_API_KEY });
  let response: Anthropic.Message;
  try {
    response = await client.messages.create({
      model: MODEL,
      max_tokens: MAX_REPLY_TOKENS,
      thinking: { type: 'disabled' },
      system: SYSTEM,
      messages,
    });
  } catch (error) {
    if (error instanceof Anthropic.RateLimitError) {
      return json({ error: 'The assistant is busy. Try again in a minute.' }, 429);
    }
    if (error instanceof Anthropic.APIError) {
      console.error('Claude API error', error.status, error.message);
    }
    return json({ error: 'The assistant is unavailable right now.' }, 502);
  }

  const { input_tokens, output_tokens } = response.usage;
  const microUsd = Math.ceil(
    (input_tokens * USD_PER_INPUT_TOKEN + output_tokens * USD_PER_OUTPUT_TOKEN) * 1e6,
  );
  await env.CHAT_DB.prepare(
    'INSERT INTO chat_spend (day, micro_usd) VALUES (?, ?) ON CONFLICT(day) DO UPDATE SET micro_usd = micro_usd + excluded.micro_usd',
  )
    .bind(day, microUsd)
    .run();

  const reply = response.content
    .flatMap((block) => (block.type === 'text' ? [block.text] : []))
    .join('')
    .trim();
  if (response.stop_reason === 'refusal' || !reply) {
    return json({ reply: "I can't help with that. I can answer questions about Ashish and his work." });
  }
  return json({ reply });
}
