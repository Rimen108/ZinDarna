import { MongoClient, Db } from "mongodb";

const mongoUri = process.env.MONGODB_URI;

if (!mongoUri) {
    throw new Error("MongoDB URI is missing in .env");
}

const client = new MongoClient(mongoUri);

let database: Db;

export async function connectMongoDB(): Promise<Db> {
    if (database) {
        return database;
    }

    await client.connect();

    database = client.db("ai_db");

    console.log("MongoDB connected successfully!");

    return database;
}

export function getMongoDB(): Db {
    if (!database) {
        throw new Error("MongoDB is not connected yet.");
    }

    return database;
}