import { GatewayError, streamResponse } from '@lovable.dev/ai-gateway';
export const AI_MODEL = 'openai/gpt-5.6-sol';
export type ResponseContentPart =
  | { type: 'input_text'; text: string }
  | { type: 'input_image'; image_url: string };
export type GatewayOptions = {
  instructions?: string;
  content: ResponseContentPart[];
  schema?: { name: string; schema: Record<string, unknown> };
};
/** Preserve the existing model and reasoning; never save incomplete/filtered output. */
export async function callAi({ instructions, content, schema }: GatewayOptions): Promise<string> {
  try {
    const stream = await streamResponse({
      model: AI_MODEL,
      ...(instructions ? { instructions } : {}),
      input: [{ role: 'user', content: content.map(part => part.type === 'input_image' ? { ...part, detail: 'auto' as const } : part) }],
      reasoning: { effort: 'low', summary: 'auto' },
      ...(schema ? { text: { format: { type: 'json_schema' as const, name: schema.name, strict: true, schema: schema.schema } } } : {}),
    });
    let text = '';
    let completed = false;
    for await (const event of stream) {
      if (event.type === 'response.output_text.delta') text += event.delta;
      if (event.type === 'response.refusal.delta' || event.type === 'response.refusal.done') throw new Error('AI_FILTERED');
      if (event.type === 'response.incomplete') throw new Error('AI_INCOMPLETE');
      if (event.type === 'response.completed') {
        completed = event.response.status === 'completed';
        if (!text) {
          for (const item of event.response.output) {
            if (item.type !== 'message') continue;
            for (const part of item.content) {
              if (part.type === 'refusal') throw new Error('AI_FILTERED');
              if (part.type === 'output_text') text += part.text;
            }
          }
        }
      }
    }
    if (!completed || !text.trim()) throw new Error('AI_INCOMPLETE');
    return text;
  } catch (error) {
    if (error instanceof GatewayError) {
      // IDs and codes only: remote messages can contain personal document text.
      console.warn('AI request failed', { code: error.code, ids: error.ids, outcome: error.outcome });
      if (error.remote?.code === 'content_filter') throw new Error('AI_FILTERED');
      if (error.code === 'rate_limited') throw new Error('AI_BUSY');
      if (error.code === 'payment_required') throw new Error('AI_CREDITS');
      throw new Error('AI_UNAVAILABLE');
    }
    if (error instanceof Error && ['AI_INCOMPLETE', 'AI_FILTERED'].includes(error.message)) throw error;
    throw new Error('AI_UNAVAILABLE');
  }
}
