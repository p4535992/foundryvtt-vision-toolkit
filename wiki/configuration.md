# Configuration

Open **Configure Settings → Vision Toolkit** as a GM. The feature settings apply to the world. GM Vision mode, brightness, fog transparency, movement indicators and debug logging are local to each client. Vision settings update the current scene. Movement settings apply to the next move.

## GM controls

- **Ctrl+I** toggles **Ignore Token Vision** in the token controls. Use it to move a sighted token while keeping the map in view. It starts off each time you load the world.
- **Ctrl+G** or a right-click on **Lighting Controls** toggles **GM Vision**. The lighting icon fills in while the mode is active. It is off by default and remembers your last selection.

- Use **Vision Toolkit** in the token toolbar to adjust **Brightness boost** (50% by default) and **Fog transparency** (100%) while GM Vision is active. These controls affect the GM display only. They leave the scene’s darkness and exploration history intact.
- Hold **V** with a sighted token selected to temporarily suspend the built-in GM view overrides. Release it to restore your previous view. This shows token sight, which may differ from a player’s combined sight and explored fog.

Reassign shortcuts under **Configure Controls → Vision Toolkit**.

### Player perspective

Press **Shift+V**, click **Player perspective** in the token controls or open it from **Vision Toolkit**. If a selected token has a player owner, that player is suggested first. The list includes online and offline players. Change the selection in the banner to compare their views.

- A player’s view combines sight from eligible tokens on the current level, as when the player has no token selected. It respects Observer permissions, hidden token settings and journal access. **V** still previews the selected tokens.
- **Party · all players** combines sight and exploration for all non-GM users, including offline users. It can reveal information known to just one player. Check an individual view before sharing a map.
- In scenes with shared fog, everyone uses the combined saved exploration of the players. Current sight still follows the selected user. **Refresh exploration** reloads saved changes. Exploration that another client has yet to save may be missing.
- Drag to pan and use the wheel to zoom. **Exit** or **Esc** restores the original camera and built-in GM vision settings. A scene or level change closes the preview.

The preview runs on the GM client. It leaves the player’s session and saved fog untouched. The GM’s interface, third-party overlays and a player’s local settings may differ from the player’s actual screen. Disable the standalone **Player Perspective** module before enabling Vision Toolkit. If you use standalone GM Vision, switch off its view override before comparing views.

### Transfer tokens

Select one or more unlocked tokens. Press **Shift+J** or use **Transfer tokens** (stairs) in the token controls. Choose any available level of the current scene.

- **Keep coordinates** changes level without changing map coordinates.
- **Pick a point** switches the GM view to the chosen level. Click to place the first selected token there. Other selected tokens keep their offsets. **Esc** cancels before placement.

The transfer preserves height relative to the source level’s base as far as the destination allows. It skips movement animation, ruler and wall constraints even in excluded scenes. It does not expose a path between the endpoints. Normal token sight and light apply at arrival. A hidden token still follows the hidden-source options below.

### Movement indicators

Open **Vision Toolkit → Movement indicators** in the token toolbar. Indicators are on by default for the GM making the move. Ordinary animated moves stay unmarked.

| Default signal             | Meaning                                                                                                            |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| Purple stairs              | The token changes levels. The label shows both levels and the destination elevation in scene units.                |
| Cyan bolt                  | The transfer stays on the current level or the GM is skipping animation with **J** or a movement setting.          |
| Amber wall and dashed ring | Foundry accepted a crossing and the wall rule skipped its animation. The indicator grants no movement permissions. |
| Red lock and dotted ring   | A token is locked or busy, the group would leave the map or the transfer failed.                                   |
| Green check                | Foundry confirmed a special move. The ring pulses once.                                                            |

With **Pick a point**, move the pointer over the map to preview the snapped position of the whole group. If a red lock appears near an edge, move the pointer farther inside the map before clicking. **Esc** clears the preview and returns to the previous level.

Use the color swatches, **Intensity** (20–100%) and **Duration** (300–3000 ms, initially 1000 ms) to adjust the indicators. Duration applies to the feedback after an action. Turn off **Pulse on arrival** for a static check or **Show indicators** to hide all cues including placement previews. The pulse also respects the browser’s reduced motion preference. **Restore defaults** resets these controls only.

## Vision

| Setting                         | Default | Effect                                                                                                                         |
| ------------------------------- | ------- | ------------------------------------------------------------------------------------------------------------------------------ |
| Enable GM Vision                | On      | Makes the GM lighting toggle available. When active, it brightens the scene and reveals fog and unseen tokens to the GM.       |
| Enable Reveal Observable Tokens | Off     | Shows players non-hidden tokens for actors they can observe or own. Stripes identify those outside normal vision.              |
| Hidden Tokens Can See           | Off     | A player can retain sight through a hidden token they own or control when the token has sight and the scene uses token vision. |
| Hidden Tokens Emit Light        | Off     | A hidden token can still emit its configured light within the light source’s darkness range.                                   |

The two hidden-token options use the token’s **Hidden** flag. Sight is limited to the currently viewed level. Emitted light can give away a hidden token’s location.

## Movement

| Setting                                  | Default   | Effect                                                                                            |
| ---------------------------------------- | --------- | ------------------------------------------------------------------------------------------------- |
| Ignore Token Vision While Dragging       | Off       | Temporarily ignores token vision on the GM client during a drag with a sighted token.             |
| Disable Token Movement Animations for GM | Off       | Skips the animation for moves initiated by the GM.                                                |
| Skip animation across walls and levels   | All users | Applies to everyone including excluded scenes, only to the GM with Token Warp, or to no one.      |
| Enable Token Warp                        | On        | Enables the instant movement shortcut, speed and animation settings.                              |
| Skip Movement Animations by Default      | Off       | Makes movement instant in scenes where Token Warp is enabled.                                     |
| Excluded Scenes                          | Empty     | Choose scenes by name under **Vision Toolkit → Excluded scenes**.                                 |
| Token Movement Speed                     | 6         | Sets the speed in grid spaces per second from 1 to 20. Explicit animation speeds take precedence. |

Hold **J** to skip the animation for a regular move when Token Warp is enabled. Foundry still validates the route. **Q** remains available for elevation. To move directly across walls or between floors use **Transfer tokens** instead.

When upgrading, the old general wall setting takes precedence. If it was off, the GM wall setting selects either **GM only with Token Warp** or **No one**. The all-GM movement override remains independent.

## Other modules

Keep **libWrapper** active. The [manifest](../src/module.json) lists conflicts with [Player Perspective](https://foundryvtt.com/packages/player-perspective), Ignore Vision, Ignore Vision Variant, GM Token Drag Visibility v2, No Token Vision Animation, Hidden Tokens Can See too, Don’t reveal my map and Token Warp.

Vision Toolkit skips the embedded GM Vision or Reveal Observable Tokens implementation when the corresponding standalone module is active. Choose one implementation of each feature.

## Troubleshooting

If an excluded scene still skips animations, check the **All users** wall rule and the GM animation override. If a GM shortcut does nothing, check the canvas, the keybinding and whether the standalone module is active.

For other problems, select **Enable debugging** on the affected client, open the console with **F12** and repeat the action. Include the relevant errors in your [bug report](https://github.com/p4535992/foundryvtt-vision-toolkit/issues). Remove private information from logs and screenshots.

[Documentation](README.md) · [Verification](verification.md)
