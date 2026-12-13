import type { SnapshotEntry } from './snapshot.ts';
import type { ContextEntry } from './context.ts';
/** This region alone owns context scrolling. It never moves the native side
 * conversation, and it mounts even before that conversation has any messages. */
export declare function ContextProgress({ id, history, entries, live, loading, error, onRetry, loadImage, loadProgressImage }: {
    id: string;
    history: readonly ContextEntry[];
    entries: readonly SnapshotEntry[];
    live: boolean;
    loading: boolean;
    error?: string;
    onRetry: () => void;
    loadImage?: (attachment: unknown) => Promise<string>;
    loadProgressImage?: (attachment: unknown) => Promise<string>;
}): import("react").JSX.Element;
