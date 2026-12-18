import { Router } from "./router/index.ts"

import { DateTimeResolver } from "graphql-scalars"
import { readFileSync } from "node:fs"
import { join } from "node:path"
import type { IResolvers } from "mercurius"
import { type TrainingInput } from "./types/training.ts"

import { ObjectId } from "mongodb"

import { updateArrowsShot, trainingInput } from "./types/validation/input.ts"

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
  Mutation: {
    createTraining: async (_, args, { app }) => {
      const { input } = args as { input: TrainingInput }
      const { data, error } = trainingInput.safeParse(input)

      if (error) {
        throw new Error(error.message)
      }

      const result = await app.mongo.db!.collection("trainings").insertOne(data)

      return result.insertedId
    },
    updateArrowsShot: async (_, args, { app }) => {
      const { data, error } = updateArrowsShot.safeParse(args)

      if (error) {
        throw new Error(error.message)
      }

      return app.mongo.db!.collection("trainings").findOneAndUpdate(
        { _id: new ObjectId(data.id) },
        {
          $set: {
            "arrows.shot": data.shot,
          },
        },
      )
    },
  },
}

async function main() {
  const router = new Router(schema, resolvers)
  router.listen(8080)
}

// oxlint-disable-next-line no-console
main().catch(console.error)
