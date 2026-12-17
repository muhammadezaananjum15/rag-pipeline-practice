# LangChain RAG Setup

A basic Node.js setup for building a Retrieval-Augmented Generation (RAG) application using LangChain, Groq, and Pinecone.

### Packages Used

- **@langchain/core** – Core LangChain functionality.
- **@langchain/groq** – Connects to Groq LLMs.
- **@langchain/community** – Community integrations, including PDFLoader.
- **@langchain/textsplitters** – Splits documents into smaller chunks.
- **@langchain/pinecone** – Stores and retrieves document embeddings.
- **@pinecone-database/pinecone** – Official Pinecone SDK.
- **pdf-parse** – PDF parsing support.

### Installation

```bash
npm install @langchain/core @langchain/groq @langchain/community @langchain/textsplitters @langchain/pinecone @pinecone-database/pinecone pdf-parse
```

This setup provides the foundation for processing PDFs, generating embeddings, storing vectors, and retrieving relevant information using LangChain and Groq.
