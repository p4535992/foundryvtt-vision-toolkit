# Changelog

Changes follow [Keep a Changelog](https://keepachangelog.com/en/1.1.0/). Dates for historical versions come from the corresponding Git tags.

## [Unreleased]

## [14.0.0] - 2026-12-28

### Added

- Add a read-only player and party perspective for GMs with Shift+V, a player selector and saved fog for the current level. Declare a conflict with Player Perspective.
- Support Foundry 14 scene controls, token visibility, canvas filters and movement paths.
- Add GM transfers within and between scene levels. Keep coordinates or pick a point while preserving group offsets.
- Preview the destination of each selected token and show GM-only indicators for level changes, instant moves, wall crossings, blocked transfers and confirmed arrivals.
- Add a GM panel with local brightness, fog transparency, temporary token sight and a scene picker for Token Warp exclusions.
- Add Italian translations and complete German translations for settings and keybindings.

### Changed

- Allow Vision Toolkit to run across game systems by removing the D&D 5e restriction.
- Target Foundry 14 and keep the module ID and previous setting keys. Combine the two wall rules into a single choice.
- Move the instant movement shortcut from Q to a rebindable J. Reserve Shift+J for GM transfers and V for temporary token sight.
- Align GM Vision and Reveal Observable Tokens with upstream versions 2.0.5 and 2.0.3. Defer to the standalone modules when active.
- Apply vision changes in the current scene and keep GM drag overrides local to the client.
- License the original Vision Toolkit work under MIT and document the separate terms for third-party contributions.
- Separate installation and usage from the settings and development guides in the wiki.
- Move translations to `src/lang/`, use lowercase hyphenated filenames and load JavaScript through explicit relative imports.
- Align package metadata and module constants with the Foundry manifest.

### Fixed

- Evaluate the actual movement path without submitting a second token update. Respect zero coordinates, scene exclusions and explicit animation options.
- Recheck hidden-token sight and light sources when settings change.
- Preserve Foundry’s own visibility and detection results before adding the striped overlay.

### Removed

- Remove the old Vite and Svelte build, pack utilities, release workflow, Husky hooks and legacy ESLint configuration.
- Remove unused Foundry 11 backup files and empty placeholders.

## [2.1.13] - 2024-07-23

### Fixed

- Read the active GM Vision setting when refreshing scene darkness.

### Changed

- Set the supported Foundry generation to 12.

## [2.1.12] - 2024-06-09

### Added

- Add Token Warp settings for movement speed, walls and excluded scenes.

### Changed

- Adapt vision, light and movement handling for Foundry 12.

## [2.1.11] - 2024-04-09

### Added

- Reveal observable tokens to players with Observer or Owner permission.

### Changed

- Update the embedded GM Vision integration.

## [2.1.10] - 2024-03-31

### Changed

- Update GM Vision to match the upstream module.

## [2.1.9] - 2024-02-25

### Added

- Add a client setting for debug logging.

## [2.1.8] - 2024-02-03

### Changed

- Organize vision and movement helpers into classes and update the GM Vision keybinding labels.

## [2.1.7] - 2024-02-02

### Changed

- Move the Ignore Vision controls and keybinding handler into the feature helper.

## [2.1.6] - 2023-11-02

### Fixed

- Import the module identifier used by Ignore Vision.

## [2.1.5] - 2023-11-02

### Changed

- Rename Ignore Vision Variant to Vision Toolkit and switch the module ID to `vision-toolkit`.

## [2.1.4] - 2023-08-27

### Added

- Add settings for hidden token sight, light emission and movement through walls.

## [2.1.3] - 2023-08-26

### Changed

- Update release links to use version tags without the `v` prefix.

## [2.1.2] - 2023-08-14

### Fixed

- Skip the embedded GM Vision integration when the standalone module is active.

## [2.1.1] - 2023-08-13

### Added

- Integrate GM Vision into the module.

## [2.1.0] - 2023-08-13

### Changed

- Update the module for Foundry 11.

## [2.0.2] - 2023-04-23

### Changed

- Rename the fork to Ignore Vision Variant.

## [2.0.1] - 2023-03-11

### Added

- Add controls for movement animations and hidden token vision and lighting.

## [2.0.0] - 2023-01-08

### Added

- Add a GM option to disable token vision during a drag.

## Earlier releases

The original changelog groups versions 0.0.1 and 0.0.2 as the first release.
