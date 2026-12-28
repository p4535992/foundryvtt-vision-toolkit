# Verification

## Source checks

With Node.js available, run these syntax checks from the repository root in PowerShell.

```powershell
Get-ChildItem -LiteralPath src -Recurse -Filter *.js | ForEach-Object {
    node --check $_.FullName
    if ($LASTEXITCODE -ne 0) { throw $_.FullName }
}
```

Check the [manifest](../src/module.json) against the entry point, translations and [module identity](development.md#versions-and-releases). Check the README links and preview the example image.

## Foundry checks

Use a [test world](development.md#local-setup) with a GM and a player connected in separate sessions. Start with only libWrapper and Vision Toolkit enabled. Use a dark scene with token vision, a wall, a sighted player token and another token behind the wall.

1. Select the player token as GM. Press **Ctrl+I** twice. Only the GM’s view should switch between the full map and the token’s perspective.
2. Press **Ctrl+G**. Check the brightness, fog, lighting icon and [striped overlay](demo.png). Right-click **Lighting Controls** to switch back. Compare the player’s view before and after.
3. Enable **Ignore Token Vision While Dragging**. Drag a sighted token, cancel the drag, then repeat and drop it. Check that token vision returns both times.
4. Move a token across a wall and watch the player’s view for unintended reveals. Check the browser console. If Token Warp fails, record the error and [check the independent wall settings](configuration.md#troubleshooting).
5. Select **Enable Reveal Observable Tokens**. Grant Observer permission on the actor behind the wall, then remove it. Compare the result with a token hidden by the GM.
6. Hide a player-owned token with sight and a light source. Toggle the two hidden-token settings separately. Check sight on the owner’s client and light on both clients. Switch both off again while the token is hidden and check that the sources disappear.

## Movement checks

Observe the update operation in [preMoveToken](https://foundryvtt.com/api/v14/functions/hookEvents.preMoveToken.html) after Vision Toolkit has run. Check the destination on both clients after each move.

- Start with an open path and check that the token animates. Then ask Foundry to move through a blocking wall. If Foundry stops the token at the wall, the completed path does not cross it. In the test world, repeat as a GM with `constrainOptions: { ignoreWalls: true }` on that update to exercise a permitted crossing. Check that the crossing skips animation with default settings.
- Exclude the current scene by UUID. Repeat with **Skip Animation Through Walls** enabled and disabled. A scene exclusion only disables Token Warp.
- Set a speed and request a different explicit speed for one update. Confirm that the explicit speed wins.
- Move to the first grid column, then move along that column. Check that zero coordinates work and each action produces one move.
- Edit the token name without moving it. The movement handler should remain idle.

Restore the test settings when finished. Record the Foundry build, system version and any console errors with the results.
