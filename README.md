# soma-pocock

An Arc library of [Matt Pocock's engineering skills](https://github.com/mattpocock/skills),
ported to run on top of [Soma](https://github.com/the-metafactory/soma). It sits beside
[soma-pstack](https://github.com/the-metafactory/soma-pstack) and
[soma-lifeos](https://github.com/the-metafactory/soma-lifeos).

```sh
arc install https://github.com/the-metafactory/soma-pocock
```

## Members

Each skill lives under `skills/<name>/` as its own Arc `type: skill` member. Its
`arc-manifest.yaml` pins the upstream directory and full commit, and its
`references/port.md` records that pin and every Soma adaptation kept or dropped.

| Member | Upstream path |
| --- | --- |
| [implement-spec](skills/implement-spec/SKILL.md) | `skills/engineering/implement-spec/` |
| [prototype](skills/prototype/SKILL.md) | `skills/engineering/prototype/` |
| [retro](skills/retro/SKILL.md) | `skills/engineering/retro/` |
| [setup-matt-pocock-skills](skills/setup-matt-pocock-skills/SKILL.md) | `skills/engineering/setup-matt-pocock-skills/` |
| [setup-ts-deep-modules](skills/setup-ts-deep-modules/SKILL.md) | `skills/in-progress/setup-ts-deep-modules/` |
| [teach](skills/teach/SKILL.md) | `skills/productivity/teach/` |
| [to-questionnaire](skills/to-questionnaire/SKILL.md) | `skills/productivity/to-questionnaire/` |
| [to-spec](skills/to-spec/SKILL.md) | `skills/engineering/to-spec/` |
| [to-tickets](skills/to-tickets/SKILL.md) | `skills/engineering/to-tickets/` |
| [wait-what](skills/wait-what/SKILL.md) | `skills/productivity/wait-what/` |
| [wizard](skills/wizard/SKILL.md) | `skills/engineering/wizard/` |

Every member is pinned to `mattpocock/skills` commit `0cf239c83ccd814b53e8d526dd7bef0e9a49aca3`. Upstream's `grill-me`
and `wayfinder` are retired and are not members.

## What differs from upstream

Upstream wins by default. A local edit survives only when it is a deliberate Soma
adaptation, and each one is listed under "Adaptations" in the member's port note:

- [retro](skills/retro/references/port.md) reads the session's Errata with `soma errata list`.
- [to-tickets](skills/to-tickets/references/port.md) requires a live probe per slice.
- [setup-ts-deep-modules](skills/setup-ts-deep-modules/references/port.md) also recognises `bun.lock`.

## Skill lint: pending

`soma skill check` currently reports, for every member, `missing-ideal-result`.
Eight members also report `method-section` (a `Steps` or `Process` section that
prescribes method outside a Route notes section): implement-spec, prototype, retro,
setup-matt-pocock-skills, setup-ts-deep-modules, to-spec, to-tickets and wizard.
The pack ships upstream's text unchanged here; writing each `Ideal result` section
and reshaping the method sections is the next grilling round's work.

## Checks

```sh
bun test                       # pack and check-pack tests
bun scripts/check-pack.ts      # manifests, SKILL.md frontmatter, port notes, arc validate
CHECK_PACK_UPSTREAM=1 CHECK_PACK_UPSTREAM_REPO=<clone of mattpocock/skills> bun scripts/check-pack.ts
```

The last form also checks that each pin resolves at its commit and is the kind its
trailing `/` says. `arc` must be on `PATH`.

## License

MIT. See [NOTICE.md](NOTICE.md) for Matt Pocock's copyright and the upstream licence text.
