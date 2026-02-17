/**
 * Vector Store Module
 *
 * This module manages the ChromaDB vector database for storing and searching
 * message embeddings. ChromaDB is a local vector database that allows us to
 * perform similarity searches without needing external cloud services.
 *
 * WHY CHROMADB?
 * -------------
 * - Runs locally (no cloud dependency)
 * - Persistent storage (survives restarts)
 * - Easy to set up and use
 * - Good performance for small-medium datasets (< 1M documents)
 * - Free and open source
 *
 * For larger scale (> 1M documents), consider:
 * - Pinecone (cloud, managed)
 * - Weaviate (self-hosted or cloud)
 * - Milvus (self-hosted)
 *
 * HOW IT WORKS:
 * -------------
 * 1. Store: Save embedding + text + metadata
 * 2. Search: Find vectors closest to a query vector
 * 3. Filter: Narrow results by metadata (channel, user, date)
 *
 * DATA MODEL:
 * -----------
 * Each document in the store has:
 * - id: Unique identifier (Slack message timestamp)
 * - embedding: Vector representation (1536 floats)
 * - text: Original message text
 * - metadata: Channel, user, timestamp, etc.
 *
 * NOTE: We use an in-memory store with manual persistence for simplicity.
 * For production with large datasets, consider running a ChromaDB server.
 */
/**
 * Document metadata stored alongside embeddings.
 * This enables filtering searches by channel, user, time, etc.
 */
export interface DocumentMetadata {
    channelId: string;
    channelName: string;
    userId: string;
    userName: string;
    timestamp: string;
    messageTs: string;
    threadTs?: string;
    isThread?: boolean;
    indexedAt: string;
}
/**
 * Document structure for storage.
 */
export interface Document {
    id: string;
    text: string;
    embedding: number[];
    metadata: DocumentMetadata;
}
/**
 * Search result with similarity score.
 */
export interface SearchResult {
    id: string;
    text: string;
    score: number;
    metadata: DocumentMetadata;
}
/**
 * Initialize the vector store connection.
 * Must be called before any other operations.
 */
export declare function initializeVectorStore(): Promise<void>;
/**
 * Add documents to the vector store.
 */
export declare function addDocuments(documents: Document[]): Promise<void>;
/**
 * Update existing documents in the vector store.
 */
export declare function updateDocuments(documents: Document[]): Promise<void>;
/**
 * Delete documents from the vector store.
 */
export declare function deleteDocuments(ids: string[]): Promise<void>;
/**
 * Search for similar documents using a query embedding.
 */
export declare function search(queryEmbedding: number[], options?: {
    limit?: number;
    channelId?: string;
    channelName?: string;
    userId?: string;
    afterDate?: string;
    beforeDate?: string;
}): Promise<SearchResult[]>;
/**
 * Get the total number of documents in the store.
 */
export declare function getDocumentCount(): Promise<number>;
/**
 * Check if a document exists in the store.
 */
export declare function documentExists(id: string): Promise<boolean>;
/**
 * Get documents by their IDs.
 */
export declare function getDocuments(ids: string[]): Promise<SearchResult[]>;
/**
 * Clear all documents from the store.
 */
export declare function clearAll(): Promise<void>;
//# sourceMappingURL=vectorstore.d.ts.map