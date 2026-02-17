/**
 * Slack AI Assistant v2 - Main Entry Point
 *
 * This is the entry point for the advanced Slack AI Assistant with:
 * - RAG (Retrieval Augmented Generation) for semantic search
 * - mem0 Long-Term Memory for personalization
 * - MCP (Model Context Protocol) for GitHub, Notion integration
 * - Background message indexing
 * - Tool-using AI agent
 *
 * STARTUP SEQUENCE:
 * -----------------
 * 1. Load configuration from environment
 * 2. Initialize database (SQLite for sessions)
 * 3. Initialize vector store (ChromaDB for RAG)
 * 4. Initialize memory system (mem0)
 * 5. Initialize MCP servers (GitHub, Notion)
 * 6. Start background indexer (if RAG enabled)
 * 7. Start Slack bot
 * 8. Handle graceful shutdown
 */
export {};
//# sourceMappingURL=main.d.ts.map