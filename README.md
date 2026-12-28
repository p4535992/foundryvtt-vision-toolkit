# Vision Toolkit

> [!NOTE]
> [Report a bug or request a feature](https://github.com/p4535992/foundryvtt-vision-toolkit/issues).

![Latest Release Download Count](https://img.shields.io/github/downloads/p4535992/foundryvtt-vision-toolkit/latest/module.zip?color=2b82fc&label=DOWNLOADS&style=for-the-badge)
[![Forge Installs](https://img.shields.io/badge/dynamic/json?label=Forge%20Installs&query=package.installs&suffix=%25&url=https%3A%2F%2Fforge-vtt.com%2Fapi%2Fbazaar%2Fpackage%2Fvision-toolkit&colorB=006400&style=for-the-badge)](https://forge-vtt.com/bazaar#package=vision-toolkit)
![Foundry Core Compatible Version](https://img.shields.io/badge/dynamic/json.svg?url=https%3A%2F%2Fraw.githubusercontent.com%2Fp4535992%2Ffoundryvtt-vision-toolkit%2Fmaster%2Fsrc%2Fmodule.json&label=Foundry%20Version&query=$.compatibility.verified&colorB=orange&style=for-the-badge)
![Latest Version](https://img.shields.io/badge/dynamic/json.svg?url=https%3A%2F%2Fraw.githubusercontent.com%2Fp4535992%2Ffoundryvtt-vision-toolkit%2Fmaster%2Fsrc%2Fmodule.json&label=Latest%20Release&prefix=v&query=$.version&colorB=red&style=for-the-badge)
[![Foundry Hub Endorsements](https://img.shields.io/endpoint?logoColor=white&url=https%3A%2F%2Fwww.foundryvtt-hub.com%2Fwp-json%2Fhubapi%2Fv1%2Fpackage%2Fvision-toolkit%2Fshield%2Fendorsements&style=for-the-badge)](https://www.foundryvtt-hub.com/package/vision-toolkit/)
![GitHub all releases](https://img.shields.io/github/downloads/p4535992/foundryvtt-vision-toolkit/total?style=for-the-badge)

[![JavaScript](https://img.shields.io/badge/source-JavaScript-f7df1e)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE)

## Summary

Vision Toolkit lets a GM move tokens without losing sight of the map. You can brighten a dark scene, see which tokens are outside the party’s view and skip movement animations that would reveal rooms behind walls.

**Compatibility** · Foundry VTT 12 · D&D 5e 3.2.0 or later · [libWrapper](https://github.com/ruipin/fvtt-lib-wrapper) required

[Settings guide](wiki/configuration.md) · [Documentation](wiki/README.md) · [Changelog](CHANGELOG.md)

## Features

| As a GM, I want to…                                  | What to do                                                                                                               |
| ---------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| See the whole map while moving a sighted token       | Press **Ctrl+I** or select **Ignore Token Vision** in the token controls. Toggle it again to return to the token’s view. |
| See through fog and brighten the scene               | Press **Ctrl+G** or right-click **Lighting Controls**. A solid light bulb indicates that GM Vision is active.            |
| Keep the map visible only during a drag              | Enable the GM drag option. Dropping the token or cancelling the drag restores token vision.                              |
| Move a token through a wall without showing the path | Leave **Do not reveal map on moving through wall** enabled. You can also disable all GM movement animations.             |

GM Vision marks hidden or otherwise unseen tokens with diagonal stripes.

![A token with the striped GM Vision overlay](wiki/demo.png)

Under **Configure Settings → Vision Toolkit**, the GM can also let hidden tokens retain sight or emit light. **Enable Reveal Observable Tokens** lets players see non-hidden tokens outside their normal view when they have Observer or Owner permission on the actor.

## Installation

1. Open **Setup → Add-on Modules → Install Module** in Foundry.
2. Install **libWrapper**, then search for **Vision Toolkit**. For manual installation, paste the [2.1.13 manifest URL](https://github.com/p4535992/foundryvtt-vision-toolkit/releases/download/2.1.13/module.json) into **Manifest URL** and select **Install**.
3. Open your world and enable **libWrapper** and **Vision Toolkit** under **Manage Modules**. Disable [modules with overlapping features](wiki/configuration.md#other-modules).
4. As GM, select a token with sight on a scene with token vision enabled. Press **Ctrl+I** twice to compare the map with the token’s view.

For an offline installation, extract the release’s [module.zip](https://github.com/p4535992/foundryvtt-vision-toolkit/releases/download/2.1.13/module.zip) into `Data/modules/`. Check that the manifest is at `Data/modules/vision-toolkit/module.json`, restart Foundry and enable both modules.

## Issues

If token movement triggers an error, see [Token Warp troubleshooting](wiki/configuration.md#troubleshooting).

Search [GitHub Issues](https://github.com/p4535992/foundryvtt-vision-toolkit/issues) before opening a report. Include the Foundry, system, Vision Toolkit and libWrapper versions, the affected user’s role and the steps to reproduce the problem. You can also use [Bug Reporter](https://foundryvtt.com/packages/bug-reporter/).

## Credits

Vision Toolkit grew out of [Ignore Vision](https://github.com/manuelVo/foundryvtt-ignore-vision) by Manuel Vögele. Thanks to mark pearce, MAClavell, Soemer, xaukael, thatlonelybugbear and dev7355608. See the [original projects and credits](THIRD_PARTY_NOTICES.md).

[Help translate Vision Toolkit](https://weblate.foundryvtt-hub.com/engage/vision-toolkit/) · [Support p4535992 on Patreon](https://www.patreon.com/p4535992)

## License

The original work by p4535992 is available under the [MIT License](LICENSE). Contributions from other projects retain their own terms, including the two GPLv3 projects listed in [Third-party notices](THIRD_PARTY_NOTICES.md). Foundry VTT has its own [platform license](https://foundryvtt.com/article/license/).
