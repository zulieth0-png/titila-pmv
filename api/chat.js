import { readFile } from 'node:fs/promises';
import path from 'node:path';

const MAX_MESSAGES = 20;
const MAX_CONTENT_LENGTH = 500;

/**
 * Parses req.body safely whether it arrives as a parsed JSON object, Buffer, or JSON string.
 * @param {unknown} rawBody
 * @returns {{ ok: true, data: Record<string, unknown> } | { ok: false, error: string }}
 */
function parseRequestBody(rawBody) {
  if (rawBody === undefined || rawBody === null) {
    return { ok: false, error: 'El cuerpo de la solicitud es obligatorio.' };
  }

  let parsed = rawBody;
  if (Buffer.isBuffer(rawBody)) {
    parsed = rawBody.toString('utf8');
  }

  if (typeof parsed === 'string') {
    if (!parsed.trim()) {
      return { ok: false, error: 'El cuerpo JSON no puede estar vacío.' };
    }
    try {
      parsed = JSON.parse(parsed);
    } catch {
      return { ok: false, error: 'JSON inválido en el cuerpo de la solicitud.' };
    }
  }

  if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
    return { ok: false, error: 'El cuerpo de la solicitud debe ser un objeto JSON válido.' };
  }

  return {
    ok: true,
    data: /** @type {Record<string, unknown>} */ (parsed),
  };
}

/**
 * Validates the incoming `{ messages }` payload against business constraints.
 * @param {Record<string, unknown>} body
 * @returns {{ ok: true, messages: Array<{ role: 'user' | 'assistant', content: string }> } | { ok: false, error: string }}
 */
function validateMessages(body) {
  const { messages } = body;

  if (!Array.isArray(messages) || messages.length === 0) {
    return { ok: false, error: 'El campo "messages" debe ser un arreglo no vacío.' };
  }

  if (messages.length > MAX_MESSAGES) {
    return { ok: false, error: `El campo "messages" admite máximo ${MAX_MESSAGES} mensajes.` };
  }

  /** @type {Array<{ role: 'user' | 'assistant', content: string }>} */
  const validatedMessages = [];
  let hasUserMessage = false;

  for (const item of messages) {
    if (typeof item !== 'object' || item === null || Array.isArray(item)) {
      return { ok: false, error: 'Cada mensaje debe ser un objeto válido.' };
    }

    const record = /** @type {Record<string, unknown>} */ (item);
    const { role, content } = record;

    if (role !== 'user' && role !== 'assistant') {
      return { ok: false, error: 'Cada mensaje debe tener role "user" o "assistant".' };
    }

    if (typeof content !== 'string') {
      return { ok: false, error: 'El contenido de cada mensaje debe ser texto.' };
    }

    const trimmed = content.trim();
    if (trimmed.length === 0) {
      return { ok: false, error: 'El contenido de cada mensaje no puede estar vacío.' };
    }

    if (trimmed.length > MAX_CONTENT_LENGTH) {
      return { ok: false, error: `Cada mensaje debe tener máximo ${MAX_CONTENT_LENGTH} caracteres.` };
    }

    if (role === 'user') {
      hasUserMessage = true;
    }

    validatedMessages.push({ role, content: trimmed });
  }

  if (!hasUserMessage) {
    return { ok: false, error: 'Debe incluir al menos un mensaje con role "user".' };
  }

  return { ok: true, messages: validatedMessages };
}

/**
 * Loads the advisor system prompt from `agent/asesor-titila.md`.
 * Uses cwd first and falls back to a URL relative to this module for serverless bundles.
 * @returns {Promise<string>}
 */
async function loadSystemInstruction() {
  const primaryPath = path.join(process.cwd(), 'agent', 'asesor-titila.md');

  try {
    const content = await readFile(primaryPath, 'utf8');
    return content.trim();
  } catch {
    const fallbackUrl = new URL('../agent/asesor-titila.md', import.meta.url);
    const content = await readFile(fallbackUrl, 'utf8');
    return content.trim();
  }
}

/**
 * Maps validated messages to Gemini `contents`, discarding leading assistant greetings.
 * @param {Array<{ role: 'user' | 'assistant', content: string }>} messages
 */
function toGeminiContents(messages) {
  const firstUserIndex = messages.findIndex((m) => m.role === 'user');
  const conversation = messages.slice(firstUserIndex);

  return conversation.map((m) => ({
    role: m.role === 'assistant' ? 'model' : 'user',
    parts: [{ text: m.content.trim() }],
  }));
}

/**
 * Concatenates text parts from the first Gemini candidate response.
 * @param {any} data
 * @returns {string}
 */
function extractReplyText(data) {
  const parts = data?.candidates?.[0]?.content?.parts;
  if (!Array.isArray(parts)) {
    return '';
  }

  return parts
    .filter((part) => typeof part?.text === 'string')
    .map((part) => part.text)
    .join('')
    .trim();
}

/**
 * Serverless endpoint handler for POST /api/chat.
 * @param {import('http').IncomingMessage & { method?: string, body?: unknown }} req
 * @param {import('http').ServerResponse & { status: (code: number) => any, json: (body: unknown) => any }} res
 */
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Método no permitido' });
  }

  const parsed = parseRequestBody(req.body);
  if (!parsed.ok) {
    return res.status(400).json({ error: parsed.error });
  }

  const validation = validateMessages(parsed.data);
  if (!validation.ok) {
    return res.status(400).json({ error: validation.error });
  }

  const apiKey = typeof process.env.GEMINI_API_KEY === 'string' ? process.env.GEMINI_API_KEY.trim() : '';
  const rawModel = typeof process.env.GEMINI_MODEL === 'string' ? process.env.GEMINI_MODEL.trim() : '';
  const normalizedModel = rawModel.replace(/^models\//, '').trim();

  if (!apiKey || !normalizedModel) {
    return res.status(500).json({ error: 'El servicio del asesor no está configurado.' });
  }

  let systemInstruction;
  try {
    systemInstruction = await loadSystemInstruction();
  } catch {
    return res.status(500).json({ error: 'El servicio del asesor no está configurado.' });
  }

  if (!systemInstruction) {
    return res.status(500).json({ error: 'El servicio del asesor no está configurado.' });
  }

  const contents = toGeminiContents(validation.messages);
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(normalizedModel)}:generateContent`;

  let geminiResponse;
  try {
    geminiResponse = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': apiKey,
      },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: systemInstruction }] },
        contents,
      }),
    });
  } catch {
    return res.status(502).json({ error: 'No se pudo obtener respuesta del asesor.' });
  }

  if (!geminiResponse.ok) {
    return res.status(502).json({ error: 'No se pudo obtener respuesta del asesor.' });
  }

  let data;
  try {
    data = await geminiResponse.json();
  } catch {
    return res.status(502).json({ error: 'No se pudo obtener respuesta del asesor.' });
  }

  const reply = extractReplyText(data);
  if (!reply) {
    return res.status(502).json({ error: 'No se pudo obtener respuesta del asesor.' });
  }

  return res.status(200).json({ reply });
}
