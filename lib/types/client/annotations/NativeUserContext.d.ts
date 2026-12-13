import type { Context } from '../host/contracts.ts';
import { type ProtocolPrefix } from './format.ts';
interface HistoryNode {
    kind: string;
    seq: number;
    source?: {
        kind?: string;
    };
    content?: readonly {
        type: string;
        text?: string;
    }[];
}
/** Injected notices and their following human input are one admitted batch.
 * Project its reflows into that bubble without changing or resending history. */
export declare function injectedReflowPrefix(nodes: readonly HistoryNode[], seq: number): string;
/** One prefix node leaves the body, @ references and attachments to the host. */
export declare const sentContextRule: {
    id: string;
    order: number;
    match(text: string, from: number): {
        id: string;
        start: number;
        end: number;
        data: ProtocolPrefix;
    } | undefined;
};
export declare function SentContext({ protocol, interactive }: {
    protocol: ProtocolPrefix;
    interactive?: boolean;
}): import("react").JSX.Element | null;
export declare function ContextTextNode({ node, interactive }: {
    node: {
        data: ProtocolPrefix;
    };
    interactive: boolean;
}): import("react").JSX.Element;
/** 0.2.0's pending bubbles/queue do not expose a text renderer slot. Keep
 * native rows intact and project only their protocol prefix into our seat. */
export declare function LegacyPendingContexts({ queue }: {
    queue?: {
        root: HTMLElement;
        texts: readonly string[];
    };
}): import("react").JSX.Element;
/** Keep contextual chips inside the native bubble on both main and side chat.
 * Inherited snapshots are rendered once by the shared context reader. */
export declare function registerUserContext(ctx: Context): void;
export {};
