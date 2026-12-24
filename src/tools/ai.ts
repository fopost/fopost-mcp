import { z } from 'zod';
import type { FoPostClient } from '../client.js';
import type { ToolDefinition } from '../types.js';

// The list GET /v1/platforms answers.
export const PLATFORMS = [
  'twitter',
  'instagram',
  'instagram-business',
  'facebook',
  'linkedin',
  'linkedin-page',
  'tiktok',
  'youtube',
  'bluesky',
  'threads',
  'mastodon',
  'lemmy',
  'pinterest',
  'snapchat',
  'telegram',
  'twitch',
  'discord',
  'slack',
  'reddit',
  'tumblr',
  'dribbble',
  'mewe',
  'devto',
  'hashnode',
  'medium',
  'substack',
  'google-business',
  'kick',
  'listmonk',
  'wordpress',
  'nostr',
  'whop',
  'skool',
  'whatsapp',
] as const;

const PLATFORM_ENUM = z.enum(PLATFORMS);

export function aiTools(client: FoPostClient): ToolDefinition[] {
  return [
    {
      name: 'generate_caption',
      description:
        'Generate or improve a social media caption with AI. Optionally pass current draft text and target platforms for tone-aware output. Costs 1 AI credit.',
      inputSchema: z.object({
        current_caption: z.string().optional(),
        platforms: z.array(PLATFORM_ENUM).optional(),
        char_limit: z.number().int().optional(),
        workspace_id: z.string().uuid().optional(),
      }),
      async execute(input) {
        return client.post('/v1/ai/generate-caption', input);
      },
    },

    {
      name: 'rewrite_for_platforms',
      description:
        'Rewrite a piece of content for one or more target platforms, applying platform-specific tone and length constraints. Costs 1 AI credit per platform.',
      inputSchema: z.object({
        content: z.string(),
        platforms: z.array(PLATFORM_ENUM).min(1),
        tone: z.string().optional().describe('Optional user-defined tone override'),
        workspace_id: z.string().uuid().optional(),
      }),
      async execute(input) {
        return client.post('/v1/ai/rewrite', input);
      },
    },

    {
      name: 'repurpose_url',
      description:
        'Fetch a blog/article URL and generate one optimized post per requested platform in a single call. Costs 6 AI credits per call regardless of platform count.',
      inputSchema: z.object({
        url: z.string().url(),
        platforms: z.array(PLATFORM_ENUM).min(1),
        workspace_id: z.string().uuid().optional(),
      }),
      async execute(input) {
        return client.post('/v1/ai/repurpose-url', input);
      },
    },

    {
      name: 'get_ai_credits',
      description: 'Show the current AI credit balance, usage this period, and reset date.',
      inputSchema: z.object({}),
      async execute() {
        return client.get('/v1/ai/credits');
      },
    },
  ];
}
