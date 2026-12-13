/** /side offers explicit creation, focusing open tabs, and reopening original children. */
import type { Context } from '../host/contracts.ts';
/** 注册 /side 与中文别名「/侧边」；不可行时静默降级（不影响 Tab 入口）。 */
export declare function registerSideCommand(ctx: Context): void;
