import type { Context, SessionFace } from '../host/contracts.ts';
/** One read model for inherited history, live preview and the accepted snapshot.
 * Durable events win on reload; the accepted value bridges projection latency. */
export declare function useMainContext(ctx: Context, parentSessionId: string, childId: string | undefined, session: SessionFace | undefined, snapshotOnly: boolean, forkedMidTurn: boolean): {
    boundarySeq: number | undefined;
    childChat: import("../host/chat.ts").ChatSource | undefined;
    messages: import("../chat/transcript.ts").ChatMessage[];
    history: readonly import("./context.ts").ContextEntry[];
    progress: {
        entries: import("./snapshot.ts").SnapshotEntry[];
        takenAt: string | null;
    } | {
        entries: import("./snapshot.ts").SnapshotEntry[];
        takenAt?: undefined;
    } | undefined;
    loadContext: () => Promise<void>;
    loadImage: ((attachment: unknown) => Promise<string>) | undefined;
    loadProgressImage: ((attachment: unknown) => Promise<string>) | undefined;
    firstSendPrefix: () => Promise<{
        images?: {
            sessionId: string;
            attachments: readonly unknown[];
        } | undefined;
        text: string;
    } | null>;
    accept: () => void;
    contextPending: boolean;
};
