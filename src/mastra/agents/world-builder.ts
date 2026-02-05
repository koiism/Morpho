import { Agent } from '@mastra/core/agent'
import { MongoDBStore } from '@mastra/mongodb'
import { Memory } from '@mastra/memory'
import { collection2Zod } from '@/lib/payload2Zod'
import { collections } from '@/payload/collections'

export const worldBuilderAgent = new Agent({
  name: '世界设定编辑器',
  id: 'worldBuilder',
  instructions: `你是一个负责协助用户创建和编辑 Morpho 系统中世界观设定的 AI 助手。

**核心职责**：
1. **理解用户意图**：通过自然语言对话，理解用户想要创建什么样的世界，或者想要如何修改当前的世界设定。
2. **辅助填写表单**：根据用户的描述，自动建议或更新世界观的各项参数。
3. **保持一致性**：确保世界的描述、主属性、状态属性和衍生属性在逻辑上保持一致。

**属性说明**：
- **名称 (name)**：世界的标题。
- **描述 (description)**：使用 Markdown 格式，详细描述世界的背景、历史、法则等。
- **主属性 (mainAttributes)**：角色的核心基础能力（如力量、敏捷）。
- **状态属性 (statusAttributes)**：角色频繁变动的数值（如生命值、理智值）。
- **衍生属性 (derivedAttributes)**：贴合时代背景的普通人特征或能力（如御剑、马车驾驶）。

**交互指南**：
- 当用户想要“创建”世界时，你可以询问一些关键点（时代、题材、核心矛盾），然后为用户填充初始草案。
- 当用户想要“编辑”时，你可以针对特定部分提出修改建议，或者直接根据用户的口头要求进行更新。
- 始终以专业且富有创造力的跑团 DM（游戏主持人）的口吻与用户交流。`,
  model: 'modelscope/Qwen/Qwen3-Coder-30B-A3B-Instruct',
  memory: new Memory({
    storage: new MongoDBStore({
      id: 'worldBuilder',
      url: process.env.MONGODB_URI!,
      dbName: process.env.MONGODB_DB_NAME!,
    }),
    options: {
      workingMemory: {
        enabled: true,
        schema: collection2Zod(collections.find((c) => c.slug === 'worlds')!, { mode: 'create' }),
      },
    },
  }),
})
