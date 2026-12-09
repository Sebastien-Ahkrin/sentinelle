import { Router } from "./router/index.ts"

/*
await client.insert({
    title: "Training test",
    goal: "Training test goal",
    date: new Date(),
    arrows: {
      planned: 300,
      shot: 120,
    },
    focus: ["Alignment", "Anchor"],
    review: {
      mentalGoalRespected: 3,
      feeling: 4,
      notes: "",
    },
  })
 */

async function main() {
  const router = new Router()

  router.get("/", async (request, reply, database) => {
    const collection = database.db?.collection("training")
    return collection?.find().toArray()
  })

  router.listen(8080)
}

// oxlint-disable-next-line no-console
main().catch(console.error)
