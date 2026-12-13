/** Match rc.5's display preparation without changing persisted model output.
 * Older hosts expose only the raw block; the context reader uses this same
 * preparation on every supported host, including incomplete streaming tags. */
export declare function reasoningDisplayText(raw: string): string;
