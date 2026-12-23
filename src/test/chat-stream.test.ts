// @vitest-environment node
/** Runs the real chat handler and the chat client transport against stubbed vector-store and model responses. */

import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { TextStreamChatTransport, type UIMessage } from 'ai';

const VECTOR_HOST = 'vector.test';
const MODEL_HOST = 'api.groq.com';

const chunk = (delta: object, finish_reason: string | null = null) =>
  `data: ${JSON.stringify({
    id: 'c1',
    object: 'chat.completion.chunk',
    created: 1,
    model: 'llama-3.3-70b-versatile',
    choices: [{ index: 0, delta, finish_reason }],
  })}\n\n`;

const modelStream = () =>
  new Response(
    chunk({ role: 'assistant', content: 'Escrow ' }) + chunk({ content: 'holds funds.' }) + chunk({}, 'stop') + 'data: [DONE]\n\n',
    { headers: { 'Content-Type': 'text/event-stream' } }
  );

let modelResponse: () => Response;
let modelRequests: any[];
let handler: (req: Request) => Promise<Response>;

beforeEach(async () => {
  vi.resetModules();
  vi.stubEnv('GROQ_API_KEY', 'test-key');
  vi.stubEnv('UPSTASH_VECTOR_REST_URL', `https://${VECTOR_HOST}`);
  vi.stubEnv('UPSTASH_VECTOR_REST_TOKEN', 'test-token');
  modelRequests = [];
  modelResponse = modelStream;
  vi.stubGlobal('fetch', async (input: RequestInfo | URL, init?: RequestInit) => {
    const { host } = new URL(input instanceof Request ? input.url : String(input));
    if (host === VECTOR_HOST) {
      return Response.json({ result: [{ id: '1', score: 0.9, data: 'Escrow context.', metadata: { source: 'escrow.md' } }] });
    }
    if (host === MODEL_HOST) {
      modelRequests.push(JSON.parse(String(init?.body)));
      return modelResponse();
    }
    throw new Error(`Unexpected request to ${host}`);
  });
  handler = (await import('../../api/chat')).default;
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
});

const userMessage: UIMessage = { id: 'm1', role: 'user', parts: [{ type: 'text', text: 'What does escrow do?' }] };

const post = (messages: unknown) =>
  handler(new Request('https://docs.test/api/chat', { method: 'POST', body: JSON.stringify({ messages }) }));

describe('chat handler', () => {
  it('streams the model text and sends the question with the retrieved context', async () => {
    const response = await post([userMessage]);

    expect(response.status).toBe(200);
    expect(await response.text()).toBe('Escrow holds funds.');
    const [{ messages, stream }] = modelRequests;
    expect(stream).toBe(true);
    expect(messages[0].role).toBe('system');
    expect(messages[0].content).toContain('Escrow context.');
    expect(messages.at(-1)).toMatchObject({ role: 'user', content: 'What does escrow do?' });
  });

  it('returns no answer text when the model provider rejects the request', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    modelResponse = () => Response.json({ error: { message: 'Invalid API key', type: 'invalid_request_error' } }, { status: 401 });

    const response = await post([userMessage]);

    expect(await response.text().catch(() => '')).toBe('');
    expect(modelRequests).toHaveLength(1);
  });

  it('is readable by the transport the chat widget uses', async () => {
    const transport = new TextStreamChatTransport({
      api: 'https://docs.test/api/chat',
      fetch: async (url, init) => handler(new Request(url as string, init)),
    });

    const stream = await transport.sendMessages({
      trigger: 'submit-message',
      chatId: 'chat',
      messageId: undefined,
      messages: [userMessage],
      abortSignal: undefined,
    });

    let text = '';
    const reader = stream.getReader();
    for (let part = await reader.read(); !part.done; part = await reader.read()) {
      if (part.value.type === 'text-delta') text += part.value.delta;
    }
    expect(text).toBe('Escrow holds funds.');
  });
});
