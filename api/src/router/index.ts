import Fastify, { type FastifyInstance } from "fastify"
import FastifyMongo from "@fastify/mongodb"
import Mercurius, { type IResolvers } from "mercurius"

export class Router {
  private fastify: FastifyInstance

  public constructor(
    schema: string,
    resolvers: IResolvers<unknown, Mercurius.MercuriusContext>,
  ) {
    this.fastify = Fastify({ logger: true })

    this.fastify.register(FastifyMongo, {
      forceClose: true,
      url: process.env.MONGODB_URL || "",
    })

    this.fastify.register(Mercurius, {
      schema,
      resolvers,
      graphiql: true,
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
