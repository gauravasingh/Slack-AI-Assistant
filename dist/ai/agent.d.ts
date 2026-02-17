/**
 * RAG-Enhanced AI Agent with Long-Term Memory and MCP Integration
 *
 * This agent integrates:
 * 1. RAG (Retrieval Augmented Generation) - for Slack message history
 * 2. mem0 Long-Term Memory - for user preferences and context
 * 3. MCP (Model Context Protocol) - for GitHub, Notion, and other tools
 *
 * HOW MCP WORKS:
 * --------------
 * 1. On startup, connects to configured MCP servers (GitHub, Notion)
 * 2. Discovers available tools from each server
 * 3. Merges MCP tools with Slack tools for the LLM
 * 4. Routes tool calls to the appropriate handler
 *
 * EXAMPLE:
 * --------
 * User: "Create a GitHub issue for the login bug"
 * Agent: [calls github_create_issue tool]
 * Response: "Created issue #42: 'Fix login timeout bug'"
 */
import { Message } from '../core/database.js';
/**
 * Agent context passed to processing functions.
 */
export interface AgentContext {
    sessionId: string;
    userId: string;
    channelId: string | null;
    threadTs: string | null;
    channelName?: string;
    userName?: string;
}
/**
 * Agent response structure.
 */
export interface AgentResponse {
    content: string;
    shouldThread: boolean;
    ragUsed: boolean;
    sourcesCount: number;
    memoryUsed: boolean;
    memoriesCount: number;
}
/**
 * Process a message with RAG enhancement and Long-Term Memory.
 *
 * This is the main entry point for the agent. It:
 * 1. Retrieves relevant memories about the user
 * 2. Checks if RAG would help
 * 3. Retrieves relevant Slack history if needed
 * 4. Processes with LLM + tools
 * 5. Stores new memories from conversation
 * 6. Returns response
 */
export declare function processMessage(userMessage: string, context: AgentContext): Promise<AgentResponse>;
/**
 * Export for backward compatibility.
 */
export { processMessage as default };
/**
 * Summarize thread messages.
 * Used for the /summarize command.
 */
export declare function summarizeThread(messages: Message[], context: AgentContext): Promise<string>;
//# sourceMappingURL=agent.d.ts.map