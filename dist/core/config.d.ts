import { z } from 'zod';
declare const ConfigSchema: z.ZodObject<{
    slack: z.ZodObject<{
        botToken: z.ZodString;
        appToken: z.ZodString;
        userToken: z.ZodOptional<z.ZodString>;
        signingSecret: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        botToken: string;
        appToken: string;
        userToken?: string | undefined;
        signingSecret?: string | undefined;
    }, {
        botToken: string;
        appToken: string;
        userToken?: string | undefined;
        signingSecret?: string | undefined;
    }>;
    ai: z.ZodObject<{
        anthropicApiKey: z.ZodOptional<z.ZodString>;
        openaiApiKey: z.ZodOptional<z.ZodString>;
        defaultModel: z.ZodDefault<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        defaultModel: string;
        anthropicApiKey?: string | undefined;
        openaiApiKey?: string | undefined;
    }, {
        anthropicApiKey?: string | undefined;
        openaiApiKey?: string | undefined;
        defaultModel?: string | undefined;
    }>;
    rag: z.ZodObject<{
        enabled: z.ZodDefault<z.ZodBoolean>;
        embeddingModel: z.ZodDefault<z.ZodString>;
        vectorDbPath: z.ZodDefault<z.ZodString>;
        indexIntervalHours: z.ZodDefault<z.ZodNumber>;
        maxResults: z.ZodDefault<z.ZodNumber>;
        minSimilarity: z.ZodDefault<z.ZodNumber>;
    }, "strip", z.ZodTypeAny, {
        enabled: boolean;
        embeddingModel: string;
        vectorDbPath: string;
        indexIntervalHours: number;
        maxResults: number;
        minSimilarity: number;
    }, {
        enabled?: boolean | undefined;
        embeddingModel?: string | undefined;
        vectorDbPath?: string | undefined;
        indexIntervalHours?: number | undefined;
        maxResults?: number | undefined;
        minSimilarity?: number | undefined;
    }>;
    memory: z.ZodObject<{
        enabled: z.ZodDefault<z.ZodBoolean>;
        extractionModel: z.ZodDefault<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        enabled: boolean;
        extractionModel: string;
    }, {
        enabled?: boolean | undefined;
        extractionModel?: string | undefined;
    }>;
    app: z.ZodObject<{
        logLevel: z.ZodDefault<z.ZodEnum<["debug", "info", "warn", "error"]>>;
        databasePath: z.ZodDefault<z.ZodString>;
        maxHistoryMessages: z.ZodDefault<z.ZodNumber>;
        sessionTimeoutMinutes: z.ZodDefault<z.ZodNumber>;
    }, "strip", z.ZodTypeAny, {
        logLevel: "debug" | "info" | "warn" | "error";
        databasePath: string;
        maxHistoryMessages: number;
        sessionTimeoutMinutes: number;
    }, {
        logLevel?: "debug" | "info" | "warn" | "error" | undefined;
        databasePath?: string | undefined;
        maxHistoryMessages?: number | undefined;
        sessionTimeoutMinutes?: number | undefined;
    }>;
    security: z.ZodObject<{
        dmPolicy: z.ZodDefault<z.ZodEnum<["open", "pairing", "allowlist"]>>;
        allowedUsers: z.ZodDefault<z.ZodArray<z.ZodString, "many">>;
        allowedChannels: z.ZodDefault<z.ZodArray<z.ZodString, "many">>;
    }, "strip", z.ZodTypeAny, {
        dmPolicy: "open" | "pairing" | "allowlist";
        allowedUsers: string[];
        allowedChannels: string[];
    }, {
        dmPolicy?: "open" | "pairing" | "allowlist" | undefined;
        allowedUsers?: string[] | undefined;
        allowedChannels?: string[] | undefined;
    }>;
    features: z.ZodObject<{
        threadSummary: z.ZodDefault<z.ZodBoolean>;
        taskScheduler: z.ZodDefault<z.ZodBoolean>;
        reactions: z.ZodDefault<z.ZodBoolean>;
        typingIndicator: z.ZodDefault<z.ZodBoolean>;
    }, "strip", z.ZodTypeAny, {
        threadSummary: boolean;
        taskScheduler: boolean;
        reactions: boolean;
        typingIndicator: boolean;
    }, {
        threadSummary?: boolean | undefined;
        taskScheduler?: boolean | undefined;
        reactions?: boolean | undefined;
        typingIndicator?: boolean | undefined;
    }>;
}, "strip", z.ZodTypeAny, {
    slack: {
        botToken: string;
        appToken: string;
        userToken?: string | undefined;
        signingSecret?: string | undefined;
    };
    ai: {
        defaultModel: string;
        anthropicApiKey?: string | undefined;
        openaiApiKey?: string | undefined;
    };
    rag: {
        enabled: boolean;
        embeddingModel: string;
        vectorDbPath: string;
        indexIntervalHours: number;
        maxResults: number;
        minSimilarity: number;
    };
    memory: {
        enabled: boolean;
        extractionModel: string;
    };
    app: {
        logLevel: "debug" | "info" | "warn" | "error";
        databasePath: string;
        maxHistoryMessages: number;
        sessionTimeoutMinutes: number;
    };
    security: {
        dmPolicy: "open" | "pairing" | "allowlist";
        allowedUsers: string[];
        allowedChannels: string[];
    };
    features: {
        threadSummary: boolean;
        taskScheduler: boolean;
        reactions: boolean;
        typingIndicator: boolean;
    };
}, {
    slack: {
        botToken: string;
        appToken: string;
        userToken?: string | undefined;
        signingSecret?: string | undefined;
    };
    ai: {
        anthropicApiKey?: string | undefined;
        openaiApiKey?: string | undefined;
        defaultModel?: string | undefined;
    };
    rag: {
        enabled?: boolean | undefined;
        embeddingModel?: string | undefined;
        vectorDbPath?: string | undefined;
        indexIntervalHours?: number | undefined;
        maxResults?: number | undefined;
        minSimilarity?: number | undefined;
    };
    memory: {
        enabled?: boolean | undefined;
        extractionModel?: string | undefined;
    };
    app: {
        logLevel?: "debug" | "info" | "warn" | "error" | undefined;
        databasePath?: string | undefined;
        maxHistoryMessages?: number | undefined;
        sessionTimeoutMinutes?: number | undefined;
    };
    security: {
        dmPolicy?: "open" | "pairing" | "allowlist" | undefined;
        allowedUsers?: string[] | undefined;
        allowedChannels?: string[] | undefined;
    };
    features: {
        threadSummary?: boolean | undefined;
        taskScheduler?: boolean | undefined;
        reactions?: boolean | undefined;
        typingIndicator?: boolean | undefined;
    };
}>;
export type Config = z.infer<typeof ConfigSchema>;
export declare const config: {
    slack: {
        botToken: string;
        appToken: string;
        userToken?: string | undefined;
        signingSecret?: string | undefined;
    };
    ai: {
        defaultModel: string;
        anthropicApiKey?: string | undefined;
        openaiApiKey?: string | undefined;
    };
    rag: {
        enabled: boolean;
        embeddingModel: string;
        vectorDbPath: string;
        indexIntervalHours: number;
        maxResults: number;
        minSimilarity: number;
    };
    memory: {
        enabled: boolean;
        extractionModel: string;
    };
    app: {
        logLevel: "debug" | "info" | "warn" | "error";
        databasePath: string;
        maxHistoryMessages: number;
        sessionTimeoutMinutes: number;
    };
    security: {
        dmPolicy: "open" | "pairing" | "allowlist";
        allowedUsers: string[];
        allowedChannels: string[];
    };
    features: {
        threadSummary: boolean;
        taskScheduler: boolean;
        reactions: boolean;
        typingIndicator: boolean;
    };
};
export {};
//# sourceMappingURL=config.d.ts.map