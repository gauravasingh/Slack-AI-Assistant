import { App } from '@slack/bolt';
import { WebClient } from '@slack/web-api';
export declare const slackApp: App<import("@slack/bolt").StringIndexed>;
export declare const webClient: WebClient;
export declare function startSlackApp(): Promise<void>;
export declare function stopSlackApp(): Promise<void>;
//# sourceMappingURL=bot.d.ts.map