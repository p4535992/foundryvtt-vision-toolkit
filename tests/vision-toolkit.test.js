import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { MODULE_DIRECTORY, PROJECT_ROOT, readManifest } from "../build/config.js";
import { validateProjectIdentity } from "../build/identity.js";
import { prepareRelease } from "../build/release.js";
import { collectModuleFiles, parseLanguageFile } from "../build/verify-package.js";
import { decodeZip } from "../build/zip.js";

test("the native JavaScript modules parse and the manifest keeps the module system independent", async () => {
  const { manifest } = await validateProjectIdentity();
  assert.deepEqual(manifest.relationships.systems, []);
  assert.ok(manifest.relationships.requires.some(({ id }) => id === "lib-wrapper"));
  assert.ok(manifest.relationships.conflicts.some(({ id }) => id === "player-perspective"));
  for (const name of collectModuleFiles(MODULE_DIRECTORY).keys()) {
    if (name.endsWith(".js")) execFileSync(process.execPath, ["--check", path.join(MODULE_DIRECTORY, name)]);
  }
});

test("every declared translation supplies the English keys with nonempty text", () => {
  const { id, languages } = readManifest();
  function keys(value, prefix = "") {
    if (typeof value === "string") {
      assert.ok(value.trim(), prefix);
      return [prefix];
    }
    return Object.entries(value).flatMap(([key, child]) => keys(child, prefix + "." + key));
  }
  function translationKeys(language) {
    const text = fs.readFileSync(path.join(MODULE_DIRECTORY, language.path), "utf8");
    return keys(parseLanguageFile(text, id, language.path)).sort();
  }
  const expected = translationKeys(languages.find(({ lang }) => lang === "en"));
  for (const language of languages) assert.deepEqual(translationKeys(language), expected, language.lang);
});

test("the release contains exactly the native module, generated manifest and distribution notices", (t) => {
  const temporary = path.join(PROJECT_ROOT, ".test-tmp");
  fs.mkdirSync(temporary, { recursive: true });
  const artifactDirectory = fs.mkdtempSync(path.join(temporary, "toolkit-"));
  t.after(() => fs.rmSync(artifactDirectory, { recursive: true, force: true }));
  const source = collectModuleFiles(MODULE_DIRECTORY);
  const { id } = readManifest();
  // Development versions can still be under Unreleased. Exercise the latest dated entry.
  const changelog = fs.readFileSync(path.join(PROJECT_ROOT, "CHANGELOG.md"), "utf8");
  const tag = /^## \[([^\]]+)\] - \d{4}-\d{2}-\d{2}$/m.exec(changelog)?.[1];
  assert.ok(tag, "Missing a dated release in CHANGELOG.md");
  const { manifestPath, zipPath } = prepareRelease({
    tag,
    repository: "p4535992/foundryvtt-vision-toolkit",
    artifactDirectory,
  });
  const files = decodeZip(fs.readFileSync(zipPath));
  const expected = new Map(source);
  expected.set("module.json", fs.readFileSync(manifestPath));
  for (const name of ["CHANGELOG.md", "LICENSE", "LICENSES/GPL-3.0.txt", "THIRD_PARTY_NOTICES.md"]) {
    expected.set("assets/docs/" + name, fs.readFileSync(path.join(PROJECT_ROOT, name)));
  }
  assert.equal(files.size, expected.size);
  for (const [name, bytes] of expected) assert.deepEqual(files.get(id + "/" + name), bytes, name);
  assert.deepEqual(collectModuleFiles(MODULE_DIRECTORY), source);
});
