/**
 * mem0 Memory Client
 *
 * This module integrates mem0.ai for long-term user memory.
 * mem0 automatically extracts facts from conversations and stores them,
 * enabling personalized AI experiences across sessions.
 *
 * HOW IT WORKS:
 * -------------
 * 1. After each conversation, we pass messages to mem0
 * 2. mem0 uses an LLM to extract facts (e.g., "User is working on Q4 launch")
 * 3. Facts are stored in a vector database for semantic retrieval
 * 4. Before responding, we retrieve relevant memories for context
 *
 * EXAMPLE:
 * --------
 * Conversation: "I'm Alex, a senior engineer working on payments"
 *
 * mem0 extracts:
 * - "Name is Alex"
 * - "Role is senior engineer"
 * - "Working on payments project"
 *
 * Later query: "What should I focus on?"
 * Retrieves: memories about current project → personalized response
 */
export interface MemoryItem {
    id: string;
    memory: string;
    userId?: string;
    metadata?: Record<string, unknown>;
    createdAt?: string;
    updatedAt?: string;
    score?: number;
}
export interface AddMemoryResult {
    results: MemoryItem[];
}
export interface SearchMemoryResult {
    results: MemoryItem[];
}
/**
 * Initialize the mem0 memory client.
 *
 * Uses mem0 Cloud API with MEM0_API_KEY.
 */
export declare function initializeMemory(): Promise<void>;
/**
 * Add memories from a conversation.
 * mem0 will automatically extract facts from the messages.
 *
 * @param messages - Conversation messages
 * @param userId - Slack user ID
 * @param metadata - Optional metadata
 *
 * @example
 * await addMemory([
 *   { role: 'user', content: "I'm working on the API redesign" },
 *   { role: 'assistant', content: "Great! How can I help with the API?" }
 * ], 'U12345');
 * // Extracts: "User is working on API redesign"
 */
export declare function addMemory(messages: Array<{
    role: string;
    content: string;
}>, userId: string, metadata?: Record<string, unknown>): Promise<MemoryItem[]>;
/**
 * Search for relevant memories.
 * Uses semantic search to find memories related to the query.
 *
 * @param query - Search query
 * @param userId - Slack user ID
 * @param limit - Max results
 *
 * @example
 * const memories = await searchMemory("current project", "U12345");
 * // Returns: [{ memory: "User is working on API redesign", score: 0.89 }]
 */
export declare function searchMemory(query: string, userId: string, limit?: number): Promise<MemoryItem[]>;
/**
 * Get all memories for a user.
 *
 * @param userId - Slack user ID
 */
export declare function getAllMemories(userId: string): Promise<MemoryItem[]>;
/**
 * Delete a specific memory.
 *
 * @param memoryId - Memory ID to delete
 */
export declare function deleteMemory(memoryId: string): Promise<boolean>;
/**
 * Delete all memories for a user.
 *
 * @param userId - Slack user ID
 */
export declare function deleteAllMemories(userId: string): Promise<boolean>;
/**
 * Build a context string from memories for the LLM.
 *
 * @param memories - Array of memories
 * @returns Formatted context string
 */
export declare function buildMemoryContext(memories: MemoryItem[]): string;
/**
 * Check if memory is initialized and available.
 */
export declare function isMemoryEnabled(): boolean;
/**
 * Get memory system status.
 */
export declare function getMemoryStatus(): {
    enabled: boolean;
    initialized: boolean;
};
//# sourceMappingURL=client.d.ts.map