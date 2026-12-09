import { TrainingDatabase } from "./database/index.ts"

async function main() {
  const client = new TrainingDatabase()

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
}

main().catch()
