/**
 * MCP (Model Context Protocol) Client Manager
 *
 * Manages connections to MCP servers (GitHub, Notion, etc.)
 * and provides a unified interface for tool discovery and execution.
 *
 * HOW IT WORKS:
 * -------------
 * 1. On startup, spawns configured MCP servers as child processes
 * 2. Communicates via stdio (stdin/stdout JSON-RPC)
 * 3. Discovers available tools from each server
 * 4. Routes tool calls to the appropriate server
 *
 * EXAMPLE:
 * --------
 * User: "Create a GitHub issue for the login bug"
 *
 * 1. Agent sees MCP tool: github_create_issue
 * 2. Agent calls: executeMCPTool('github', 'create_issue', {...})
 * 3. MCP client sends request to GitHub server
 * 4. Server creates issue via GitHub API
 * 5. Returns: "Created issue #42"
 */
export interface MCPTool {
    name: string;
    description: string;
    inputSchema: {
        type: 'object';
        properties: Record<string, unknown>;
        required?: string[];
    };
}
/**
 * Initialize all configured MCP servers.
 */
export declare function initializeMCP(): Promise<void>;
/**
 * Get all available tools from all connected MCP servers.
 * Returns tools with server prefix (e.g., "github_create_issue").
 */
export declare function getAllMCPTools(): Array<MCPTool & {
    serverName: string;
}>;
/**
 * Execute a tool on an MCP server.
 *
 * @param serverName - Name of the MCP server
 * @param toolName - Name of the tool (without server prefix)
 * @param args - Tool arguments
 */
export declare function executeMCPTool(serverName: string, toolName: string, args: Record<string, unknown>): Promise<unknown>;
/**
 * Parse a prefixed tool name (e.g., "github_create_issue")
 * into server name and tool name.
 */
export declare function parseToolName(prefixedName: string): {
    serverName: string;
    toolName: string;
} | null;
/**
 * Check if MCP is initialized with any servers.
 */
export declare function isMCPEnabled(): boolean;
/**
 * Get list of connected server names.
 */
export declare function getConnectedServers(): string[];
/**
 * Shutdown all MCP servers.
 */
export declare function shutdownMCP(): Promise<void>;
//# sourceMappingURL=client.d.ts.map