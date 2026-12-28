# Development

Vision Toolkit runs as native JavaScript modules. The current source tree has no bundling step, npm dependencies or automated release workflow.

## Local setup

1. Use a separate Foundry VTT 14 test world with D&D 5e 6.1.2 or later and libWrapper. Keep the checkout outside Foundry’s data directory.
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

Record work under `## [Unreleased]` in the [changelog](../CHANGELOG.md). At release time, move the notes under a dated heading such as `## [2.1.13] - 2024-07-23`, grouped by change type. The development manifest omits release URLs. Add the update feed and the matching ZIP URL when packaging a release. Keep the Foundry 12 release links separate.

Review [third-party notices](../THIRD_PARTY_NOTICES.md) and retain the applicable licenses with any distribution. Check that the release manifest points to its matching ZIP and that the archive contains `vision-toolkit/module.json` before sharing installation links.
