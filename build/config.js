/**
 * Resolve project paths and module metadata.
 * @module
 */

/** @import { Manifest } from "./types.js" */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

/** Absolute path of the project containing the build tools. */
export const PROJECT_ROOT = path.resolve(fileURLToPath(new URL("../", import.meta.url)));

/**
 * Read and validate the source module identifier.
 * @param {string} [projectRoot]
 * @returns {Manifest}
 */
export function readManifest(projectRoot = PROJECT_ROOT) {
  const file = path.join(projectRoot, "src", "module.json");
  const manifest = JSON.parse(fs.readFileSync(file, "utf8"));
  if (!manifest || !/^[a-z][a-z0-9-]*$/.test(manifest.id ?? "")) {
    throw new Error("src/module.json must have a lowercase module id containing letters, numbers, and hyphens.");
  }
  return manifest;
}

/** Foundry loads the native module directly from this directory. */
export const MODULE_DIRECTORY = path.join(PROJECT_ROOT, "src");

/**
 * Check whether this ES module was invoked as the command entry point.
 * @param {string} importMetaUrl
 * @returns {boolean}
 */
export function isMain(importMetaUrl) {
  return Boolean(process.argv[1]) && path.resolve(process.argv[1]) === fileURLToPath(importMetaUrl);
}

/**
 * Print the failure and set the process exit code.
 * @param {unknown} error
 * @returns {void}
 */
export function reportError(error) {
  console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
}
