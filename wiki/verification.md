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

## Player perspective

1. Give a player ownership of one sighted actor and Observer access to another. Place a visible NPC, a hidden NPC and an NPC outside both vision ranges. Leave one explored area outside current sight. Save exploration on the player client.
2. With no player token selected, compare the player’s map to **Shift+V** on the GM client. Verify visible tokens, saved fog and notes with different journal permissions. Repeat with the GM’s own vision overrides enabled.
3. Switch between a player with no sight, an offline player and the party. Verify that only players contribute to the combined exploration. Test individual, shared and disabled fog. Refresh the saved view.
4. Try dragging and using arrow keys. Confirm the original token positions. Check **Esc**, the exit button, rapid changes and changing levels. Verify the GM’s selection and vision settings and compare saved fog for both users before and after the preview.

## Level transfers and fog

1. Set up three scene levels with individual fog exploration. Give a player a token with short sight. Record explored points at the origin and in the unvisited corridor beyond sight range.
2. Select the token as GM and use **Shift+J** to pick a distant point on its own level. On the player client, wait for the fog texture to update. Check that the endpoints are explored and the corridor stays unexplored.
3. Pick another level and press **Esc** before placement. Check the original token position, level and view. Then transfer to the top level and check that the player gains sight there without moving through the intermediate floor.
4. Return with **Keep coordinates** and verify that the original exploration is preserved. Transfer a group with different heights and verify relative offsets.
5. Turn on both GM view toggles in the panel. Change the two sliders. Hold **V**, then release. Verify that only the GM view changes, including when leaving the browser window.

## GM movement indicators

1. While picking a point, compare the token previews with the final positions and elevations. Pan and zoom. Check that the player sees no indicator and gains no sight during placement. Press **Esc** on a second transfer and verify that the previews disappear.
2. Try a locked token and a group extending past the map edge. Look for red locks. Verify that neither action moves a token or produces an arrival check.
3. Hold and release **J** during a drag. Check the bolt, cancel the drag and verify cleanup. Compare a permitted wall crossing with a normal animated move. Only the former should show a dashed ring when the wall rule is the reason for skipping animation.
4. Change the colors, intensity and duration. Disable the pulse, then all indicators. Verify that movement still works. Restore defaults and check the one-second arrival cue.

## Movement checks

Observe the update operation in [preMoveToken](https://foundryvtt.com/api/v14/functions/hookEvents.preMoveToken.html) after Vision Toolkit has run. Check the destination on both clients after each move.

- Start with an open path and check that the token animates. Then ask Foundry to move through a blocking wall. If Foundry stops the token at the wall, the completed path does not cross it. In the test world, repeat as a GM with `constrainOptions: { ignoreWalls: true }` on that update to exercise a permitted crossing. Check that the crossing skips animation with default settings.
- Exclude the current scene by name. Repeat with the wall setting on **All users**, **GM only with Token Warp** and **No one**. A scene exclusion only disables Token Warp.
- Confirm that **Q** still changes elevation, **J** suppresses ordinary movement animation in included scenes and releasing **J** restores it.
- Set a speed and request a different explicit speed for one update. Confirm that the explicit speed wins.
- Move to the first grid column, then move along that column. Check that zero coordinates work and each action produces one move.
- Edit the token name without moving it. The movement handler should remain idle.

Restore the test settings when finished. Record the Foundry build, system version and any console errors with the results.
