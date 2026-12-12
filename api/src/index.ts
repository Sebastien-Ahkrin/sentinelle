import { Router } from "./router/index.ts"

import { DateTimeResolver } from "graphql-scalars"
import { readFileSync } from "node:fs"
import { join } from "node:path"
import type { Training } from "./types/training.ts"

const schema = readFileSync(
  join(import.meta.dirname, "types", "schema.graphql"),
  "utf8",
)

const resolvers = {
  DateTime: DateTimeResolver,
  Query: {
    Training: async (): Promise<Training> => {
      return {
        title: "Séance du Samedi 12/12",
        goal: "Confiance",
        date: new Date(),
        arrows: {
          planned: 60,
          shot: 180,
        },
        focus: ["ancrage"],
      }
    },
  },
}

async function main() {
  const router = new Router(schema, resolvers)
  router.listen(8080)
}

// oxlint-disable-next-line no-console
main().catch(console.error)
