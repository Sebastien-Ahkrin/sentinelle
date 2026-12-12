import { Router } from "./router/index.ts"

import { DateTimeResolver } from "graphql-scalars"
import { readFileSync } from "node:fs"
import { join } from "node:path"
import type { IResolvers } from "mercurius"

const schema = readFileSync(
  join(import.meta.dirname, "types", "schema.graphql"),
  "utf8",
)

const resolvers: IResolvers = {
  DateTime: DateTimeResolver,
  Query: {
    Trainings: async (_parent, _args, { app }) => {
      return app.mongo.db!.collection("trainings").find().toArray()
    },
  },
}

async function main() {
  const router = new Router(schema, resolvers)
  router.listen(8080)
}

// oxlint-disable-next-line no-console
main().catch(console.error)
