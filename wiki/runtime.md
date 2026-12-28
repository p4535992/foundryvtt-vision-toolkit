# Vision and movement in Foundry 14

Vision Toolkit 14 targets Foundry 14. The last published Foundry 12 build is [2.1.13](https://github.com/p4535992/foundryvtt-vision-toolkit/releases/tag/2.1.13). Existing worlds keep the `vision-toolkit` namespace and all 14 original setting keys. The new wall selector derives its initial value from the two previous wall settings. Brightness and fog transparency are local preferences. English, German and Italian cover all six shortcuts.

## Comparison with the upstream modules

| Feature                                                                                                      | Behavior in 2.1.13                                                                                   | Foundry 14 implementation                                                                                                                                          |
| ------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| [GM Vision 2.0.5](https://github.com/dev7355608/gm-vision/tree/v2.0.5/scripts)                               | Used the old control array and jQuery render hook. Could reveal a token excluded by a canvas filter. | Uses the lighting button in the rendered controls, the current keyboard manager and a GM-only illumination shader. Respects preview, level and filtering checks.   |
| [Reveal Observable Tokens 2.0.3](https://github.com/dev7355608/reveal-observable-tokens/tree/v2.0.3/scripts) | Tested visibility around the token center with an estimated tolerance.                               | Uses the result of Foundry’s own visibility test, including the token’s visibility points and special senses. Only eligible, previously unseen tokens get stripes. |
| Shared detection filter                                                                                      | Used global filter classes and shader strings.                                                       | Implements the Foundry 14 shader factories. A shared, lazily created filter sizes stripes to the canvas UI scale and zoom.                                         |

Both upstream modules declare support starting at Foundry 13. This implementation uses Foundry 14 movement and level APIs. See [third-party notices](../THIRD_PARTY_NOTICES.md) for attribution.

## Client isolation

[Startup](../src/module.js) registers the settings and restricted keybindings during `init`. At `setup` the module checks canvas availability and libWrapper. It registers only the visibility wrapper relevant to that client. An active standalone module takes precedence over its corresponding built-in feature.

- [GM Vision](../src/scripts/gm-vision-helpers.js) changes the rendered view on the GM client. The fog overlay and darkness filter belong to the current canvas. The toggle does not update a scene document or another user’s settings.
- [Ignore Token Vision](../src/scripts/ignore-vision-helpers.js) uses separate flags for the GM toggle and a drag. Completing or cancelling a drag clears only the temporary flag. This preserves manual overrides and leaves scene token vision unchanged.
- [Reveal Observable Tokens](../src/scripts/reveal-observable-tokens-helpers.js) first asks Foundry whether the token is visible. An extra reveal requires an actor with at least Observer permission. Hidden tokens, previews, filtered tokens and tokens culled on other levels stay excluded.
- [Hidden sources](../src/scripts/hidden-token-can-see-and-light-helpers.js) make sight and positive light independent. A player needs ownership or control for hidden sight. Changing either setting re-evaluates hidden tokens so an existing source can also be removed.

## Player perspective

The [GM selector](../src/scripts/player-perspective.js) keeps the current account and level. [Visibility checks](../src/scripts/perspective-visibility.js) use the selected users’ permissions and prevent the GM fallback to unrestricted sight when no source is active. The module suspends its GM Vision and Ignore Token Vision overrides for the preview.

The [fog overlay](../src/scripts/perspective-fog.js) reads [FogExploration.load](https://foundryvtt.com/api/v14/classes/foundry.documents.FogExploration.html#load) for the viewed level. A local mask combines the saved player images when needed. The GM’s exploration sprite stays separate. The module suppresses preview commits and releases the temporary texture on exit. Changing the selection cancels pending loads.

## Transfers

[GM transfers](../src/scripts/token-transfer.js) use [Scene.moveTokens](https://foundryvtt.com/api/v14/classes/foundry.documents.Scene.html#movetokens) with one `displace` destination per token and no animation or ruler. Switching the GM’s viewed level to choose a destination does not move a token. The code checks the scene, level and source positions again before committing. A cross-level transfer preserves height above the source base where possible, then clamps the result to the destination level.

Foundry evaluates sight at the destination. There is no need to reset fog, write its texture, hide the token or change player ownership. A transfer is separate from the Token Warp animation preferences.

[Movement indicators](../src/scripts/movement-indicators.js) draw local HTML over the canvas. The preview and the final displacement use the same snapped positions, group bounds and elevation calculation. The preview image creates no scene entity or source. The token texture, tint and selection border remain untouched. The GM receives a check for each successful transfer result. For regular moves with skipped animation, the module matches the local decision to the accepted movement by token and movement ID.

## Movement

The old Token Warp handler ran on every token update, read undefined variables and could initiate another update from the first one. [Movement handling](../src/scripts/token-movement.js) now runs on the initiating client through [preMoveToken](https://foundryvtt.com/api/v14/functions/hookEvents.preMoveToken.html). It reads the completed part of the movement path, leaving pending steps, coordinates and destination validation to Foundry.

Holding **J** skips animation in eligible scenes. **Q** belongs to Foundry’s [vertical movement controls](https://foundryvtt.com/article/measurement/). The old code also read the Elevation Ruler pathfinding shortcut and tried to reconstruct the destination from ruler segments. This version leaves pathfinding and elevation to Foundry and does not bind that third-party shortcut.

The handler preserves explicit animation suppression. It applies the GM override and the applicable Token Warp settings, then checks each travelled segment for a wall collision or a level change when required. An excluded scene skips Token Warp only. For animated moves, an explicit speed or duration takes precedence over the configured default. A single update operation can cover several tokens, so disabling animation affects that operation.

[Settings and defaults](configuration.md) · [Verification](verification.md)
