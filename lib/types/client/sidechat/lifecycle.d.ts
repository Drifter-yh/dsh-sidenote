/**
 * 侧边聊天的宿主接线层（L3）：fork 编排 / 归档 / 模型同步 / Tab meta 读写 /
 * 面板展开 / 会话窗口打开。SideChatPanel（L2）只调这里的编排函数，
 * 不直接碰宿主 RPC（WI-00 分层纪律：L2 无直接宿主调用）。
 *
 * off-face 探测纪律：session.open()、store.update 均为运行时可达但契约不
 * 保证的面——就地 feature-check + 吞错降级，并登记进 host/probes.ts。
 */
import type { Context, SessionFace } from '../host/contracts.ts';
import { type SideChatMeta } from './model.ts';
import type { AnnotationStore } from '../annotations/model.ts';
export { openSession } from '../host/navigation.ts';
export { projectedModelSelection, remoteSessionFace, readModelSelection, writeModelSelection, readModelName, listModels, switchModel } from '../host/models.ts';
export { chatSourceOf, retainSession } from '../host/chat.ts';
/** 主线运行或等待交互时，首条侧聊消息补充 fork 切点之后的进展。 */
export declare function sessionBusyOf(ctx: Context, sessionId: string): boolean;
/**
 * 首开编排：暂缓新增列表行 → fork → 登记隐藏身份/meta →
 * 旧宿主归档（best-effort）→ 模型跟随主会话（best-effort）。
 * fork 失败抛错（面板组件转错误态）；后两步失败只告警不阻断。
 *
 * 首条侧边消息固定发送时的上下文，补充实际切点之后的进展；
 * 主线零完成轮（fork-unavailable）退化为 create 纯快照会话（snapshotOnly）。
 * @returns fork/创建出的子会话 id。
 */
export declare function forkAndRegister(ctx: Context, parentSessionId: string, tabId: string, signal?: AbortSignal): Promise<string>;
/**
 * Tab meta 读-改-写。双腿：直连原生腿的 meta 在自有 metaStore（原生无
 * updateTab 面，布局 memory-only）；legacy 腿在布局快照 + betterSidebar.updateTab。
 * 分腿判据统一为 directNativeLeg（对抗性审查 m1：判据单点化——metaStore
 * 有无记录不能再当判据，否则记录缺失时 childId 登记会静默落到 no-op 的
 * legacy 面）。直连腿记录缺失 = 异常态（reconcile 应先已建）：warn 并 no-op。
 */
export declare function updateTabMeta(ctx: Context, sessionId: string, tabId: string, mutate: (meta: SideChatMeta) => SideChatMeta): void;
/**
 * 写入内容身份（Delivery_05）：meta 双腿写 + legacy 腿补标题 patch
 * （native 芯片标题槽订阅 metaStore，meta 落库即免费响应；legacy 标题是
 * 布局快照里的静态字段，必须显式 patch；topic 在时编号不参与标题，
 * 故 legacy 侧无需反推编号）。sticky 守卫沉在 mutate 里（同帧连发两次
 * submit 时面板侧 ref 守卫有相位差，审查 L2）。
 */
export declare function setSideChatTopic(ctx: Context, sessionId: string, tabId: string, topic: string): void;
/** Close the captured occurrence; a background save must not change the foreground. */
export declare function saveSideChatSession(ctx: Context, childId: string, closeSource: () => void, parentSessionId: string, annotations?: Pick<AnnotationStore, 'countActive'>): Promise<void>;
/**
 * 程序化入口（/side、bridge 划选提问）打开 Tab 时面板可能处于折叠态——
 * 类型型 openTab 不自动展开（better-sidebar 只对 path/url 内容型打开展开）。
 * 幂等展开（off-face：store.update 是 SidebarStore 公开 mutator 面；
 * feature-check + 吞错，兜底失败不影响功能）。
 */
export declare function ensurePanelOpen(store: unknown): void;
/**
 * 0.1.7 自愈：旧版本插件把侧边子会话归档隐藏，ArchivedSessionGate 会拒跑它
 * 的模型步（turn/end blocked）。面板挂载时对 childId 幂等 unarchive；
 * 旧宿主无此 API 时 no-op。
 */
export declare function unarchiveSideSession(ctx: Context, sessionId: string | undefined): void;
/**
 * 打开非 staged 会话的事件窗口（off-face：open() 在 concrete Session 上是
 * public 且幂等，但不在 SessionFace 契约上——契约面只有 staged 会话会被
 * 运行时自动 open）。feature-check + 吞错，运行时若移除则降级为只发不收。
 */
export declare function openSessionWindow(session: SessionFace | undefined): Promise<void>;
