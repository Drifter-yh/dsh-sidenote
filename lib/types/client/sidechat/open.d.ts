/** Entry orchestration: focus the selected side chat, explicitly create a new
 * native tab, or reopen the original child. Layout membership belongs to DSH. */
import type { Context, SidebarTab } from '../host/contracts.ts';
import { type SideChatMeta } from './model.ts';
export { sidebarRightOf } from '../host/sidebar.ts';
/** The selected native side tab wins; when viewing another kind, use the last side tab. */
export declare function sideChatTabsOf(ctx: Context, sessionId: string): {
    meta: import("./metaStore.ts").SideChatMetaRecord | undefined;
    id: string;
    kind: string;
    title: string;
    contentId?: string | undefined;
}[];
export declare function sideChatTargetTab(ctx: Context, sessionId: string): {
    meta: import("./metaStore.ts").SideChatMetaRecord | undefined;
    id: string;
    kind: string;
    title: string;
    contentId?: string | undefined;
} | undefined;
/**
 * 从最新快照读一个 Tab（meta 合并写入前的读取面；布局即注册表）。
 * 直连腿：metaStore 是 meta 权威（原生布局无 meta 面）。
 */
export declare function readTab(ctx: Context, sessionId: string, tabId: string): SidebarTab | undefined;
/**
 * 为 sessionId 新建或聚焦一个侧边聊天 Tab；draftText 给出时写入其草稿。
 * @returns false = 未能打开（调用方保持自己的流程）。
 */
export declare function openOrFocusSideChat(ctx: Context, sessionId: string, draftText?: string): boolean;
/** Explicit creation always mints another native tab and an independent child. */
export declare function createSideChat(ctx: Context, sessionId: string, draftText?: string): boolean;
/**
 * 桥接/命令的目标预览：askInSideChat 此时若执行会落在哪个 Tab 的标题
 * （既有并存 = 最后一个；无 = 即将新建的首个标题）。用于编辑器上标明
 * 「发送至：侧边 N」。会话不在屏上/状态缺失时返回 undefined。
 */
export declare function sideChatTargetTitle(ctx: Context, sessionId: string): string | undefined;
/**
 * 重开最近关闭的侧边聊天（D3 后悔药）：开 Tab + meta 预置 childId/
 * parentSessionId——面板挂载后走绑定恢复路径（不重新 fork）。
 * 会话本体必须仍 archived 在列（若被清理，面板落「会话已不存在」态——
 * 有现成错误态兜着）。
 * opts.topic（Delivery_05）：内容身份随恢复走——否则重开后 reconcile
 * 铸造的是无 topic 的新记录，身份丢一次关闭就回不来了。
 */
export declare function reopenSideChat(ctx: Context, sessionId: string, childId: string, opts?: {
    title?: string;
    topic?: string;
    savedMeta?: SideChatMeta & {
        number?: number;
    };
}): boolean;
