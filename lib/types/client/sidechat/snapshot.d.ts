/** Mainline progress after the actual fork cut. Chat retains an audit trail;
 * committed compaction replacements determine the effective context instead. */
import { type ImageBlock } from '../../snapshotProtocol.ts';
import type { Context } from '../host/contracts.ts';
import { type ContextEventWindow } from '../host/chat.ts';
/** 快照里的一拍（当前 turn 的一段内容）。 */
export interface SnapshotEntry {
    kind: 'checkpoint' | 'request' | 'reply' | 'thinking' | 'tool' | 'streaming';
    text: string;
    images?: readonly unknown[];
    /** tool 拍携带工具名。 */
    toolName?: string;
    unfinished?: boolean;
}
/** Read the plugin's persisted progress block as plain, expandable content. */
export declare function snapshotEntriesFromText(text: string, content?: readonly ImageBlock[]): SnapshotEntry[];
/** Chat is an audit transcript, not the model surface. A committed checkpoint
 * replaces explicit surface identities; its retained tail can have LOWER seqs
 * than the checkpoint itself. Never truncate that tail by timestamp or max seq. */
export declare function effectiveContextNodes(nodes: readonly unknown[], window: ContextEventWindow | undefined, throughSeq?: number): {
    nodes: readonly unknown[];
    checkpointSeq?: number;
};
/** Effective context → readable snapshot entries. A new checkpoint carries its
 * surviving tail; otherwise only nodes after the child's inherited cut are added. */
export declare function snapshotEntriesOf(nodes: readonly unknown[], partial?: unknown, boundarySeq?: number, runningCalls?: readonly unknown[], committedSeq?: number): SnapshotEntry[];
/** 拍序列 → 协议块文本（拼进首条侧边消息前缀的形态）。 */
export declare function serializeSnapshot(entries: readonly SnapshotEntry[], takenAt: Date, boundarySeq?: number): string;
/** 协议块标记（WI-03 呈现层据此把快照从气泡提升到继承卡）。 */
export declare const SNAPSHOT_BLOCK_MARK = "<mainline-progress-snapshot";
/**
 * 现取主线进展；即使当前没有文字进展也记录发送时间并消费首次快照。
 * 只有主线投影尚不可读时返回 null。
 */
export declare function buildMainlineSnapshot(ctx: Context, parentSessionId: string, now?: Date, boundarySeq?: number): string | null;
/** A cold parent may expose only its tail page. Do not permanently freeze that
 * partial view into the first side prompt. A newer checkpoint needs its full
 * retained surface (which can contain older seqs); replay it from shared history. */
export declare function loadMainlineSnapshot(ctx: Context, parentSessionId: string, boundarySeq: number): Promise<string>;
export { splitSnapshotPrefix } from '../../snapshotProtocol.ts';
