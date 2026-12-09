import Fastify, {
  type FastifyInstance,
  type FastifyReply,
  type FastifyRequest,
} from "fastify"

import FastifyMongo, {
  type FastifyMongoNestedObject,
  type FastifyMongoObject,
} from "@fastify/mongodb"

type Database = FastifyMongoObject & FastifyMongoNestedObject

type RouterCallback = (
  request: FastifyRequest,
  reply: FastifyReply,
  database: Database,
) => Promise<unknown>

export class Router {
  private fastify: FastifyInstance

  public constructor() {
    this.fastify = Fastify({ logger: true })

    this.fastify.register(FastifyMongo, {
      forceClose: true,
      url: process.env.MONGODB_URL || "",
    })
  }

  public get(route: string, callback: RouterCallback) {
    this.fastify.get(route, (request, reply) => {
      return callback(request, reply, this.fastify.mongo)
    })
  }

  public listen(port = 8080) {
    this.fastify.listen({ port }, (error) => {
      if (error) {
        this.fastify.log.error(error)
        process.exit(1)
      }

      // oxlint-disable-next-line no-console
      console.log(`Listening on port ${port}`)
    })
  }
}
