# Third-party notices

The [MIT License](LICENSE) covers the original work by p4535992. The following credits and license references come from the [2.1.13 README](https://github.com/p4535992/foundryvtt-vision-toolkit/blob/2.1.13/README.md) and repository history. The project license does not replace third-party terms.

## Original module and integrations

| Project                                                                                 | Author                   | License or reference recorded by Vision Toolkit                                     |
| --------------------------------------------------------------------------------------- | ------------------------ | ----------------------------------------------------------------------------------- |
| [Ignore Vision](https://github.com/manuelVo/foundryvtt-ignore-vision)                   | Manuel Vögele (manuelVo) | MIT, see the historical notice below                                                |
| [GM Token Drag Visibility v2](https://github.com/MAClavell/GM-Token-Drag-Visibility-v2) | MAClavell                | [GPLv3](https://github.com/MAClavell/GM-Token-Drag-Visibility-v2/blob/main/LICENSE) |
| [No Token Vision Animation](https://github.com/MAClavell/No-Token-Vision-Animation)     | MAClavell                | [GPLv3](https://github.com/MAClavell/No-Token-Vision-Animation/blob/main/LICENSE)   |
| [Invisible tokens can see too](https://github.com/soemer/invisible-tokens-can-see-too)  | Soemer                   | [Foundry package development terms](https://foundryvtt.com/article/license/)        |
| [Don’t reveal my map](https://github.com/soemer/do-not-reveal-my-map)                   | Soemer                   | [Foundry package development terms](https://foundryvtt.com/article/license/)        |
| [Canvas Fade In Out](https://github.com/xaukael/canvas-fade-in-out)                     | xaukael                  | [MIT](https://github.com/xaukael/canvas-fade-in-out/blob/main/LICENSE)              |
| [Token Warp](https://github.com/thatlonelybugbear/token-warp)                           | thatlonelybugbear        | [MIT](https://github.com/thatlonelybugbear/token-warp/blob/main/LICENSE)            |
| [GM Vision](https://github.com/dev7355608/gm-vision)                                    | dev7355608               | [MIT](https://github.com/dev7355608/gm-vision/blob/main/LICENSE)                    |
| [Reveal Observable Tokens](https://github.com/dev7355608/reveal-observable-tokens)      | dev7355608               | [MIT](https://github.com/dev7355608/reveal-observable-tokens/blob/main/LICENSE)     |

The Ignore Vision history also includes the Foundry 10 changes by mark pearce.

### GM drag and movement animations

The two MAClavell projects listed above were credited for [GM token dragging](https://github.com/p4535992/foundryvtt-vision-toolkit/blob/2.1.13/src/scripts/disable-vision-on-drag-as-gm-helpers.js) and [movement animations](https://github.com/p4535992/foundryvtt-vision-toolkit/blob/2.1.13/src/scripts/no-token-animation-helpers.js) in the Foundry 12 release. The repository retains the [GNU General Public License, version 3](LICENSES/GPL-3.0.txt). Review the origin and permissions of these implementations before distributing the combined module as MIT-only.

### Vision and detection filters

Vision Toolkit adapts the detection filter and vision behavior from [GM Vision 2.0.5](https://github.com/dev7355608/gm-vision/tree/v2.0.5/scripts) and [Reveal Observable Tokens 2.0.3](https://github.com/dev7355608/reveal-observable-tokens/tree/v2.0.3/scripts). Both use the [MIT permission notice and disclaimer](LICENSE).

- Copyright (c) 2023 dev7355608 (GM Vision)
- Copyright (c) 2024 dev7355608 (Reveal Observable Tokens)

### Historical MIT notice

The [early fork license](https://github.com/p4535992/foundryvtt-vision-toolkit/blob/9025adc21c33fbea16b9a9abe02c3743d0c79027/LICENSE) reads “Copyright (c) 2022”. The [MIT permission notice and warranty disclaimer](LICENSE) are unchanged.

## Development template

The editor settings, formatting conventions and documentation layout follow the [Foundry VTT JavaScript module template](https://github.com/p4535992/foundryvtt-module-template). Its [MIT license](https://github.com/p4535992/foundryvtt-module-template/blob/1292b7d9f6fead06de96a2bff86fb58a23d70830/LICENSE) uses the same [permission notice and disclaimer](LICENSE).

- Copyright (c) 2025 p4535992
- Copyright (c) 2025 Derek Fredrickson (original module template)

## Required software

- [libWrapper](https://github.com/ruipin/fvtt-lib-wrapper) is installed separately under its [LGPLv3 license](https://github.com/ruipin/fvtt-lib-wrapper/blob/master/LICENSE).
- [Foundry Virtual Tabletop](https://foundryvtt.com/) has its own [End User License Agreement](https://foundryvtt.com/article/license/), including the Limited License for Package Development.
