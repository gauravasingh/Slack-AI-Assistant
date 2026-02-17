/**
 * Retriever Module
 *
 * This module handles semantic search over the indexed Slack messages.
 * It transforms user queries into relevant context for the LLM.
 *
 * WHY A RETRIEVER?
 * ----------------
 * The retriever is the "R" in RAG - it's responsible for:
 * 1. Understanding what the user is asking
 * 2. Finding relevant historical messages
 * 3. Ranking and filtering results
 * 4. Providing context to the LLM
 *
 * RETRIEVAL STRATEGIES:
 * ---------------------
 *
 * 1. BASIC RETRIEVAL:
 *    Query → Embed → Vector Search → Top K Results
 *    Simple but effective for most cases.
 *
 * 2. HYBRID RETRIEVAL:
 *    Combines vector search with keyword search.
 *    Better for specific terms that might not embed well.
 *
 * 3. CONTEXTUAL RETRIEVAL:
 *    Includes surrounding messages for context.
 *    Better for understanding threaded conversations.
 *
 * 4. FILTERED RETRIEVAL:
 *    Narrows search by metadata (channel, user, date).
 *    Essential for scoped queries like "What did John say?"
 *
 * RERANKING:
 * ----------
 * After initial retrieval, results can be reranked using:
 * - Cross-encoder models (more accurate, slower)
 * - LLM-based scoring (flexible, expensive)
 * - Reciprocal Rank Fusion (for hybrid search)
 *
 * EXAMPLE FLOW:
 * -------------
 * User: "What was the decision about the new database?"
 *   ↓
 * Embed query → Vector search → Find similar messages
 *   ↓
 * Results: [
 *   "We decided to go with PostgreSQL for its JSON support" (0.89)
 *   "The database migration will happen next quarter" (0.82)
 *   "MongoDB was considered but rejected" (0.78)
 * ]
 *   ↓
 * Provide to LLM as context
 */
/**
 * Retrieval options for customizing search behavior.
 */
export interface RetrievalOptions {
    limit?: number;
    minScore?: number;
    channelName?: string;
    channelId?: string;
    userId?: string;
    includeContext?: boolean;
    contextWindow?: number;
}
/**
 * Retrieved document with optional context.
 */
export interface RetrievedDocument {
    text: string;
    score: number;
    channelName: string;
    userName: string;
    timestamp: string;
    messageId: string;
    contextBefore?: string[];
    contextAfter?: string[];
    isThread: boolean;
    formatted: string;
}
/**
 * Retrieval response with metadata.
 */
export interface RetrievalResponse {
    query: string;
    results: RetrievedDocument[];
    totalFound: number;
    searchTimeMs: number;
}
/**
 * Retrieve relevant documents for a query.
 * This is the main function for semantic search.
 *
 * @param query - User's natural language query
 * @param options - Search options
 * @returns Retrieved documents with relevance scores
 *
 * @example
 * const results = await retrieve("What was decided about pricing?");
 * console.log(results.results[0].formatted);
 * // "[Jan 15 in #pricing] John: We decided to increase prices by 10%"
 */
export declare function retrieve(query: string, options?: RetrievalOptions): Promise<RetrievalResponse>;
/**
 * Build context string for LLM from retrieved documents.
 * Creates a formatted block of relevant historical messages.
 *
 * @param docs - Retrieved documents
 * @returns Formatted context string
 *
 * @example
 * const context = buildContextString(results.results);
 * // Returns:
 * // "## Relevant Slack History
 * //
 * // [Jan 15 in #engineering] John: We should use PostgreSQL
 * // [Jan 16 in #engineering] Sarah: Agreed, the JSON support is great
 * // ..."
 */
export declare function buildContextString(docs: RetrievedDocument[]): string;
/**
 * Retrieve and build context in one step.
 * Convenience function for common use case.
 *
 * @param query - User query
 * @param options - Retrieval options
 * @returns Context string ready for LLM
 */
export declare function retrieveContext(query: string, options?: RetrievalOptions): Promise<string>;
/**
 * Determine if a query would benefit from RAG.
 * Not all queries need historical context.
 *
 * HEURISTICS:
 * -----------
 * - Questions about past events → YES
 * - "What did X say about Y?" → YES
 * - Simple greetings → NO
 * - General knowledge questions → NO
 * - Task execution ("send message") → NO
 *
 * @param query - User query
 * @returns Whether RAG should be used
 */
export declare function shouldUseRAG(query: string): boolean;
/**
 * Parse query for metadata filters.
 * Extracts channel, user, and time filters from natural language.
 *
 * @param query - User query
 * @returns Extracted filters
 *
 * @example
 * parseQueryFilters("What did John say in #engineering?")
 * // { userName: "John", channelName: "engineering" }
 */
export declare function parseQueryFilters(query: string): {
    channelName?: string;
    userName?: string;
    timeFilter?: 'today' | 'week' | 'month' | 'all';
};
//# sourceMappingURL=retriever.d.ts.map