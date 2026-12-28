# Development

Foundry loads the native JavaScript modules in `src/` directly. Node.js and npm are used for project checks and release packaging.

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
| [package.json](../package.json)                         | Pinned npm version, development dependencies and check commands     |
| [build/](../build/)                                     | Module validation, ZIP creation and release publication             |
| [tests/](../tests/)                                     | Source, workflow, archive and publication tests                     |
| [GitHub Actions](../.github/workflows/)                 | Manual checks and release publication                               |
| [wiki/](README.md)                                      | Versioned user and development guides                               |

See [runtime behavior](runtime.md) for role checks, visibility filters and movement decisions.

## Filename guidelines

Use lowercase filenames with hyphens between words, such as `hatch-filter.js`. Include the `.js` extension in every relative import and match the exact case of the target file. Use filenames without spaces for media. Keep documentation images in the wiki.

Declare each translation as `lang/<locale>.json` in the manifest. Each file has a single root key, `vision-toolkit`. Preserve existing setting keys so saved worlds keep their configuration.

Use UTF-8 and LF line endings. The [editor settings](../.editorconfig) and [Prettier configuration](../.prettierrc.json) use two spaces for JavaScript, JSON and YAML.

## README guidelines

Write the [project README](../README.md) for GMs and players. Keep the summary, controls, compatibility, installation, support, credits and license information there. Keep setup, source layout, filename conventions, verification and release procedures in this guide or its linked pages. Write guides and release notes in English.

## Automated checks

Use the Node.js version in [`.nvmrc`](../.nvmrc) and the npm version in the `packageManager` field of [package.json](../package.json). Run these commands from the repository root.

```sh
npm ci
npm run check
```

[Check](../.github/workflows/check.yml) runs the same commands when you select **Actions → Check → Run workflow**. The checks cover formatting, module identity, JavaScript, translations, workflows, release packaging and simulated GitHub publication. Use `npm run check:workflows` for the workflow tests alone. Follow the [Foundry verification guide](verification.md) for gameplay checks.

## Versions and releases

Keep `id`, `title` and `version` in the manifest consistent with `MODULE_ID`, `MODULE_TITLE` and `MODULE_VERSION`. The package name and version match the manifest ID and version. Keep the package license reference pointed at [LICENSE](../LICENSE).

Record work under `## [Unreleased]` in the [changelog](../CHANGELOG.md). At release time, move the notes under a dated heading such as `## [14.0.0] - 2026-12-28` and keep the empty Unreleased heading. Use the version without a leading `v` as the release tag. Keep the Foundry 12 release links separate.

### Prepare and verify a local package

After running the checks, substitute the desired version in both commands.

```sh
npm run release:package -- --tag 14.0.0 --repository p4535992/foundryvtt-vision-toolkit
npm run verify:package -- --artifacts artifacts --tag 14.0.0 --repository p4535992/foundryvtt-vision-toolkit
```

The [packager](../build/release.js) reads `src/` directly and adds the changelog, license, GPLv3 text and [third-party notices](../THIRD_PARTY_NOTICES.md) under `vision-toolkit/assets/docs/`. It writes two installable files and two Markdown sections to `artifacts/`. The standalone `module.json` must match the one inside `module.zip` byte for byte. Test the ZIP in Foundry before publication.

### Publish on GitHub

1. Open **Actions → Create Release → Run workflow** and select `main` after the tested code and dated changelog entry have landed there.
2. Select `stable` for a version such as `14.0.0` or `prerelease` for a version such as `14.0.1-rc.1`. Enter the exact version without a leading `v`.
3. Run the workflow to publish. [Create Release](../.github/workflows/release.yml) checks the selected commit, builds and verifies the archive, then publishes the tag, release notes, `module.json` and `module.zip`. A regular push leaves both workflows idle.

Stable releases follow the latest stable manifest. Prereleases use their own tag for updates. Both download the ZIP from the exact selected tag. Publication rejects a tag pointing at another commit or a version that is already published.

The release tools and tests are adapted from the [Foundry VTT JavaScript template](https://github.com/p4535992/foundryvtt-module-template/tree/1292b7d9f6fead06de96a2bff86fb58a23d70830). See the [template credits](../THIRD_PARTY_NOTICES.md#development-template).
