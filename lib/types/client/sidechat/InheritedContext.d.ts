import type { SnapshotEntry } from './snapshot.ts';
import type { ContextEntry } from './context.ts';
export interface InheritedContextData {
    sessionId: string;
    boundarySeq?: number;
    contextPending?: boolean;
    history: readonly ContextEntry[];
    loadImage?: (attachment: unknown) => Promise<string>;
    loadProgressImage?: (attachment: unknown) => Promise<string>;
    progress?: {
        entries: SnapshotEntry[];
        takenAt?: string | null;
    };
    loadContext?: () => Promise<void>;
    loadError?: string;
}
/** Side and saved sessions share the same reader and its local scroll owner. */
export declare function InheritedContext({ context }: {
    context: InheritedContextData;
}): import("react").JSX.Element;
