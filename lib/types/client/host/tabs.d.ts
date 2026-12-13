import type { Context, NativeTabRecord } from './contracts.ts';
/** Read actual layout membership, including tabs whose bodies have not mounted. */
export declare function nativeTabsOf(ctx: Context, sessionId: string): readonly Pick<NativeTabRecord, "id" | "kind" | "title" | "contentId">[];
export declare function activeNativeTabOf(ctx: Context): Pick<NativeTabRecord, "id" | "kind" | "title" | "contentId"> | undefined;
/** An async action must not close a replacement restored under the same tab id. */
export declare function closeNativeTab(tab: Pick<NativeTabRecord, 'signal' | 'actions'>): void;
/** Public TabDomain navigation revision: 0 means restored/seeded, positive
 * means opened by address. Unknown shapes cannot reclaim another generation. */
export declare function isRestoredNativeTab(record: NativeTabRecord): boolean;
