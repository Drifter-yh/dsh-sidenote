import { type ComponentType } from 'react';
import type { Context } from '../host/contracts.ts';
import { type InheritedContextData } from './InheritedContext.tsx';
interface Entry {
    kind: 'node' | 'group';
    key: string;
}
interface NodeSnapshot {
    data?: {
        content?: readonly {
            type: string;
            text?: string;
        }[];
    };
    anchorSeq: number;
    kind: string;
    location?: {
        turn?: {
            start?: {
                seq: number;
            };
        };
    };
}
interface GroupedView {
    entries: readonly Entry[];
    groupSource(key: string): {
        getSnapshot(): {
            members: readonly Entry[];
        } | undefined;
    };
}
interface ViewSnapshot {
    views: {
        grouped(name: string): GroupedView | undefined;
    };
}
interface NavigationItem {
    anchorKey: string;
    prompt: string;
}
interface ChatState {
    nodes: {
        get(key: string): NodeSnapshot | undefined;
    };
    navigation?: {
        items(): readonly NavigationItem[];
    };
}
export interface ViewProps {
    sessionId: string;
    useProjection?(key: string): unknown;
    useChat<T>(select: (state: ChatState) => T): T;
    useConversation<T>(select: (state: ViewSnapshot) => T): T;
}
export declare function HistoryView({ Original, props, side }: {
    Original: ComponentType<ViewProps>;
    props: ViewProps;
    side: Pick<InheritedContextData, 'boundarySeq'>;
}): import("react").ReactElement<ViewProps, string | import("react").JSXElementConstructor<any>>;
/** Recover saved side chats from their durable first-send marker. No local tab
 * state or dependency on a still-open parent is needed after promotion. */
export declare function SavedConversation({ ctx, Original, props }: {
    ctx: Context;
    Original: ComponentType<ViewProps>;
    props: ViewProps;
}): import("react").JSX.Element;
export {};
