import dotenv from "dotenv";
dotenv.config();

import { Pinecone } from "@pinecone-database/pinecone";

process.env.PINECONE_API_KEY ??= process.env.PINE_CONE_API_KEY;

const indexName = process.env.PINE_CONE_INDEX;
if (!indexName) {
    throw new Error("PINE_CONE_INDEX must be set in the environment.");
}

const pc = new Pinecone({ apiKey: process.env.PINECONE_API_KEY });

await pc.createIndex({
    name: indexName,
    dimension: 1024,
    metric: "cosine",
    spec: { serverless: { cloud: "aws", region: "us-east-1" } },
    waitUntilReady: true,
});

console.log("Index created");