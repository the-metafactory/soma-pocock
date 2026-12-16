# to-tickets port

Source: `mattpocock/skills`, `skills/engineering/to-tickets/`, commit `0cf239c83ccd814b53e8d526dd7bef0e9a49aca3` (main on 2026-12-16). The MIT notice is in [NOTICE.md](../../../NOTICE.md).

The member directory is upstream's, file for file, with `arc-manifest.yaml` and this note added.

## Adaptations

- Kept: a `Live probe` per slice (vertical-slice rule, draft-ticket field, a line in both ticket templates, and a sentence on probe paths). Reason: Soma's verification contract says a slice is not verified by tests alone; the probe names the verify-skill run or command that shows it working.

## Home-copy edits not carried over

- Dropped: the home description (it removed `disable-model-invocation`, which upstream sets on purpose), the home "Parent" and "Blocked by" template wording, the sub-issue sentence removal, and the `## Acceptance criteria` heading in the local template. They are older upstream text, not Soma adaptations.

Ideal result: upstream has no `Ideal result` section and none is added here. Soma's skill lint reports `missing-ideal-result` until the next grilling round writes one.
