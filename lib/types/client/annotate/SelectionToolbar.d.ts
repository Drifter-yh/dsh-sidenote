import type { SelectionSnapshot } from './selection.ts';
/** Preserve Sidenote's selection surface while admitting the host quote action. */
export declare function SelectionToolbar(props: {
    snapshot: SelectionSnapshot;
    sideChatAvailable: boolean;
    addAvailable: boolean;
    onAdd(): void;
    onAsk(): void;
    onQuote?: () => boolean;
}): import("react").JSX.Element | null;
