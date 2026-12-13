# Local patches for DSH 0.3.0-rc.1

This repository is a personal fork of `dsh-sidenote@0.8.3` (npm, MIT) patched so it loads and
runs on DeepSeek Harness `0.3.0-rc.1`. Upstream declares support only for the 0.2.2 series
(`engines.dsh >=0.2.2-rc.1 <0.2.3-0`). Fork version: `0.8.4-dsh0.3`.

This fork is based on the 0.8.3 build that was verified locally. Upstream has newer 0.8.x
releases (0.8.12 at the time of writing) but they still declare 0.2.x only; do not replace
`lib/` from npm without re-applying and re-testing these patches.

## Changes

1. `package.json`
   - `engines.dsh` and `dsh.engines.dsh`: `^0.3.0-rc.1`.
   - `dshSupport`: minimum/verified `0.3.0-rc.1`.
   - `peerDependencies["@deepseek-ai/dsh-client-ui-primitives"]`: `^0.3.0-rc.1`.
   - Removed `@deepseek-ai/dsh-client-runtime` from `dsh.client.inject`: that package no
     longer exists in 0.3 (its role moved to `dsh-client-modules` / `dsh-api-session-controller`).

2. `lib/client.js` (built bundle; `src/client/host/chat.ts` mirrors the source change)
   - `sessionStatusSource`: `ctx.get('uiSession').sessionStatus` -> `ctx.get('uiSession.sessionStatus')`.
     DSH 0.3 returns a traceable proxy from `ctx.get(name)`; reading the nested service through
     it enforces Cordis inject rules, so the old form threw
     `cannot get property "uiSession.sessionStatus" without inject` and crashed the side panel.
   - `completedReplySeqsOf` and `getLastTurnEnd`: tolerate an undefined Conversation target
     snapshot. 0.3's `ConversationBinding.target('chat')` publishes `undefined` until the Chat
     view target is activated/assembled, which the old code dereferenced blindly
     (`Cannot read properties of undefined (reading 'timeline')`).
   - `retainSession`: pass `facets: { conversation: true }` to `sessions.retain`. DSH 0.3 only
     folds a Session's Conversation window while a reference retains the `conversation` facet;
     without it the side conversation binds to an empty publication, so it showed no history and
     a sent message had nothing to render into. (Shipped views do the same:
     `sessions.retain(target, { source: 'mainView', facets: { conversation: true } })`.)

## Rebuilding

The bundle is TypeScript built with tsdown; this copy ships the published `lib/` output, so
the two runtime edits were applied to `lib/client.js` directly. If you rebuild from `src/`,
the source files already contain equivalent changes and the build replaces the patched bundle.
