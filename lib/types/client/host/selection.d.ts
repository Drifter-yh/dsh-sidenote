import type { Context } from './contracts.ts';
import type { SidenotePreferences } from '../preferences.ts';
/** Coordinate the native surface with Sidenote's existing selection toolbar. */
export declare function registerNativeQuoteVisibility(ctx: Context, preferences: SidenotePreferences, ownsSelection: (sessionId: string) => boolean): void;
