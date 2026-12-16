# Zelda 64: Orange Kid

An unofficial **Ocarina of Time** clarity project targeting the **MiSTer N64 94MHz+ core**, with 640×480 LCD builds and a 640×240 progressive PVM Edition. Orange Kid combines crisp text, familiar artwork, selected Redux conveniences, and rendering fixes while keeping the original NTSC **20 FPS** target.

**[Open the player’s guide](https://orangekid.monster/)** · [Compare with stock](https://orangekid.monster/#showcase) · [Watch the PVM v1.1 video](https://orangekid.monster/#tour) · [Choose a patch](https://orangekid.monster/#download)

## Experimental 640×480i HUD-Free patches

Choose [Orange Kid · 4:3](docs/downloads/Orange_Kid_480i_4x3_HUD_Free.bps) or [Fat Orange Kid · 16:9 R9B](docs/downloads/Fat_Orange_Kid_480i_16x9_HUD_Free_R9B.bps). Apply either experimental BPS directly to a clean US 1.0 big-endian image. Use 8 MB RDRAM and set your display to the selected aspect ratio. Gameplay indicators and timer digits are hidden. Timers continue to run and Start opens the pause menu.

Both patches reproduced their expected output hashes. Emulator tests do not establish sustained 20 FPS on MiSTer or Analogue 3D. [SHA-256 checksums](docs/downloads/Orange_Kid_480i_HUD_Free_SHA256.txt)

### Fat Orange Kid R10 · Sharper dialogue

[Download R10 for 16:9](docs/downloads/Fat_Orange_Kid_480i_16x9_HUD_Free_R10.bps) · [Compare R9 and R10](https://orangekid.monster/#r10) · [SHA-256](docs/downloads/Orange_Kid_480i_HUD_Free_SHA256.txt)

R10 keeps R9’s 640×480i HUD-Free widescreen view and Hyrule Field optimizations. It uses point sampling for sharper dialogue while preserving the font, spacing and text speed. Some strokes may vary in width. Apply the patch once to a clean big-endian US 1.0 ROM. Cold boot with 8 MB RDRAM and a 16:9 display.

![The same dialogue in R9 above and R10 below, captured in ParaLLEl-N64 with Angrylion](docs/assets/fat-orange-kid-r10-dialogue.png)

In 21 matched emulator captures, all changed pixels were confined to the dialogue lettering. All 1,120 gameplay and video timing samples matched R9. Hardware testing on MiSTer and Analogue 3D is pending.

### Fat Orange Kid R9 · Experimental test build

[Download R9 for 16:9](docs/downloads/Fat_Orange_Kid_480i_16x9_HUD_Free_R9.bps) · [Testing guide](https://orangekid.monster/#r9) · [SHA-256](docs/downloads/Orange_Kid_480i_HUD_Free_SHA256.txt)

R9 is a separate 640×480i HUD-Free test alongside R9B. Apply the R9 patch once to a clean, big-endian US 1.0 ROM. Use 8 MB RDRAM and a 16:9 display. Never stack patches.

![hey TWEEK, listen — Fat Orange Kid R9 changes from R8. Sky commands are cached once, per-frame sky allocation is gone and pause timing was restored in the controlled replay.](docs/assets/fat-orange-kid-r9.png)

In Hyrule Field, R9 caches the sky drawing commands when the sky is built. On eligible draws the measured block fell from 2,065–2,069 instructions in R8 to 113 in R9, and the extra 5,520 bytes of temporary space per draw fell to zero. Both builds matched all 961 daytime video samples. In the controlled pause replay R9 matched all 781 reference samples, up from 678 in R8.

Separate ares tests showed three fields per presentation during movement. Pause timing varied slightly in the diagnostic Field test. Sustained 20 FPS on MiSTer and Analogue 3D remains unverified.

## Orange Kid v1.2 · 4:3

Released December 10, 2026. Orange Kid now selects the same N64 Video Interface (VI) gamma setting as stock Ocarina of Time and standalone OoT Redux.

| Edition | Video and presentation | Standalone BPS |
| --- | --- | --- |
| PVM | 640×240 progressive, fullscreen cutscenes and Z-targeting, hidden gameplay HUD and timer digits | [Download PVM v1.2](docs/downloads/Zelda_64_Orange_Kid_v1.2_PVM_240p.bps) |
| LCD Fullscreen | 640×480 interlaced, fullscreen cutscenes and Z-targeting, standard gameplay HUD | [Download LCD v1.2](docs/downloads/Zelda_64_Orange_Kid_v1.2_Fullscreen_480i.bps) |

The PVM build includes the pixel-aligned English file-name keyboard from v1.1. Both editions require 8 MB RDRAM. To upgrade, apply the v1.2 BPS directly to a clean US 1.0 ROM and cold-boot the result.

Both v1.2 outputs passed BPS and CIC-6105 checksum verification and emulator gameplay, pause and resume checks in Kokiri Forest. Physical Analogue 3D and MiSTer validation is pending.

[Release notes and SHA-256 checksums](docs/downloads/Orange_Kid_v1.2_Release_Notes.txt)

**PVM v1.1, LCD v1 (Normal and Fullscreen) and the earlier test patches are deprecated** as of December 10, 2026. [Historical downloads](docs/downloads/README.md#deprecated-builds)

## Apply the patch

1. Supply a clean, big-endian **Ocarina of Time US 1.0** ROM.
2. Apply your chosen BPS patch with a BPS-compatible patcher.
3. Load the resulting ROM on the **MiSTer N64 94MHz+ core** with **8 MB RDRAM**.
4. Keep a save backup. Start fresh rather than loading an emulator savestate containing older code and assets.

Required base-ROM MD5:

```text
5bd1fe107bf8106b2ab6650abecd54d6
```

Set your display to **16:9** for Fat Orange Kid R9B, R10 and R9. Use **4:3** for Orange Kid 480i HUD-Free, Orange Kid LCD and Orange Kid PVM. The downloads contain patches. Supply your own game image.

## What changes compared with stock Ocarina of Time US 1.0

### Picture & framing

- PVM renders at 640×240 progressive. LCD, Orange Kid 480i HUD-Free and Fat Orange Kid render at 640×480 interlaced. All widescreen builds expand the view in 3D scenes. Fixed backgrounds keep their original framing.
- Fullscreen PVM and LCD editions remove visible letterbox bars from cutscenes and Z-targeting, without changing the cameras, projection, timing or targeting behavior.
- LCD v1.2 shows the gameplay HUD. PVM, Orange Kid 480i HUD-Free and Fat Orange Kid hide the gameplay overlay and timer digits. Targeting, dialogue, quest and timer logic, and pause screens remain available. Timed events still run even when their countdown is hidden.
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

The [archived video](https://orangekid.monster/#tour) shows PVM v1.1 with VI gamma disabled in the emulator.

## Validation

The [v1.2 release notes](docs/downloads/Orange_Kid_v1.2_Release_Notes.txt) record the ROM checksums, observed VI registers, file-select measurements and gameplay checks for the two v1.2 patches. The [480i HUD-Free checksums](docs/downloads/Orange_Kid_480i_HUD_Free_SHA256.txt) cover Orange Kid 4:3 and all Fat Orange Kid widescreen builds. The [v1 test pipeline](docs/downloads/Test_Pipeline_v1.txt) documents the original LCD builds and their DMA, rendering and regression tests. Its script paths refer to the original development kit.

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
