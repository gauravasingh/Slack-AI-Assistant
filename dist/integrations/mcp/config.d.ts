/**
 * MCP Configuration
 *
 * Loads MCP server configurations from:
 * 1. mcp-config.json file (if exists)
 * 2. Environment variables (fallback)
 *
 * CONFIGURATION FILE FORMAT:
 * --------------------------
 * {
 *   "servers": [
 *     {
 *       "name": "github",
 *       "command": "npx",
 *       "args": ["-y", "@modelcontextprotocol/server-github"],
 *       "env": {
 *         "GITHUB_PERSONAL_ACCESS_TOKEN": "ghp_..."
 *       }
 *     },
 *     {
 *       "name": "notion",
 *       "command": "npx",
 *       "args": ["-y", "@modelcontextprotocol/server-notion"],
 *       "env": {
 *         "NOTION_API_TOKEN": "secret_..."
 *       }
 *     }
 *   ]
 * }
 */
export interface MCPServerConfig {
    name: string;
    command: string;
    args?: string[];
    env?: Record<string, string>;
}
export interface MCPConfig {
    servers: MCPServerConfig[];
}
/**
 * Load MCP configuration.
 *
 * Priority:
 * 1. mcp-config.json in project root
 * 2. Environment variables (MCP_GITHUB_TOKEN, MCP_NOTION_TOKEN)
 */
export declare function loadMCPConfig(): MCPConfig;
/**
 * Validate MCP configuration.
 */
export declare function validateMCPConfig(config: MCPConfig): string[];
//# sourceMappingURL=config.d.ts.map