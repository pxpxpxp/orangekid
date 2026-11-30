# Zelda 64: Orange Kid

An unofficial **Ocarina of Time** clarity project targeting the **MiSTer N64 94MHz+ core**, with 640×480 LCD builds and a 640×240 progressive PVM Edition. Orange Kid combines crisp text, familiar artwork, selected Redux conveniences, and rendering fixes while keeping the original NTSC **20 FPS** target.

**[Open the player’s guide](https://orangekid.monster/)** · [Watch stock Zelda vs. Orange Kid](https://orangekid.monster/#showcase)

## Download v1

| Version | Framing | BPS patch |
| --- | --- | --- |
| Normal | Original cinematic and Z-targeting bars | [Download normal](https://orangekid.monster/downloads/Zelda_64_Orange_Kid_v1.bps) |
| Fullscreen | Removes visible cinematic and Z-targeting bars; retains cameras, projection, and timing | [Download fullscreen](https://orangekid.monster/downloads/Zelda_64_Orange_Kid_v1_Fullscreen.bps) |

Both variants include the same text, quality-of-life, audio, and rendering changes. Fullscreen can increase graphics work by showing more of the scene.

## PVM Edition v1.1 · Fullscreen + HUD-Free

[Download Orange Kid PVM Edition v1.1](docs/downloads/Zelda_64_Orange_Kid_PVM_v1.1.bps). Native 640×240 progressive, fullscreen cinematics and Z-targeting, fast text and Redux shortcuts. Gameplay HUD and timer digits are hidden.

English name entry uses pixel-aligned lettering. All 65 keyboard positions and 4,225 exact glyph comparisons passed, along with ROM/BPS integrity, save/reopen, cancel/re-entry and gameplay emulator checks. New hardware and full-game validation remain pending.

[Release notes and checksums](docs/downloads/Orange_Kid_PVM_v1.1_Release_Notes.txt).

## Optional HUD-Free test builds

[Normal + HUD-Free v0.6 BPS](docs/downloads/OrangeKid_HUD_Free_Test_v0_6_US10.bps) · [Fullscreen + HUD-Free v0.7 BPS](docs/downloads/OrangeKid_HUD_Free_Fullscreen_Test_v0_7_US10.bps) · [Details and regression tests](optional/hud-free/README.md)

Uses normal cinematic framing. Hides the gameplay HUD while retaining timer/quest processing, targeting and pause controls. Timed-event digits and action prompts are invisible. This optional test build has automated progression/save tests and emulator smoke checks; a complete playthrough and MiSTer validation are still pending. The default v1 downloads above are unchanged.

## Apply the patch

1. Supply a clean, big-endian **Ocarina of Time US 1.0** ROM.
2. Apply your chosen BPS patch with a BPS-compatible patcher.
3. Load the resulting ROM on the **MiSTer N64 94MHz+ core** with **8 MB RDRAM**.
4. Keep a save backup. Start fresh rather than loading an emulator savestate containing older code and assets.

Required base-ROM MD5:

```text
5bd1fe107bf8106b2ab6650abecd54d6
```

The LCD builds output **640×480 NTSC 480i**; PVM Edition outputs **640×240 progressive**. Both use 4:3. This repository distributes BPS patches and guide assets; game ROMs are not included.

## What changes compared with stock Ocarina of Time US 1.0

### Picture & framing

- Native 640×240 progressive on PVM, compared with stock 320×240. LCD options use native 640×480 interlaced. All keep 4:3 and the NTSC 20 FPS game target.
- Fullscreen PVM and LCD editions remove visible letterbox bars from cutscenes and Z-targeting, without changing the cameras, projection, timing or targeting behavior.
- HUD-free PVM hides the gameplay overlay and timer digits. Targeting, dialogue, quest and timer logic, and pause screens remain available. Timed events still run even when their countdown is hidden.
- The PVM edition is designed to keep a progressive output mode for scalers and CRTs. This is not a claim that it opens pause menus faster than stock, which also uses progressive output in the scenes shown.

### Gameplay & Redux

- New files skip the dream, Navi’s arrival and Saria’s opening greeting. Link starts outside his Kokiri Forest house at 10:00 with three hearts and an empty inventory; forest saves resume outside the house.
- Ordinary English dialogue reveals faster, up to 12 glyphs per update. Scripted pauses, deliberately slow text, choices and credits retain their intended timing behavior.
- D-pad Up uses the Lens of Truth; Down uses the ocarina; Left toggles Iron Boots; Right toggles Hover Boots. You must own the item, and boots require adult Link. Press the same boot shortcut again to return to Kokiri Boots.
- Blocks push and pull faster without changing their grid movement or destination.

### Text, menus & artwork

- Orange Kid lettering for dialogue and plain UI text, with cleaner spacing, a one-column lowercase i, point-sampled glyphs and aligned inline button icons.
- File 1–3, Copy, Erase, Options, Yes, Quit and END use Orange Kid lettering. English name entry uses pixel-aligned glyphs for keyboard and typed names, with a clearer S.
- Action labels use crisp white lettering with a black outline; Return and Decide retain their familiar look, and Save gets its own point-sampling fix.
- Original Zelda logo, 57 English area-entry cards, printed map position names and dungeon headings stay intact. Bottom map labels, item names and navigation prompts use Orange Kid.
- Centered PRESS START, Orange Kid copyright lettering, and “Dedicated to Walt Jr: 1992 - 2026” on the title screen.

### Sound & rendering

- Softer, warmer rupee pickup with a short reverb. Music, other effects and rupee-counting ticks are unchanged.
- Reuses prepared pause-background and monochrome graphics data. Optimizes pause anti-alias filtering while preserving sampled output.
- Restores fog in pre-rendered rooms, checks graphics memory before submitting tasks, stabilizes framebuffer selection, and safely falls back when an old transition assumes the stock framebuffer width.
- Corrects grayscale framebuffer row loading for the high-resolution renderer. These are rendering fixes, not a measured MiSTer frame-rate increase.

## MiSTer reference settings

| Setting | Value |
| --- | --- |
| Video Out | Original (VI) |
| VI Colorbits | 24 |
| VI Bilinear | Off |
| VI Deblur | On |
| VI Gamma | Off |
| VI Dedither / Antialias | Original |
| VI Divot / Noisedither | Original |
| Texture Filter | Original |
| Dithering / LOD Textures | Original |
| Error Overlay | Off |

The guide uses real emulator footage from unmodified US 1.0 and Orange Kid PVM Edition. Emulator screenshots do not exactly reproduce MiSTer’s VI deblur output.

## Validation

The final build passed build, checksum, DMA, BPS, and targeted regression checks described in the [test pipeline guide](https://orangekid.monster/downloads/Test_Pipeline_v1.txt). A full hardware playthrough and measured MiSTer FPS comparison of the final fixes have not been established.

For the static website:

```sh
python3 check_site.py
node test_interactions.cjs
```

The Python check requires Pillow. The site is served from `main:/docs` with `.nojekyll`; no site build dependencies are required.

## MiSTer N64 core credits

- **Corn** — the unofficial 94MHz+ turbo core builds targeted by Orange Kid and used for the user’s MiSTer hardware testing.
- **[Robert Peip (FPGAzumSpass)](https://github.com/RobertPeip)** — creator of the original MiSTer Nintendo 64 core that these builds are based on. See the **[MiSTer N64 core repository](https://github.com/MiSTer-devel/N64_MiSTer)**.

Thank you to both developers, and to the MiSTer contributors and testers whose work makes this project possible.

## Redux credits

Ocarina of Time Redux was started by **[Maroc](https://github.com/Maroc-rh/Ocarina-of-Time-REDUX)**, with continuation and documentation by **[ShadowOne333](https://github.com/ShadowOne333/Zelda64-Redux-Documentation)**. Orange Kid integrates selected quality-of-life additions from this work.

This is an unofficial fan project. Original game artwork belongs to its respective rights holders. No new license is assigned to third-party artwork or fonts.

Fullscreen + HUD-Free v0.7 passes build integrity, timer/save and fullscreen-rendering regressions. Emulator, complete-playthrough and MiSTer checks for this combined variant remain pending. [About Orange Kid and credits](https://orangekid.monster/#about).
