/** Durable first-send marker, shared by the host projection and client reader. */
export declare const decodeSnapshotXml: (value: string) => string;
export declare function snapshotImages(text: string): readonly unknown[];
export declare function imageId(value: unknown): string | undefined;
export interface ImageBlock {
    type?: string;
    attachment?: unknown;
}
/** The native admission may normalize bytes again; persisted refs win over source ids. */
export declare function admittedSnapshotImages(snapshot: string, blocks: readonly ImageBlock[]): Map<string | undefined, unknown>;
/** Carried images are appended after the user's own attachments by native submit. */
export declare function withoutSnapshotImages<T extends ImageBlock>(blocks: readonly T[], snapshot: string): T[];
export declare function splitSnapshotPrefix(text: string): {
    snapshot: string;
    takenAt: string | null;
    boundarySeq?: number;
    rest: string;
} | null;
