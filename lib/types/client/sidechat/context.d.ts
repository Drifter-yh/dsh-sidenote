import { type SnapshotEntry } from './snapshot.ts';
import { inheritedBoundaryOf } from '../host/chat.ts';
/** Read-only rows have event identities, independent of the native side flow. */
export interface ContextEntry extends SnapshotEntry {
    key: string;
    messageKey?: string;
    images?: readonly unknown[];
}
export declare function contextEntriesOf(nodes: readonly unknown[]): ContextEntry[];
/** A committed checkpoint replaces the inherited prefix, not its surviving tail. */
export declare function contextHistory(history: readonly ContextEntry[], progress: readonly SnapshotEntry[]): readonly ContextEntry[];
/** Saving preserves the latest side chat's reading cut. An active side chat
 * freezes its first own snapshot after afterSeq. Restore markers never establish ownership. */
export declare function savedContextOf(nodes: readonly unknown[], events: Parameters<typeof inheritedBoundaryOf>[0], hasMore?: boolean, afterSeq?: number): {
    boundarySeq: number;
    content: readonly {
        type?: string;
        text?: string;
        attachment?: unknown;
    }[] | undefined;
    snapshot: string;
    takenAt: string | null;
    rest: string;
} | undefined;
