/**
 * MCP Tool Converter
 *
 * Converts MCP tool definitions to OpenAI function call format.
 * This allows the LLM to see and use MCP tools alongside Slack tools.
 *
 * MCP Tool Format:
 * {
 *   name: "create_issue",
 *   description: "Create a GitHub issue",
 *   inputSchema: {
 *     type: "object",
 *     properties: { ... },
 *     required: [...]
 *   }
 * }
 *
 * OpenAI Function Format:
 * {
 *   type: "function",
 *   function: {
 *     name: "github_create_issue",
 *     description: "Create a GitHub issue",
 *     parameters: {
 *       type: "object",
 *       properties: { ... },
 *       required: [...]
 *     }
 *   }
 * }
 */
import OpenAI from 'openai';
import { MCPTool } from './client.js';
/**
 * Convert a single MCP tool to OpenAI function format.
 */
export declare function mcpToolToOpenAI(tool: MCPTool & {
    serverName: string;
}): OpenAI.Chat.ChatCompletionTool;
/**
 * Convert multiple MCP tools to OpenAI function format.
 */
export declare function mcpToolsToOpenAI(tools: Array<MCPTool & {
    serverName: string;
}>): OpenAI.Chat.ChatCompletionTool[];
/**
 * Format MCP tool result for display.
 */
export declare function formatMCPResult(result: unknown): string;
//# sourceMappingURL=tool-converter.d.ts.map