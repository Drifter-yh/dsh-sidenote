export declare const contextProjection: {
    key: string;
    stateVersion: number;
    stateSchema: {
        parse(value: unknown): number | null;
    };
    init: () => number | null;
    apply(state: number | null, event: {
        type: string;
        seq: number;
        data: {
            content?: readonly {
                type: string;
                text?: string;
            }[];
        };
    }): number | null;
    wire: {
        viewSchema: {
            parse(value: unknown): number | null;
        };
        view: (state: number | null) => number | null;
    };
};
