# Vision Toolkit

> [!NOTE]
> [Report a bug or request a feature](https://github.com/p4535992/foundryvtt-vision-toolkit/issues).

![Latest Release Download Count](https://img.shields.io/github/downloads/p4535992/foundryvtt-vision-toolkit/latest/module.zip?color=2b82fc&label=DOWNLOADS&style=for-the-badge)
[![Forge Installs](https://img.shields.io/badge/dynamic/json?label=Forge%20Installs&query=package.installs&suffix=%25&url=https%3A%2F%2Fforge-vtt.com%2Fapi%2Fbazaar%2Fpackage%2Fvision-toolkit&colorB=006400&style=for-the-badge)](https://forge-vtt.com/bazaar#package=vision-toolkit)
![Foundry Core Compatible Version](https://img.shields.io/badge/dynamic/json.svg?url=https%3A%2F%2Fraw.githubusercontent.com%2Fp4535992%2Ffoundryvtt-vision-toolkit%2Fmain%2Fsrc%2Fmodule.json&label=Foundry%20Version&query=$.compatibility.verified&colorB=orange&style=for-the-badge)
![Latest Version](https://img.shields.io/badge/dynamic/json.svg?url=https%3A%2F%2Fraw.githubusercontent.com%2Fp4535992%2Ffoundryvtt-vision-toolkit%2Fmain%2Fsrc%2Fmodule.json&label=Latest%20Release&prefix=v&query=$.version&colorB=red&style=for-the-badge)
[![Foundry Hub Endorsements](https://img.shields.io/endpoint?logoColor=white&url=https%3A%2F%2Fwww.foundryvtt-hub.com%2Fwp-json%2Fhubapi%2Fv1%2Fpackage%2Fvision-toolkit%2Fshield%2Fendorsements&style=for-the-badge)](https://www.foundryvtt-hub.com/package/vision-toolkit/)
![GitHub all releases](https://img.shields.io/github/downloads/p4535992/foundryvtt-vision-toolkit/total?style=for-the-badge)

[![JavaScript](https://img.shields.io/badge/source-JavaScript-f7df1e)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE)

## Summary

Vision Toolkit lets a GM move tokens without losing sight of the map. You can brighten a dark scene, see which tokens are outside the party’s view and skip movement animations that would reveal rooms behind walls.

**Vision Toolkit 14.0.0** · Foundry VTT 14 · System agnostic · [libWrapper](https://github.com/ruipin/fvtt-lib-wrapper) required

[Settings guide](wiki/configuration.md) · [Documentation](wiki/README.md) · [Changelog](CHANGELOG.md)

## Features

Open **Vision Toolkit** in the token controls. Adjust brightness and fog transparency for your own GM view. Hold **V** with a sighted token selected to compare its view, then release to restore your previous view.

### Preview a player’s map

Press **Shift+V** or choose **Player perspective** in the token toolbar. Select a player or **Party · all players**. The preview combines current sight with saved exploration on the GM’s current scene level. Drag to pan, scroll to zoom and press **Esc** to return to your GM view.

The preview works with offline players. It simulates their permissions and sight with no token selected. Their latest unsaved exploration, camera and personal display settings can differ. See [Player perspective](wiki/configuration.md#player-perspective) for shared fog and module conflicts.

### Transfer a token between levels

1. Select one or more unlocked tokens and press **Shift+J** or click **Transfer tokens** in the token controls.
2. Choose a level in the same scene. Use **Keep coordinates** to move vertically or **Pick a point** to click a destination. Press **Esc** before placing to cancel.
3. Players see normally at the destination. The transfer skips intermediate positions and leaves previously explored fog intact.

For a regular move, hold **J** to skip its animation where Token Warp is enabled. **Q** remains available for Foundry’s elevation controls.

With **Pick a point**, a translucent preview shows where each token will land. Only the GM making the move sees the preview. Purple stairs show the destination level and height. A red lock means the transfer is blocked. A green check confirms arrival. Customize these cues in **Vision Toolkit → [Movement indicators](wiki/configuration.md#movement-indicators)**.

### Quick reference

| As a GM, I want to…                                  | What to do                                                                                                               |
| ---------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| See the whole map while moving a sighted token       | Press **Ctrl+I** or select **Ignore Token Vision** in the token controls. Toggle it again to return to the token’s view. |
| See through fog and brighten the scene               | Press **Ctrl+G** or right-click **Lighting Controls**. A solid light bulb indicates that GM Vision is active.            |
| Keep the map visible only during a drag              | Enable **Ignore Token Vision While Dragging**. Dropping the token or cancelling the drag restores token vision.          |
| Move a token through a wall without showing the path | Set **Skip animation across walls and levels** to **All users**. You can also disable all GM movement animations.        |

While active, GM Vision marks hidden or otherwise unseen tokens with diagonal stripes.

![A token with the striped GM Vision overlay](wiki/demo.png)

Under **Configure Settings → Vision Toolkit**, the GM can also let hidden tokens retain sight or emit light. **Enable Reveal Observable Tokens** lets players see non-hidden tokens outside their normal view when they have Observer or Owner permission on the actor.

## Installation

| Foundry VTT | Vision Toolkit | Installation files                                                                                                                                                                                        |
| ----------- | -------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 14          | 14.0.0         | [Manifest](https://github.com/p4535992/foundryvtt-vision-toolkit/releases/download/14.0.0/module.json) · [ZIP](https://github.com/p4535992/foundryvtt-vision-toolkit/releases/download/14.0.0/module.zip) |
| 12          | 2.1.13         | [Manifest](https://github.com/p4535992/foundryvtt-vision-toolkit/releases/download/2.1.13/module.json) · [ZIP](https://github.com/p4535992/foundryvtt-vision-toolkit/releases/download/2.1.13/module.zip) |

1. In **Setup → Add-on Modules → Install Module**, install **libWrapper**.
2. Copy the manifest link for your Foundry version into **Manifest URL** and click **Install**. For a manual installation, extract the matching ZIP into `Data/modules/` and restart Foundry.
3. Check [overlapping modules](wiki/configuration.md#other-modules). Disable **Player Perspective** before enabling Vision Toolkit 14. Open **Manage Modules** in the world and enable **libWrapper** and **Vision Toolkit**.
4. As GM, select a sighted token and press **Ctrl+I** twice to compare the full map with the token’s view.

The [stable update feed](https://github.com/p4535992/foundryvtt-vision-toolkit/releases/latest/download/module.json) tracks the latest stable release. For development, follow [local setup](wiki/development.md#local-setup).

## Issues

Search [GitHub Issues](https://github.com/p4535992/foundryvtt-vision-toolkit/issues) before opening a report. Include the Foundry, system, Vision Toolkit and libWrapper versions, the affected user’s role and the steps to reproduce the problem. You can also use [Bug Reporter](https://foundryvtt.com/packages/bug-reporter/).

## Credits

Vision Toolkit grew out of [Ignore Vision](https://github.com/manuelVo/foundryvtt-ignore-vision) by Manuel Vögele. Thanks to mark pearce, MAClavell, Soemer, xaukael, thatlonelybugbear and dev7355608. See the [original projects and credits](THIRD_PARTY_NOTICES.md).

[Help translate Vision Toolkit](https://weblate.foundryvtt-hub.com/engage/vision-toolkit/) · [Support p4535992 on Patreon](https://www.patreon.com/p4535992)

## License

The original work by p4535992 is available under the [MIT License](LICENSE). Contributions from other projects retain their own terms, including the two GPLv3 projects listed in [Third-party notices](THIRD_PARTY_NOTICES.md). Foundry VTT has its own [platform license](https://foundryvtt.com/article/license/).
