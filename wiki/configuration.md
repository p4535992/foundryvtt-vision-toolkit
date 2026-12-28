# Configuration

Open **Configure Settings → Vision Toolkit** as a GM. The feature settings apply to the world. The active GM Vision mode and debug logging are local to each client. Vision settings update the current scene. Movement settings apply to the next move.

## GM controls

- **Ctrl+I** toggles **Ignore Token Vision** in the token controls. Use it to move a sighted token while keeping the map in view. It starts off each time you load the world.
- **Ctrl+G** or a right-click on **Lighting Controls** toggles **GM Vision**. The lighting icon fills in while the mode is active. It is off by default and remembers your last selection.

You can reassign both shortcuts in **Configure Controls** under **Vision Toolkit**.

## Vision

| Setting                         | Default | Effect                                                                                                                         |
| ------------------------------- | ------- | ------------------------------------------------------------------------------------------------------------------------------ |
| Enable GM Vision                | On      | Makes the GM lighting toggle available. When active, it brightens the scene and reveals fog and unseen tokens to the GM.       |
| Enable Reveal Observable Tokens | Off     | Shows players non-hidden tokens for actors they can observe or own. Stripes identify those outside normal vision.              |
| Hidden Tokens Can See           | Off     | A player can retain sight through a hidden token they own or control when the token has sight and the scene uses token vision. |
| Hidden Tokens Emit Light        | Off     | A hidden token can still emit its configured light within the light source’s darkness range.                                   |

The two hidden-token options use the token’s **Hidden** flag. Sight is limited to the currently viewed level. Emitted light can give away a hidden token’s location.

## Movement

| Setting                                  | Default | Effect                                                                                            |
| ---------------------------------------- | ------- | ------------------------------------------------------------------------------------------------- |
| Ignore Token Vision While Dragging       | Off     | Temporarily ignores token vision on the GM client during a drag with a sighted token.             |
| Disable Token Movement Animations for GM | Off     | Skips the animation for moves initiated by the GM.                                                |
| Skip Animation Through Walls             | On      | Skips animations across a blocking wall or a change of level.                                     |
| Enable Token Warp                        | On      | Enables the next four settings and the **Q** modifier.                                            |
| Skip GM Movement Through Walls           | On      | Skips animation when a GM moves a token through a wall or between levels.                         |
| Skip Movement Animations by Default      | Off     | Makes movement instant in scenes where Token Warp is enabled.                                     |
| Excluded Scenes                          | Empty   | Enter scene IDs or UUIDs separated by semicolons.                                                 |
| Token Movement Speed                     | 6       | Sets the speed in grid spaces per second from 1 to 20. Explicit animation speeds take precedence. |

Hold **Q** when committing a move to skip its animation. Token Warp respects scene exclusions. **Skip Animation Through Walls** and **Disable Token Movement Animations for GM** operate independently. For example, to skip wall crossings only on GM moves, turn off **Skip Animation Through Walls** and keep **Skip GM Movement Through Walls** on.

The controls change how a move is displayed. Foundry decides where the token can move.

## Other modules

Keep **libWrapper** active. The [manifest](../src/module.json) lists conflicts with Ignore Vision, Ignore Vision Variant, GM Token Drag Visibility v2, No Token Vision Animation, Hidden Tokens Can See too, Don’t reveal my map and Token Warp.

Vision Toolkit skips the embedded GM Vision or Reveal Observable Tokens implementation when the corresponding standalone module is active. Choose one implementation of each feature.

## Troubleshooting

If an excluded scene still skips animations, check the two independent movement options above. If a GM shortcut does nothing, check the canvas, the keybinding and whether the standalone module is active.

For other problems, select **Enable debugging** on the affected client, open the console with **F12** and repeat the action. Include the relevant errors in your [bug report](https://github.com/p4535992/foundryvtt-vision-toolkit/issues). Remove private information from logs and screenshots.

[Documentation](README.md) · [Verification](verification.md)
