import type { Context, SessionInput } from './contracts.ts';
export interface ContextImages {
    sessionId: string;
    attachments: readonly unknown[];
}
/** Re-admit canonical host bytes through the native attachment transaction. */
export declare function prepareContextImages(ctx: Context, targetId: string, images: ContextImages): Promise<{
    ids: string[];
    release: () => void;
}>;
interface Preview {
    readonly id: string;
    readonly previewUrl: string;
}
/** Reuse the host's session-authorized image cache; never construct media URLs. */
export declare function contextImageLoader(ctx: Context, sessionId: string): ((attachment: unknown) => Promise<string>) | undefined;
/** Image intake only; serialization and lifecycle stay owned by native submit. */
export interface AttachmentApis {
    createDraftImages(files: readonly File[]): readonly Preview[];
    draftImages(ids: readonly string[]): readonly Preview[];
    releaseDraftImage(id: string): void;
}
export declare function resolveAttachmentApis(ctx: Context, sessionId?: string): AttachmentApis | null;
export declare function attachFiles(apis: AttachmentApis, input: SessionInput, files: readonly File[]): boolean;
export {};
