<!-- foundry-module-template:installation:start -->

## Installation

**Vision Toolkit {{VERSION}}** requires Foundry VTT 14 and **libWrapper**. Disable **Player Perspective** before enabling Vision Toolkit.

In **Setup → Add-on Modules → Install Module**, paste this link into **Manifest URL** and click **Install**.

{{MANIFEST_URL}}

The manifest downloads the [module.zip attached to this release]({{DOWNLOAD_URL}}).

For the [latest stable release]({{LATEST_RELEASE_URL}}), use the manifest attached to that release.

{{UPDATE_POLICY}}

{{UPDATE_MANIFEST_URL}}

For manual installation, extract **module.zip** into `Data/modules/` and check for `Data/modules/{{MODULE_ID}}/module.json`. Restart Foundry and enable libWrapper and Vision Toolkit in your world.

<!-- foundry-module-template:installation:end -->
