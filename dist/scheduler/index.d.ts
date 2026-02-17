import { ScheduledTask } from '../core/database.js';
declare class TaskScheduler {
    private checkInterval;
    private isRunning;
    start(): void;
    stop(): void;
    scheduleTask(userId: string, channelId: string, description: string, scheduledTime?: Date | null, cronExpression?: string | null, threadTs?: string | null): Promise<ScheduledTask>;
    private setupCronJob;
    private processPendingTasks;
    private executeTask;
    getUserTasks(userId: string): ScheduledTask[];
    cancelTask(taskId: number, userId: string): boolean;
}
export declare const taskScheduler: TaskScheduler;
export declare function parseRelativeTime(expression: string): Date | null;
export declare function toCronExpression(expression: string): string | null;
export {};
//# sourceMappingURL=index.d.ts.map