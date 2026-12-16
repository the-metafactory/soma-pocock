import { expect, test } from "bun:test";
import { YAML } from "bun";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join, resolve } from "node:path";

const root = resolve(import.meta.dir, "..");
const MEMBERS = [
  "implement-spec", "prototype", "retro", "setup-matt-pocock-skills", "setup-ts-deep-modules", "teach",
  "to-questionnaire", "to-spec", "to-tickets", "wait-what", "wizard",
];
const RETIRED = ["grill-me", "wayfinder"];
const PIN = /^[a-f0-9]{40}$/;

const read = (...path: string[]) => readFileSync(join(root, ...path), "utf8");
const manifest = (...path: string[]) => YAML.parse(read(...path, "arc-manifest.yaml")) as Record<string, any>;

test("the root manifest lists exactly the eleven members, in a fixed set", () => {
  const paths = (manifest().artifacts as { path: string }[]).map(entry => entry.path);
  expect(paths.sort()).toEqual(MEMBERS.map(name => `skills/${name}`).sort());
});

test("skills/ holds the listed members and the retired skills are absent", () => {
  expect(readdirSync(join(root, "skills")).sort()).toEqual([...MEMBERS].sort());
  for (const name of RETIRED) expect(existsSync(join(root, "skills", name))).toBe(false);
});

test("every member pins the same upstream commit that NOTICE.md and its port note state", () => {
  const notice = read("NOTICE.md");
  const pins = new Set<string>();
  for (const name of MEMBERS) {
    const { upstream } = manifest("skills", name);
    expect(upstream.repo).toBe("mattpocock/skills");
    expect(upstream.commit).toMatch(PIN);
    expect(upstream.path.endsWith("/")).toBe(true);
    pins.add(upstream.commit);
    const port = read("skills", name, "references", "port.md");
    expect(port).toContain(upstream.commit);
    expect(port).toContain(upstream.path);
    expect(port).toContain("## Adaptations");
    expect(port).toContain("## Home-copy edits not carried over");
  }
  expect(pins.size).toBe(1);
  expect(notice).toContain([...pins][0]!);
});

test("NOTICE.md carries Matt Pocock's MIT copyright and permission text", () => {
  const notice = read("NOTICE.md");
  expect(notice).toContain("Copyright (c) 2026 Matt Pocock");
  expect(notice).toContain("Permission is hereby granted, free of charge");
});

test("a member that keeps a Soma adaptation says so in port.md and shows it in the skill", () => {
  expect(read("skills", "retro", "SKILL.md")).toContain("soma errata list");
  expect(read("skills", "to-tickets", "SKILL.md")).toContain("Live probe");
  expect(read("skills", "setup-ts-deep-modules", "SKILL.md")).toContain("bun.lock`");
  for (const name of ["retro", "to-tickets", "setup-ts-deep-modules"]) {
    expect(read("skills", name, "references", "port.md")).toMatch(/^- Kept:/m);
  }
});

test("no member file names a developer's absolute home path", () => {
  const stack = [join(root, "skills")];
  while (stack.length) {
    const directory = stack.pop()!;
    for (const entry of readdirSync(directory, { withFileTypes: true })) {
      const path = join(directory, entry.name);
      if (entry.isDirectory()) stack.push(path);
      else expect(readFileSync(path, "utf8"), path).not.toMatch(/\/Users\/|\/home\/[a-z]/);
    }
  }
});
