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

Vision Toolkit gives game masters more control over what they see and how tokens move in Foundry VTT. Keep the entire map visible while managing tokens, inspect the world from a player's point of view, and move characters through complex maps without accidentally revealing unexplored areas.

The module is system agnostic and available in English, German and Italian.

## Features

### Unrestricted map view

Keep the entire scene visible while selecting and controlling a token, without being limited by its field of vision. Press **Ctrl+I** to switch between the full map and normal token vision. You can also enable this behavior only while dragging a token, so the previous view returns automatically when you drop it or cancel the movement.

### Adjustable lighting and fog

Brighten dark scenes and look through unexplored fog without changing what players see. Press **Ctrl+G** or right-click the lighting controls to toggle the enhanced view. Open the Vision Toolkit panel in the token toolbar to adjust brightness and fog transparency independently. Tokens that would otherwise be unseen are marked with diagonal stripes.

![A token with the striped visibility overlay](wiki/demo.png)

### Temporary sight preview

Hold **V** with a sighted token selected to temporarily suspend the enhanced map view and see through the selected token's eyes. Release the key to restore your previous view. This is useful for quickly checking whether a character can see an enemy, a doorway or a particular part of the map.

### Player and party view

Press **Shift+V** to preview the scene from the perspective of an individual player or the entire party, including offline players. The preview combines current sight with saved exploration on the current scene level, taking token permissions and shared fog into account. You can switch between players, refresh saved exploration, pan and zoom without modifying their sessions or exploration history. Press **Esc** to return to the GM view.

The preview simulates the player's view with no token selected; unsaved exploration and personal display settings may differ from their actual screen. The combined party view may include information known to only one player.

### Direct token relocation

Select one or more unlocked tokens and press **Shift+J** to move them directly to another position or level within the same scene. Keep their map coordinates when changing floors, or choose a destination by clicking on the map. Groups retain their relative positions and, where possible, their relative height above the floor.

The placement preview shows where each token will arrive before confirming the transfer. Press **Esc** to cancel. The move skips intermediate positions and animation, so unexplored areas along the route remain hidden while normal sight and lighting apply at the destination.

### Visual movement feedback

Special movements provide visual feedback visible only to the GM performing them. Colored icons and rings distinguish level changes, instant moves, wall crossings, blocked placements and successful arrivals. Level changes also show the destination elevation. The arrival indicator can pulse to confirm that the move completed.

Colors, opacity, display duration and arrival animation can be customized in the Vision Toolkit panel. Indicators can also be disabled entirely.

### Movement speed and instant movement

Adjust the default movement speed from 1 to 20 grid spaces per second, hold **J** to move instantly, or configure eligible moves to always skip animation. A separate setting allows all GM-initiated moves to skip animation.

You can also select which scenes should use these movement options. The panel shows whether the current scene is included. Normal movement continues to respect Foundry's movement constraints, and explicit animation settings take precedence over the default speed.

### Concealed movement across walls and floors

Prevent movement animations from exposing rooms behind walls or intermediate floors when Foundry permits a token to cross them. Choose whether these animations should be skipped for everyone, only for the GM in eligible scenes, or for no one. This setting changes the animation, not movement permissions.

### Sight and lighting for hidden tokens

Independently allow hidden tokens to retain sight or continue emitting their configured light. Players who own or control an eligible hidden token can keep seeing through it, and hidden light sources can illuminate the scene within their configured darkness range. Remember that emitted light may reveal a hidden token's location.

### Permission-based visibility

Allow players to see non-hidden tokens belonging to actors they have Observer or Owner permission on, even when those tokens are outside their normal field of vision. Diagonal stripes distinguish tokens revealed this way. Tokens deliberately hidden by the GM or excluded by the current level remain concealed.

### Keyboard shortcuts

| Shortcut      | Action                                      |
| ------------- | ------------------------------------------- |
| **Ctrl+I**    | Toggle unrestricted map view                |
| **Ctrl+G**    | Toggle enhanced lighting and fog visibility |
| **Hold V**    | Temporarily preview token sight             |
| **Shift+V**   | Preview an individual player or the party   |
| **Hold J**    | Move instantly                              |
| **Shift+J**   | Relocate selected tokens                    |
| **Esc**       | Exit the preview or cancel placement        |

Shortcuts can be reassigned under **Configure Controls → Vision Toolkit**. World-wide feature options are available under **Configure Settings → Vision Toolkit**, while personal display and indicator preferences are available in the Vision Toolkit token-toolbar panel.

## Installation

Install Vision Toolkit using Foundry's add-on module browser, when listed, or the latest stable manifest:

- [Manifest URL](https://github.com/p4535992/foundryvtt-vision-toolkit/releases/latest/download/module.json)
- [Module ZIP](https://github.com/p4535992/foundryvtt-vision-toolkit/releases/latest/download/module.zip)
- [All releases](https://github.com/p4535992/foundryvtt-vision-toolkit/releases)

1. Open **Setup → Add-on Modules → Install Module**.
2. Paste the manifest URL into **Manifest URL** and click **Install**. Install any dependencies required by the manifest.
3. Open your world and enable Vision Toolkit and its required dependencies under **Manage Modules**.

For manual installation, extract the module ZIP into `Data/modules/` and restart Foundry. Check the compatibility badge and manifest before installing.

## Documentation

[Settings guide](wiki/configuration.md) · [Documentation](wiki/README.md) · [Changelog](CHANGELOG.md)

## Issues

Search [GitHub Issues](https://github.com/p4535992/foundryvtt-vision-toolkit/issues) before opening a report. Include your Foundry, game system and Vision Toolkit versions, the affected user's role, any relevant console errors and the steps to reproduce the problem.

## Credits

Thanks to Manuel Vögele, mark pearce, MAClavell, Soemer, xaukael, thatlonelybugbear and dev7355608 for their contributions and inspiration. See [Third-party notices](THIRD_PARTY_NOTICES.md) for original authorship, attribution and licensing details.

[Help translate Vision Toolkit](https://weblate.foundryvtt-hub.com/engage/vision-toolkit/) · [Support p4535992 on Patreon](https://www.patreon.com/p4535992)

## License

The original work by p4535992 is available under the [MIT License](LICENSE). Third-party contributions retain their respective licenses, as documented in [Third-party notices](THIRD_PARTY_NOTICES.md). Foundry VTT has its own [platform license](https://foundryvtt.com/article/license/).
