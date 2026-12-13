import type { ObservableSnapshot } from './host/contracts.ts';
/** The host ConfigForm subset used by the single Sidenote preference. */
export interface SidenoteConfigForm extends ObservableSnapshot<{
    status: 'loading' | 'ready' | 'unavailable';
    value: {
        hideNativeQuote: boolean;
    } | undefined;
    writable: boolean;
}> {
    set(field: 'hideNativeQuote', value: boolean): Promise<boolean>;
}
export interface SidenotePreferences extends ObservableSnapshot<{
    hidden: boolean;
    status: 'loading' | 'ready' | 'unavailable';
    writable: boolean;
    saving: boolean;
    failed: boolean;
}> {
    setHidden(hidden: boolean): Promise<void>;
    dispose(): void;
}
/** Share one host-backed value between every main and side conversation. */
export declare function createSidenotePreferences(form: SidenoteConfigForm): SidenotePreferences;
