import { MongoClient } from "mongodb"
import type { Training } from "../types/training.ts"

const dbName = "sentinelle"

export class TrainingDatabase {
  private client: MongoClient

  public constructor() {
    this.client = new MongoClient(process.env.MONGODB_URL || "")
    void this.client.connect()

    // oxlint-disable-next-line no-console
    console.info("Successfully connected to the database")
  }

  private db() {
    return this.client.db(dbName)
  }

  public async collection(name: string) {
    const database = this.db()
    return database.collection(name)
  }

  public async insert(data: Training) {
    const collection = await this.collection("training")
    return collection.insertOne(data)
  }

  public async find(title: string, date: Date) {
    const collection = await this.collection("training")
    return collection.findOne({ title, date })
  }
}
