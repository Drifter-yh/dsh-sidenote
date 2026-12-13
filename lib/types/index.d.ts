/** Legacy reflow endpoint retained for clients already open during an update.
 * New composers send context with the native message in one queue/steer admission.
 * Keep the trust fence and old source identity for those clients and history. */
import type { IncomingHttpHeaders } from 'node:http';
export { Config } from './settings.ts';
declare module '@deepseek-ai/dsh-llm/message' {
    interface MessageSourceMap {
        'dsh-sidenote': {
            readonly kind: 'dsh-sidenote';
            readonly form: 'notice';
            readonly summary: string;
        };
    }
}
/** Plugin identity for cordis.yml rows. */
export declare const name = "dsh-sidenote";
interface HttpRequestLike {
    headers: IncomingHttpHeaders;
    [Symbol.asyncIterator](): AsyncIterator<string | Uint8Array>;
}
interface HttpResponseLike {
    writeHead(status: number, headers?: Record<string, string>): void;
    end(body?: string | Uint8Array): void;
}
interface HostContext {
    get(name: string): unknown;
    effect(fn: () => void | (() => void), label?: string): unknown;
    fiber?: unknown;
}
/** reflow 注入处理：父会话 agent 在 → inject；不在 → ok:false（客户端回落搭车）。
 *  导出供单测（宿主 handler 的 fence/校验/降级路径）。 */
export declare function makeReflowHandler(ctx: HostContext): (req: HttpRequestLike, res: HttpResponseLike) => Promise<void>;
export declare function apply(ctx: unknown): void;
