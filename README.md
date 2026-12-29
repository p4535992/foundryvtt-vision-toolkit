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

Vision Toolkit brings vision, fog of war, player perspective and token movement together in one Foundry VTT module. GMs can navigate dark maps without losing sight of the scene, inspect what individual players or the entire party can see, and move tokens without revealing unexplored rooms along the way.

**System agnostic** · [libWrapper](https://github.com/ruipin/fvtt-lib-wrapper) required · English, German and Italian

[Settings guide](wiki/configuration.md) · [Documentation](wiki/README.md) · [Changelog](CHANGELOG.md)

## Features

### GM Vision and Ignore Token Vision

Open **Vision Toolkit** (sliders icon) in the token toolbar for the GM control panel.

- **Ignore Token Vision (Ctrl+I):** keep the map visible while controlling a sighted token. Toggle it again to return to normal token vision.
- **GM Vision (Ctrl+G):** brighten dark scenes, see through unexplored fog and identify otherwise unseen tokens. You can also right-click **Lighting Controls** to toggle it; a filled lighting icon indicates that it is active.
- **Brightness boost and Fog transparency:** adjust both independently from 0% to 100% in the panel. These are local GM display settings and do not change scene darkness, player views or saved fog.
- **Temporary token sight (hold V):** suspend the built-in GM view overrides while a sighted token is selected. Release the key to restore your previous view.
- **Ignore Token Vision While Dragging:** optionally keep the map visible only during token drags. Dropping the token or cancelling the drag restores the previous view without clearing a manual override.

GM Vision uses diagonal stripes to distinguish eligible hidden or otherwise unseen tokens.

![A token with the striped GM Vision overlay](wiki/demo.png)

### Preview a player’s map

Press **Shift+V**, click **Player perspective** in the token toolbar or open it from the GM panel.

- Choose an individual player, including an offline player, or **Party · all players**. If a selected token has a player owner, that player is suggested first.
- See current sight and saved exploration on the current scene level, taking eligible vision sources, actor permissions, hidden-token rules and journal access into account.
- Combine all non-GM users' sight and exploration in the party view. This may include information known to only one player.
- In scenes with shared fog, the preview uses the players' combined saved exploration while current sight follows the selected user or party. Select **Refresh exploration** to reload saved changes.
- Pan and zoom the read-only preview. Press **Esc** or **Exit** to restore the GM camera and vision settings. Changing scene or level also closes it.

The preview runs locally on the GM client without changing players' sessions or saved fog. It simulates their view with no token selected, rather than mirroring an actual player screen. Unsaved exploration, personal display settings and third-party overlays may differ.

See [Player perspective](wiki/configuration.md#player-perspective) for details and compatibility.

### Transfer tokens within and between levels

Use GM transfers to teleport tokens across a room, through a wall or onto a different floor of the same scene without exploring the intervening route.

1. Select one or more unlocked tokens and press **Shift+J**, click **Transfer tokens** (stairs icon) in the token toolbar or use the GM panel.
2. Select a destination level. Use **Keep coordinates** to move vertically, or **Pick a point** to preview and select a destination on the chosen level, including the current level.
3. Move the pointer to preview the snapped placement of every selected token, then click to confirm. Press **Esc** before placement to cancel and restore the previous level.

Group transfers preserve relative positions and, where possible, height above the source level. Transfers bypass ordinary movement constraints and animation, even in scenes excluded from Token Warp. Normal sight and lighting apply at arrival; previously explored fog is preserved.

See [Transfer tokens](wiki/configuration.md#transfer-tokens).

### Movement indicators

The GM performing a special move sees local visual feedback. Players do not see the indicators or placement previews.

- **Purple stairs:** level change, with source and destination levels and destination elevation.
- **Cyan bolt:** instant movement or a transfer on the same level.
- **Amber wall and dashed ring:** a permitted wall crossing whose animation was skipped.
- **Red lock and dotted ring:** blocked movement, such as a locked or busy token, an out-of-bounds group or a failed transfer.
- **Green check:** confirmed arrival, with an optional pulse.

Open **Vision Toolkit → Movement indicators** to customize colors, intensity and duration, disable the arrival pulse, hide indicators or restore their defaults. The pulse also respects the browser's reduced-motion preference. Ordinary animated moves remain unmarked.

See [Movement indicators](wiki/configuration.md#movement-indicators).

### Token Warp and movement animation

Control when token movement is animated and how fast it plays, without exposing intermediate positions in unexplored rooms.

- Hold **J** while moving a token to skip animation in scenes where Token Warp is enabled. Release it to resume normal movement behavior. **Q** remains available for Foundry's elevation controls.
- Enable **Skip Movement Animations by Default** to make eligible moves instant without holding a key.
- Set **Token Movement Speed** from 1 to 20 grid spaces per second (default: 6). Explicit animation speed or duration takes precedence.
- Enable **Disable Token Movement Animations for GM** to suppress animations for all GM-initiated moves, independently of Token Warp.
- Choose **Skip animation across walls and levels**: **All users** (including excluded scenes), **GM only with Token Warp**, or **No one**. This rule controls animation, not movement permissions.
- Open **Vision Toolkit → Excluded scenes** to select scenes by name where Token Warp should be inactive. The panel displays the current scene's Token Warp status and wall rule. Scene exclusions do not disable GM transfers or independent movement overrides.

Regular movement still follows Foundry's validated path and destination rules. Use the GM transfer tool when you deliberately need to bypass those constraints.

See [Movement settings](wiki/configuration.md#movement).

### Hidden tokens and observable tokens

Under **Configure Settings → Vision Toolkit**, enable these independent world settings as needed:

- **Hidden Tokens Can See:** allow a player to retain sight through a hidden token they own or control when it has sight and the scene uses token vision.
- **Hidden Tokens Emit Light:** allow hidden tokens to emit their configured light within the light source's darkness range. This may give away a hidden token's location.
- **Enable Reveal Observable Tokens:** let players see non-hidden tokens whose actors they have Observer or Owner permission on, even outside normal vision. Stripes identify tokens revealed by this feature. Hidden and off-level tokens remain excluded.

See [Vision settings](wiki/configuration.md#vision) for details and defaults.

### Quick reference

| Shortcut      | Action                                |
| ------------- | ------------------------------------- |
| **Ctrl+I**    | Toggle Ignore Token Vision            |
| **Ctrl+G**    | Toggle GM Vision                      |
| **Hold V**    | Temporarily preview token sight       |
| **Shift+V**   | Preview a player or the party         |
| **Hold J**    | Skip regular movement animation       |
| **Shift+J**   | Transfer selected tokens              |
| **Esc**       | Exit perspective or cancel a transfer |

Shortcuts can be reassigned under **Configure Controls → Vision Toolkit**. Feature settings apply to the world, while GM display controls, movement indicators and debug logging are local to each client.

## Installation

Install Vision Toolkit using Foundry's add-on module browser, when listed, or the latest stable manifest:

- [Manifest URL](https://github.com/p4535992/foundryvtt-vision-toolkit/releases/latest/download/module.json)
- [Module ZIP](https://github.com/p4535992/foundryvtt-vision-toolkit/releases/latest/download/module.zip)
- [All releases](https://github.com/p4535992/foundryvtt-vision-toolkit/releases)

1. In **Setup → Add-on Modules → Install Module**, install **libWrapper**.
2. Paste the manifest URL into **Manifest URL** and click **Install**. For a manual installation, extract the module ZIP into `Data/modules/` and restart Foundry.
3. Check the [manifest compatibility](src/module.json) and [overlapping modules](wiki/configuration.md#other-modules). Disable standalone **Player Perspective** before enabling Vision Toolkit.
4. Open **Manage Modules** in your world and enable **libWrapper** and **Vision Toolkit**.
5. As GM, select a sighted token and press **Ctrl+I** twice to compare the full map with the token's view.

Vision Toolkit is system agnostic. It defers to the standalone **GM Vision** and **Reveal Observable Tokens** modules when they are active. Choose one implementation of each feature; see the [compatibility guide](wiki/configuration.md#other-modules) for other overlapping modules.

The stable manifest tracks the latest stable release. For development, follow [local setup](wiki/development.md#local-setup).

## Issues

Search [GitHub Issues](https://github.com/p4535992/foundryvtt-vision-toolkit/issues) before opening a report. Include the Foundry, system, Vision Toolkit and libWrapper versions, the affected user’s role and the steps to reproduce the problem. You can also use [Bug Reporter](https://foundryvtt.com/packages/bug-reporter/).

## Credits

Vision Toolkit grew out of [Ignore Vision](https://github.com/manuelVo/foundryvtt-ignore-vision) by Manuel Vögele. Thanks to mark pearce, MAClavell, Soemer, xaukael, thatlonelybugbear and dev7355608. See the [original projects and credits](THIRD_PARTY_NOTICES.md).

[Help translate Vision Toolkit](https://weblate.foundryvtt-hub.com/engage/vision-toolkit/) · [Support p4535992 on Patreon](https://www.patreon.com/p4535992)

## License

The original work by p4535992 is available under the [MIT License](LICENSE). Contributions from other projects retain their own terms, including the two GPLv3 projects listed in [Third-party notices](THIRD_PARTY_NOTICES.md). Foundry VTT has its own [platform license](https://foundryvtt.com/article/license/).
