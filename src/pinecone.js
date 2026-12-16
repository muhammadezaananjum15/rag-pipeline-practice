import dotenv from "dotenv";
import { Pinecone } from "@pinecone-database/pinecone";
import { PineconeEmbeddings, PineconeStore } from "@langchain/pinecone";

dotenv.config();

process.env.PINECONE_API_KEY ??= process.env.PINE_CONE_API_KEY;

export const embeddings = new PineconeEmbeddings({
    model: "multilingual-e5-large",
});

const pc = new Pinecone({
    apiKey: process.env.PINECONE_API_KEY,
});

export const pineconeIndex = pc.Index(process.env.PINE_CONE_INDEX);
export const namespace = "about-me-info";

export const getVectorStore = async () => {
    return PineconeStore.fromExistingIndex(embeddings, {
        pineconeIndex,
        namespace,
    });
};
