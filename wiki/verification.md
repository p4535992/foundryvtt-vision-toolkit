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
3. Enable the GM drag option and reload the GM client. Drag a sighted token, cancel the drag, then repeat and drop it. Check that token vision returns both times.
4. Move a token across a wall and watch the player’s view for unintended reveals. Check the browser console. If Token Warp fails, record the error and [isolate the wall setting](configuration.md#troubleshooting).
5. Select **Enable Reveal Observable Tokens** and reload the player client. Grant Observer permission on the actor behind the wall, then remove it. Compare the result with a token hidden by the GM.
6. Hide a player-owned token with sight and a light source. Toggle the two hidden-token settings separately. Check sight on the owner’s client and light on both clients.

Restore the test settings when finished. Record the Foundry build, system version and any console errors with the results.
