import type { Context, ConversationSnapshot, ObservableSnapshot, SessionBinding, SessionFace, SessionReference } from './contracts.ts';
export interface ContextEvent {
    type: string;
    seq: number;
    data: {
        inherited?: boolean;
        turn?: number | null;
        commandId?: string;
        sourceCommandId?: string;
        source?: {
            kind?: string;
        };
        content?: readonly {
            type: string;
            text?: string;
        }[];
        message?: {
            content: readonly {
                type: string;
                text?: string;
            }[];
        };
        summary?: readonly {
            type: string;
            text?: string;
        }[];
        shadowedSeqs?: readonly number[];
    };
    surfaceOp?: 'append' | {
        op: 'replace';
        startSeq: number;
        endSeq: number;
    };
}
export interface ContextEventWindow {
    entries: readonly {
        event: ContextEvent;
    }[];
    hasMore?: boolean;
}
export declare function contextEventSource(session: SessionFace | undefined): ObservableSnapshot<ContextEventWindow> | undefined;
/** A standalone /compact transaction can be newer than turn/end. Fork before
 * its opening lock while it is unfinished; the first-send delta can then carry
 * a checkpoint that commits later. Automatic compaction stays in the busy turn. */
export declare function unfinishedCompactionCut(session: SessionFace | undefined): number | undefined;
/** Restore also appends end-seed, but only inherited=true records a fork cut.
 * A saved copy resolves the cut before its original first-send snapshot. */
export declare function inheritedBoundaryOf(entries: readonly {
    event: {
        type: string;
        seq: number;
        data?: {
            inherited?: boolean;
        };
    };
}[], beforeSeq?: number): number | undefined;
/** The loaded window can lack the inherited marker; undefined means pending. */
export declare function inheritedBoundarySource(session: SessionFace | undefined): ObservableSnapshot<number | undefined> | undefined;
/** Reuse the native contiguous window, but verify coverage: the host swallows
 * page failures and a resolved loadThrough alone does not establish success. */
export declare function loadInheritedContext(session: SessionFace | undefined, boundarySeq: number | undefined): Promise<void>;
/** A legacy saved boundary can point into the child's own messages. Locate
 * the last durable seed marker independently of that unverified number. */
export declare function loadForkBoundary(session: SessionFace | undefined): Promise<number>;
/** Native root status includes approvals and questions, independently of running. */
export declare function sessionStatusSource(ctx: Context): ObservableSnapshot<ReadonlyMap<string, {
    running?: boolean;
    pendingInteraction?: unknown;
}>> | undefined;
/** Durable conversation content; local submission echoes are never part of this face. */
export interface ChatSource {
    subscribe(fn: () => void): () => void;
    getLegacy(): ConversationSnapshot | null;
    getLastTurnEnd?(): {
        seq: number;
        reason: string;
    } | undefined;
    getCompletedReplySeqs?(): readonly number[];
}
export interface ChatReplySnapshot {
    legacy?: ConversationSnapshot;
    timeline: {
        turnOrder: readonly number[];
        turns: ReadonlyMap<number, {
            end?: {
                data: {
                    reason: {
                        kind: string;
                    };
                };
            };
        }>;
    };
    locations: {
        getTurn(turn: number): readonly string[];
    };
    nodes: {
        get(key: string): {
            kind: string;
            data: {
                status?: string;
                finalNode?: {
                    seq: number;
                };
                blocks?: readonly {
                    kind: string;
                    text?: string;
                }[];
            };
        } | undefined;
    };
}
export declare function completedReplySeqsOf(state: ChatReplySnapshot): number[];
export declare function chatSourceOf(ctx: Context, binding: SessionBinding | undefined): ChatSource | undefined;
/** Retain the exact target generation on hosts that expose session ownership. */
export declare function retainSession(ctx: Context, sessionId: string, signal?: AbortSignal): SessionReference | undefined;
