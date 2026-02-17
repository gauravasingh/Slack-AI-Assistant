/**
 * Indexer Module
 *
 * This module handles the background indexing of Slack messages into the
 * vector database. It periodically fetches new messages, creates embeddings,
 * and stores them for semantic search.
 *
 * WHY BACKGROUND INDEXING?
 * ------------------------
 * - Real-time indexing would slow down message processing
 * - Batch processing is more efficient for embeddings
 * - Allows graceful handling of rate limits
 * - Can run during off-peak hours
 *
 * INDEXING STRATEGY:
 * ------------------
 * 1. Track last indexed timestamp per channel
 * 2. Fetch only new messages since last index
 * 3. Process in batches for efficiency
 * 4. Handle errors gracefully (retry logic)
 * 5. Skip already indexed messages (deduplication)
 *
 * WHAT GETS INDEXED:
 * ------------------
 * - Regular messages (not system messages)
 * - Thread replies
 * - Messages with meaningful content (> 10 chars)
 *
 * WHAT'S EXCLUDED:
 * ----------------
 * - Bot messages (optional, configurable)
 * - Empty messages or just emojis
 * - System messages (joins, leaves, etc.)
 * - Messages from archived channels
 */
/**
 * Start the background indexer.
 * Runs immediately, then on schedule.
 *
 * @example
 * startIndexer();
 * // Indexer now runs every hour
 */
export declare function startIndexer(): void;
/**
 * Stop the background indexer.
 */
export declare function stopIndexer(): void;
/**
 * Run a single indexing pass.
 * Fetches new messages from all accessible channels and indexes them.
 */
export declare function runIndex(): Promise<{
    indexed: number;
    errors: number;
}>;
/**
 * Manually trigger indexing of a specific channel.
 * Useful for on-demand indexing.
 *
 * @param channelId - Channel to index
 * @param channelName - Channel name
 */
export declare function indexChannelManually(channelId: string, channelName: string): Promise<{
    indexed: number;
    errors: number;
}>;
/**
 * Index a single message immediately.
 * Useful for real-time indexing of important messages.
 *
 * @param message - Message to index
 * @param channelId - Channel ID
 * @param channelName - Channel name
 */
export declare function indexSingleMessage(message: {
    ts: string;
    text: string;
    user?: string;
    thread_ts?: string;
}, channelId: string, channelName: string): Promise<boolean>;
/**
 * Get indexer status.
 */
export declare function getIndexerStatus(): {
    isRunning: boolean;
    channelsIndexed: number;
    lastIndexedTimestamps: Record<string, string>;
};
//# sourceMappingURL=indexer.d.ts.map