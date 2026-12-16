# setup-ts-deep-modules port

Source: `mattpocock/skills`, `skills/in-progress/setup-ts-deep-modules/`, commit `0cf239c83ccd814b53e8d526dd7bef0e9a49aca3` (main on 2026-12-16). The MIT notice is in [NOTICE.md](../../../NOTICE.md).

The member directory is upstream's, file for file, with `arc-manifest.yaml` and this note added.

## Adaptations

- Kept: the lockfile check reads `bun.lock` as well as `bun.lockb`. Reason: Bun 1.2 and later writes `bun.lock`; upstream lists only `bun.lockb`. Small correction, not Soma-specific; propose upstream.

## Home-copy edits not carried over

- Dropped: the home copy lacked upstream's `viaOnly` type-only cycle rule, `tsPreCompilationDeps` option and "0 modules cruised" hint. Those are newer upstream text, so upstream stays.

Ideal result: upstream has no `Ideal result` section and none is added here. Soma's skill lint reports `missing-ideal-result` until the next grilling round writes one.
