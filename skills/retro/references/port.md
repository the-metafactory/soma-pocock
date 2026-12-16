# retro port

Source: `mattpocock/skills`, `skills/engineering/retro/`, commit `0cf239c83ccd814b53e8d526dd7bef0e9a49aca3` (main on 2026-12-16). The MIT notice is in [NOTICE.md](../../../NOTICE.md).

The member directory is upstream's, file for file, with `arc-manifest.yaml` and this note added.

## Adaptations

- Kept: step 2 loads the session's starting evidence with `soma errata list --session <id> --json` and the steps renumber. Cites Errata ids in findings; read-only toward the Errata ledger. Reason: a Soma-only capability the upstream skill cannot know about; deliberate adaptation, no upstream equivalent.

## Home-copy edits not carried over

- Dropped: the home step 1 wording ("the writing style guide") and nothing else. The home copy was otherwise upstream at an older commit. Upstream's "style guide to steering files" stays.

Ideal result: upstream has no `Ideal result` section and none is added here. Soma's skill lint reports `missing-ideal-result` until the next grilling round writes one.
