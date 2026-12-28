# Configuration

Open **Configure Settings → Vision Toolkit** as a GM. The feature settings apply to the world. The active GM Vision mode and debug logging are local to each client. Reload the affected clients after changing options that register controls or wrappers at startup.

## GM controls

- **Ctrl+I** toggles **Ignore Token Vision** in the token controls. Use it to move a sighted token while keeping the map in view. It starts off each time you load the world.
- **Ctrl+G** or a right-click on **Lighting Controls** toggles **GM Vision**. The lighting icon fills in while the mode is active. The mode starts off and remembers your last selection.

You can reassign both shortcuts in **Configure Controls** under **Vision Toolkit**.

## Vision

| Setting                         | Default | Effect                                                                                                                         |
| ------------------------------- | ------- | ------------------------------------------------------------------------------------------------------------------------------ |
| Enable GM Vision                | On      | Makes the GM lighting toggle available. When active, it brightens the scene and reveals fog and unseen tokens to the GM.       |
| Enable Reveal Observable Tokens | Off     | Shows players non-hidden tokens for actors they can observe or own. Stripes identify those outside normal vision.              |
| Invisible tokens can see        | Off     | A player can retain sight through a hidden token they own or control when the token has sight and the scene uses token vision. |
| Invisible tokens emit light     | Off     | A hidden token can still emit its configured light within the light source’s darkness range.                                   |

The two “Invisible tokens” options use the token’s **Hidden** flag. Emitted light can give away a hidden token’s location.

## Movement

| Setting                                            | Default | Effect                                                                                       |
| -------------------------------------------------- | ------- | -------------------------------------------------------------------------------------------- |
| Disable the token vision when is dragged from a GM | Off     | Suspends token vision for the GM during a drag with a sighted token.                         |
| Disable Token Movement Animations for GM           | Off     | Skips the movement animation for token updates made by the GM.                               |
| Do not reveal map on moving through wall           | On      | Skips the animation if Foundry detects a collision on the path.                              |
| Enable token warp                                  | On      | Enables the additional Token Warp movement handler. See [Troubleshooting](#troubleshooting). |
| Walls cancel token movement animation              | On      | Requests an instant move when a GM’s measured path crosses a wall.                           |
| No token movement animations by default            | Off     | Requests instant movement for measured paths.                                                |
| Excluded Scenes                                    | Empty   | Enter scene IDs or UUIDs separated by semicolons to exclude scenes from automatic warping.   |
| Token movement animation speed                     | 6       | Accepts whole numbers from 1 to 20.                                                          |

The last four settings belong to Token Warp. The wall collision option **Do not reveal map on moving through wall** works independently.

## Other modules

Keep **libWrapper** active. The [manifest](../src/module.json) lists conflicts with Ignore Vision, Ignore Vision Variant, GM Token Drag Visibility v2, No Token Vision Animation, Invisible tokens can see too, Don’t reveal my map, Token Warp and GM Vision.

Vision Toolkit skips the embedded GM Vision or Reveal Observable Tokens implementation when the corresponding standalone module is active. Choose one implementation of each feature.

## Troubleshooting

If moving a token produces `ReferenceError: options is not defined`, turn off **Enable token warp** and try the same move again. You can leave **Do not reveal map on moving through wall** enabled.

For other problems, select **Enable debugging** on the affected client, open the console with **F12** and repeat the action. Include the relevant errors in your [bug report](https://github.com/p4535992/foundryvtt-vision-toolkit/issues). Remove private information from logs and screenshots.

[Documentation](README.md) · [Verification](verification.md)
