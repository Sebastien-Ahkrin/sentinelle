import { Database } from "./database/index.ts"

async function main() {
  const client = new Database("sentinelle")

  await client.insert("training", {
    title: "Training test",
    arrows: 5,
  })
}

main().catch()
