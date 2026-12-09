import mongoose from "mongoose";

export class MongoConnection {
  constructor(private readonly uri: string) {}

  async connect(): Promise<void> {
    await mongoose.connect(this.uri);
    console.log("MongoDB conectado");
  }

  async disconnect(): Promise<void> {
    await mongoose.disconnect();
  }
}
