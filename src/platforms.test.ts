import { describe, expect, it } from 'vitest';
import { FoPostClient } from './client.js';
import { PLATFORMS, aiTools } from './tools/ai.js';

const tools = aiTools(new FoPostClient({ apiKey: 'fp_test', baseUrl: 'https://api.fopost.com' }));

describe('AI tools', () => {
  it('lists every network the API connects', () => {
    expect(new Set(PLATFORMS).size).toBe(34);
  });

  it.each([
    ['generate_caption', {}],
    ['rewrite_for_platforms', { content: 'Hello' }],
    ['repurpose_url', { url: 'https://yourbrand.com/blog/launch' }],
  ])('%s accepts every network', (name, args) => {
    const tool = tools.find((t) => t.name === name)!;
    const parsed = tool.inputSchema.safeParse({ ...args, platforms: [...PLATFORMS] });
    expect(parsed.success).toBe(true);
  });
});
