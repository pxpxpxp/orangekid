# Orange Kid downloads

[Choose a patch](https://orangekid.monster/#download) for your display and HUD preference. All five builds need 8 MB RDRAM. Apply one patch to a clean, big-endian Ocarina of Time US 1.0 ROM with MD5 `5bd1fe107bf8106b2ab6650abecd54d6`. Use 16:9 for Widescreen R9B or R9 and 4:3 for the other three builds.

## Orange Kid v1.2 · 4:3

| v1.2 edition | BPS |
| --- | --- |
| PVM · 640×240 progressive, fullscreen, hidden HUD | [Download PVM](Zelda_64_Orange_Kid_v1.2_PVM_240p.bps) |
| LCD · 640×480 interlaced, fullscreen, standard HUD | [Download LCD](Zelda_64_Orange_Kid_v1.2_Fullscreen_480i.bps) |

[Release notes and checksums](Orange_Kid_v1.2_Release_Notes.txt)

## Experimental 640×480i HUD-Free patches

Choose [Orange Kid · 4:3](Orange_Kid_480i_4x3_HUD_Free.bps) or [Fat Orange Kid · 16:9 R9B](Fat_Orange_Kid_480i_16x9_HUD_Free_R9B.bps). Apply either experimental BPS directly to a clean US 1.0 big-endian image. Use 8 MB RDRAM and set your display to the selected aspect ratio. Gameplay indicators and timer digits are hidden. Timers continue to run and Start opens the pause menu.

Both patches reproduced their expected output hashes. Emulator tests do not establish sustained 20 FPS on MiSTer or Analogue 3D. [SHA-256 checksums](Orange_Kid_480i_HUD_Free_SHA256.txt)

### Fat Orange Kid R9 · Experimental test build

[Download R9 for 16:9](Fat_Orange_Kid_480i_16x9_HUD_Free_R9.bps) · [Testing guide](https://orangekid.monster/#r9) · [SHA-256](Orange_Kid_480i_HUD_Free_SHA256.txt)

R9 is a separate 640×480i HUD-Free test alongside R9B. Apply the R9 patch once to a clean, big-endian US 1.0 ROM. Use 8 MB RDRAM and a 16:9 display. Never stack patches.

![hey TWEEK, listen — Fat Orange Kid R9 changes from R8. Sky commands are cached once, per-frame sky allocation is gone and pause timing was restored in the controlled replay.](../assets/fat-orange-kid-r9.png)

In Hyrule Field, R9 caches the sky drawing commands when the sky is built. On eligible draws the measured block fell from 2,065–2,069 instructions in R8 to 113 in R9, and the extra 5,520 bytes of temporary space per draw fell to zero. Both builds matched all 961 daytime video samples. In the controlled pause replay R9 matched all 781 reference samples, up from 678 in R8.

Separate ares tests showed three fields per presentation during movement. Pause timing varied slightly in the diagnostic Field test. Sustained 20 FPS on MiSTer and Analogue 3D remains unverified.

## Deprecated builds

These historical downloads predate the v1.2 gamma correction. PVM v1.1 and LCD v1 were superseded on December 10, 2026. The original files remain available at their original URLs.

| Previous edition | Historical patch |
| --- | --- |
| PVM v1.1 · 240p fullscreen, hidden HUD | [v1.1 BPS](Zelda_64_Orange_Kid_PVM_v1.1.bps) |
| LCD v1 · 480i, original cinematic framing | [v1 Normal BPS](Zelda_64_Orange_Kid_v1.bps) |
| LCD v1 · 480i fullscreen | [v1 Fullscreen BPS](Zelda_64_Orange_Kid_v1_Fullscreen.bps) |
| PVM · fullscreen HUD-Free Test 3 | [Test 3 BPS](Zelda_64_Orange_Kid_PVM_240p_Fullscreen_HUD_Free_Test3.bps) |
| LCD · original framing, hidden HUD | [v0.6 test BPS](OrangeKid_HUD_Free_Test_v0_6_US10.bps) |
| LCD · fullscreen, hidden HUD | [v0.7 test BPS](OrangeKid_HUD_Free_Fullscreen_Test_v0_7_US10.bps) |
