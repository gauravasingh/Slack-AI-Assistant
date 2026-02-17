export interface SlackMessage {
    ts: string;
    user: string;
    userName?: string;
    text: string;
    threadTs?: string;
    timestamp: Date;
    reactions?: {
        name: string;
        count: number;
    }[];
}
export interface SlackChannel {
    id: string;
    name: string;
    isPrivate: boolean;
    isMember: boolean;
}
export interface SlackUser {
    id: string;
    name: string;
    realName: string;
    email?: string;
}
/**
 * Get user info by ID
 */
export declare function getUserInfo(userId: string): Promise<SlackUser | null>;
/**
 * Find user by name, email, or display name
 */
export declare function findUser(query: string): Promise<SlackUser | null>;
/**
 * List all users in workspace
 */
export declare function listUsers(): Promise<SlackUser[]>;
/**
 * List all channels the bot has access to
 */
export declare function listChannels(): Promise<SlackChannel[]>;
/**
 * Find channel by name
 */
export declare function findChannel(nameOrId: string): Promise<SlackChannel | null>;
/**
 * Send a direct message to a user
 */
export declare function sendDirectMessage(userId: string, message: string): Promise<{
    success: boolean;
    ts?: string;
    error?: string;
}>;
/**
 * Send a message to a channel
 */
export declare function sendChannelMessage(channelId: string, message: string, threadTs?: string): Promise<{
    success: boolean;
    ts?: string;
    error?: string;
}>;
/**
 * Send message to user or channel by name
 */
export declare function sendMessage(target: string, message: string): Promise<{
    success: boolean;
    ts?: string;
    error?: string;
}>;
/**
 * Get conversation history from a channel
 */
export declare function getChannelHistory(channelId: string, limit?: number): Promise<SlackMessage[]>;
/**
 * Get DM history with a specific user
 */
export declare function getDMHistory(userId: string, limit?: number): Promise<SlackMessage[]>;
/**
 * Get conversation history with a user by name
 */
export declare function getConversationWith(userName: string, limit?: number): Promise<{
    user: SlackUser | null;
    messages: SlackMessage[];
}>;
/**
 * Get thread replies
 */
export declare function getThreadReplies(channelId: string, threadTs: string, limit?: number): Promise<SlackMessage[]>;
/**
 * Search messages (requires search:read scope - user token)
 * Note: Bot tokens can't search, so we do manual filtering
 */
export declare function searchMessages(query: string, channelId?: string, limit?: number): Promise<SlackMessage[]>;
/**
 * Format messages for AI context
 */
export declare function formatMessagesForContext(messages: SlackMessage[]): string;
/**
 * Create a permalink to a message
 */
export declare function getMessagePermalink(channelId: string, messageTs: string): Promise<string | null>;
/**
 * Schedule a message to be sent later
 */
export declare function scheduleMessage(target: string, message: string, sendAt: Date): Promise<{
    success: boolean;
    scheduledMessageId?: string;
    error?: string;
}>;
/**
 * List scheduled messages
 */
export declare function listScheduledMessages(channelId?: string): Promise<{
    id: string;
    channelId: string;
    text: string;
    postAt: Date;
}[]>;
/**
 * Delete a scheduled message
 */
export declare function deleteScheduledMessage(channelId: string, scheduledMessageId: string): Promise<{
    success: boolean;
    error?: string;
}>;
/**
 * Set a reminder for a user
 * Requires user token (xoxp-) with reminders:write scope
 * Falls back to scheduled DM if no user token
 */
export declare function setReminder(userId: string, text: string, time: Date | string): Promise<{
    success: boolean;
    reminderId?: string;
    error?: string;
    fallbackUsed?: boolean;
}>;
/**
 * List reminders for a user
 * Requires user token (xoxp-) with reminders:read scope
 */
export declare function listReminders(): Promise<{
    id: string;
    text: string;
    time: Date;
    complete: boolean;
}[]>;
/**
 * Delete a reminder
 * Requires user token (xoxp-) with reminders:write scope
 */
export declare function deleteReminder(reminderId: string): Promise<{
    success: boolean;
    error?: string;
}>;
//# sourceMappingURL=actions.d.ts.map