import {PDFLoader} from "@langchain/community/document_loaders/fs/pdf";
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";
import { PineconeStore } from "@langchain/pinecone";

import {embeddings, pineconeIndex , namespace} from "./pinecone.js";
//load pdf file
const loader = new PDFLoader("data/Muhammad-Ezaan-Anjum.pdf");
const docs =  await loader.load();
console.log(docs[0].pageContent);

//chunks 
const textSplitter = new RecursiveCharacterTextSplitter({
    chunkSize: 1000,
    chunkOverlap: 200,
});

const chunks = await textSplitter.splitDocuments(docs);
console.log("done ",chunks);
//final 
await PineconeStore.fromDocuments(chunks, embeddings, {
    pineconeIndex: pineconeIndex,
    namespace: namespace,
});
console.log("ingest done");