# setup-matt-pocock-skills port

Source: `mattpocock/skills`, `skills/engineering/setup-matt-pocock-skills/`, commit `0cf239c83ccd814b53e8d526dd7bef0e9a49aca3` (main on 2026-12-16). The MIT notice is in [NOTICE.md](../../../NOTICE.md).

The member directory is upstream's, file for file, with `arc-manifest.yaml` and this note added.

## Adaptations

None kept.

## Home-copy edits not carried over

- Dropped: the home `domain.md` addition that reads legacy `CONTEXT.md` / `CONTEXT-MAP.md` when no `GLOSSARY.md` exists. Upstream's `SKILL.md` instead offers to `git mv` a legacy glossary during setup. Re-add if a Soma repo needs the read fallback.
- Dropped: everything else in the home copy. It matched an older upstream commit (the GitHub, GitLab and local tracker docs, triage-labels and `SKILL.md`), so current upstream replaces it. This brings native blocking links, sub-issues and the GitLab MR note.

Ideal result: upstream has no `Ideal result` section and none is added here. Soma's skill lint reports `missing-ideal-result` until the next grilling round writes one.
