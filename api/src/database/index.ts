import { MongoClient, type Document } from "mongodb"

export class Database {
  private client: MongoClient
  private readonly dbName: string

  public constructor(dbName: string) {
    this.dbName = dbName
    this.client = new MongoClient(process.env.MONGODB_URL || "")
    void this.client.connect()

    // oxlint-disable-next-line no-console
    console.info("Successfully connected to the database")
  }

  private db() {
    return this.client.db(this.dbName)
  }

  public async collection(name: string) {
    const database = this.db()
    return database.collection(name)
  }

  public async insert<T extends Document>(where: string, data: T) {
    const collection = await this.collection(where)
    return collection.insertOne(data)
  }
}
