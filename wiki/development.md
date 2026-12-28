# Development

Vision Toolkit runs as native JavaScript modules. The current source tree has no bundling step, npm dependencies or automated release workflow.

## Local setup

1. Use a separate Foundry VTT 14 test world with your chosen game system and libWrapper. Keep the checkout outside Foundry’s data directory.
2. With Foundry stopped, copy the **contents** of [src/](../src/) into a new `Data/modules/vision-toolkit/` directory. The manifest must be at `Data/modules/vision-toolkit/module.json`. Keep any existing installation separate.
3. Start Foundry and enable libWrapper and Vision Toolkit. Run the [GM and player checks](verification.md).
4. After editing JavaScript, copy the changed files into the same relative paths and reload the clients. Restart Foundry after editing the manifest.

## Project layout

| Path                                                    | Purpose                                                             |
| ------------------------------------------------------- | ------------------------------------------------------------------- |
| [src/module.json](../src/module.json)                   | Foundry metadata, compatibility, dependencies and resource paths    |
| [src/module.js](../src/module.js)                       | Registers lifecycle hooks, scene controls and token update handlers |
| [src/scripts/constants.js](../src/scripts/constants.js) | Module ID, title, version and base path                             |
| [src/scripts/settings.js](../src/scripts/settings.js)   | World settings, client settings and GM keybindings                  |
| [src/scripts/](../src/scripts/)                         | Vision and movement helpers, the hatching filter and logger         |
| [src/lang/](../src/lang/)                               | English, German and Italian translations                            |
| [package.json](../package.json)                         | Private JavaScript package metadata                                 |
| [wiki/](README.md)                                      | Versioned user and development guides                               |

See [runtime behavior](runtime.md) for role checks, visibility filters and movement decisions.

## Filename guidelines

Use lowercase filenames with hyphens between words, such as `hatch-filter.js`. Include the `.js` extension in every relative import and match the exact case of the target file. Use filenames without spaces for media. Keep documentation images in the wiki.

Declare each translation as `lang/<locale>.json` in the manifest. Each file has a single root key, `vision-toolkit`. Preserve existing setting keys so saved worlds keep their configuration.

Use UTF-8 and LF line endings. The [editor settings](../.editorconfig) and [Prettier configuration](../.prettierrc.json) use two spaces for JavaScript, JSON and YAML.

## README guidelines

Write the [project README](../README.md) for GMs and players. Keep the summary, controls, compatibility, installation, support, credits and license information there. Keep setup, source layout, filename conventions, verification and release procedures in this guide or its linked pages. Write guides and release notes in English.

## Versions and releases

Keep `id`, `title` and `version` in the manifest consistent with `MODULE_ID`, `MODULE_TITLE` and `MODULE_VERSION`. The package name and version match the manifest ID and version. Keep the package license reference pointed at [LICENSE](../LICENSE).

Record work under `## [Unreleased]` in the [changelog](../CHANGELOG.md). At release time, move the notes under a dated heading such as `## [14.0.0] - 2026-12-28` and keep the empty Unreleased heading. Use the version without a leading `v` as the release tag. Keep the Foundry 12 release links separate.

1. Copy the contents of `src/` into a fresh staging directory. Add `CHANGELOG.md`, `LICENSE`, `LICENSES/GPL-3.0.txt` and [the third-party notices](../THIRD_PARTY_NOTICES.md) under `assets/docs/`, preserving the relative paths.
2. Package the staged directory with `packageExistingDirectory` from the [JavaScript template’s release helper](https://github.com/p4535992/foundryvtt-module-template/blob/1292b7d9f6fead06de96a2bff86fb58a23d70830/build/release.js). Pass this repository’s root as `projectRoot`, the staged directory as `moduleDirectory`, `artifacts/` as `artifactDirectory`, the version as `tag` and `p4535992/foundryvtt-vision-toolkit` as `repository`.
3. Check that `artifacts/module.json` matches `vision-toolkit/module.json` inside `artifacts/module.zip` byte for byte. Only the generated manifests have release URLs. Stable builds use the latest stable manifest for updates and the exact tag for the ZIP.
4. Test the ZIP in Foundry before publishing. Attach `module.json` and `module.zip` to the release. The other generated files are for verification and release notes.
