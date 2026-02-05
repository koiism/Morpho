import { Mastra } from '@mastra/core/mastra'
import { PinoLogger } from '@mastra/loggers'
import { worldsAgent } from './agents/payload-agents'
import { worldBuilderAgent } from './agents/world-builder'
import { MongoDBStore } from '@mastra/mongodb'

export const mastra = new Mastra({
  workflows: {},
  agents: {
    default: worldsAgent,
    worldBuilder: worldBuilderAgent,
  },
  storage: new MongoDBStore({
    id: 'default',
    url: process.env.MONGODB_URI!,
    dbName: process.env.MONGODB_DB_NAME!,
  }),
  logger: new PinoLogger({
    name: 'Mastra',
    level: 'info',
  }),
})
