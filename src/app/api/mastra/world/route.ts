import { handleChatStream } from '@mastra/ai-sdk'
import { createUIMessageStreamResponse } from 'ai'
import { mastra } from '@/mastra'
import z from 'zod'

export async function POST(req: Request) {
  const params = await req.json()
  const stream = await handleChatStream({
    mastra,
    agentId: 'worldBuilder',
    params: {
      ...params,
      structuredOutput: z.object({
        result: z.string().describe('The result of the world simulation'),
        callTimes: z.number().describe('The number of times the world simulation was called'),
      }),
    },
  })
  return createUIMessageStreamResponse({ stream })
}
