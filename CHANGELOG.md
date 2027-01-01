## v1.36 - Provider updates and 17 new resources (2027-01-02)

## Verified provider updates

### Auto-Editor

31.13.0 → 31.14.0

- Sets the output frame rate independently of the timeline and adds variable frame rate rendering.
- Fixes packet writing for affected OBS recordings in issue #1299.
- Combines adjacent effects and removes redundant flips.

[Provider release notes](https://github.com/WyattBlue/auto-editor/releases/tag/31.14.0) · [OBS packet issue #1299](https://github.com/WyattBlue/auto-editor/issues/1299)

### BadWords

4.2.3 → 4.2.5

- Adds experimental offline language switching on CUDA and Apple Silicon.
- Speeds up cut recalculation on long recordings and fixes audio device changes and shutdown crashes.
- Version 4.2.4 improves retake detection, script comparison and memory use on long recordings.

[Provider release notes](https://github.com/veritus-git/BadWords/releases/tag/4.2.5) · [4.2.4](https://github.com/veritus-git/BadWords/releases/tag/4.2.4)

### ColorEqualizer

eq-v0.7.5 → eq-v0.7.8 (preview, stable remains eq-v0.7.5)

- The v0.7.8 prerelease improves gamut protection, LMS matrix calculations and HDR luminance scaling.
- The stable release remains eq-v0.7.5.

[Provider release notes](https://github.com/ciqueira/ColorEqualizer/releases/tag/eq-v0.7.8) · [eq-v0.7.7](https://github.com/ciqueira/ColorEqualizer/releases/tag/eq-v0.7.7)

### DaVinci Resolve MCP

v11.12.1 → v11.19.3

- Preserves the audio out mark when opening a clip in the viewer with no new out point in v11.19.3.
- Adds full image sequence verification in v11.19.0 and fixes marker replacement and CDL imports in v11.18.15 and v11.18.14.
- Fixes annotation copying and improves transcript search in v11.18.11 and v11.18.7.
- Adds Fairlight limiter controls in v11.16.0 and multicam inspection in v11.15.0.

[Provider release notes](https://github.com/samuelgursky/davinci-resolve-mcp/releases/tag/v11.19.3) · [Audio marks issue #509](https://github.com/samuelgursky/davinci-resolve-mcp/issues/509) · [Offline test issue #486](https://github.com/samuelgursky/davinci-resolve-mcp/issues/486) · [Database issue #482](https://github.com/samuelgursky/davinci-resolve-mcp/issues/482) · [Multicam issue #447](https://github.com/samuelgursky/davinci-resolve-mcp/issues/447) · [v11.19.2](https://github.com/samuelgursky/davinci-resolve-mcp/releases/tag/v11.19.2) · [v11.19.1](https://github.com/samuelgursky/davinci-resolve-mcp/releases/tag/v11.19.1) · [v11.19.0](https://github.com/samuelgursky/davinci-resolve-mcp/releases/tag/v11.19.0) · [v11.18.15](https://github.com/samuelgursky/davinci-resolve-mcp/releases/tag/v11.18.15) · [v11.18.14](https://github.com/samuelgursky/davinci-resolve-mcp/releases/tag/v11.18.14) · [v11.18.13](https://github.com/samuelgursky/davinci-resolve-mcp/releases/tag/v11.18.13) · [v11.18.12](https://github.com/samuelgursky/davinci-resolve-mcp/releases/tag/v11.18.12) · [v11.18.11](https://github.com/samuelgursky/davinci-resolve-mcp/releases/tag/v11.18.11) · [v11.18.10](https://github.com/samuelgursky/davinci-resolve-mcp/releases/tag/v11.18.10) · [v11.18.9](https://github.com/samuelgursky/davinci-resolve-mcp/releases/tag/v11.18.9) · [v11.18.8](https://github.com/samuelgursky/davinci-resolve-mcp/releases/tag/v11.18.8) · [v11.18.7](https://github.com/samuelgursky/davinci-resolve-mcp/releases/tag/v11.18.7) · [v11.18.6](https://github.com/samuelgursky/davinci-resolve-mcp/releases/tag/v11.18.6) · [v11.18.5](https://github.com/samuelgursky/davinci-resolve-mcp/releases/tag/v11.18.5) · [v11.18.4](https://github.com/samuelgursky/davinci-resolve-mcp/releases/tag/v11.18.4) · [v11.18.3](https://github.com/samuelgursky/davinci-resolve-mcp/releases/tag/v11.18.3) · [v11.18.2](https://github.com/samuelgursky/davinci-resolve-mcp/releases/tag/v11.18.2) · [v11.18.1](https://github.com/samuelgursky/davinci-resolve-mcp/releases/tag/v11.18.1) · [v11.18.0](https://github.com/samuelgursky/davinci-resolve-mcp/releases/tag/v11.18.0) · [v11.17.0](https://github.com/samuelgursky/davinci-resolve-mcp/releases/tag/v11.17.0) · [v11.16.2](https://github.com/samuelgursky/davinci-resolve-mcp/releases/tag/v11.16.2) · [v11.16.1](https://github.com/samuelgursky/davinci-resolve-mcp/releases/tag/v11.16.1) · [v11.16.0](https://github.com/samuelgursky/davinci-resolve-mcp/releases/tag/v11.16.0) · [v11.15.5](https://github.com/samuelgursky/davinci-resolve-mcp/releases/tag/v11.15.5) · [v11.15.4](https://github.com/samuelgursky/davinci-resolve-mcp/releases/tag/v11.15.4) · [v11.15.3](https://github.com/samuelgursky/davinci-resolve-mcp/releases/tag/v11.15.3) · [v11.15.2](https://github.com/samuelgursky/davinci-resolve-mcp/releases/tag/v11.15.2) · [v11.15.1](https://github.com/samuelgursky/davinci-resolve-mcp/releases/tag/v11.15.1) · [v11.15.0](https://github.com/samuelgursky/davinci-resolve-mcp/releases/tag/v11.15.0) · [v11.14.0](https://github.com/samuelgursky/davinci-resolve-mcp/releases/tag/v11.14.0) · [v11.13.0](https://github.com/samuelgursky/davinci-resolve-mcp/releases/tag/v11.13.0) · [v11.12.2](https://github.com/samuelgursky/davinci-resolve-mcp/releases/tag/v11.12.2)

### davincibox

v3.6.0 → v4.0.0

- Moves the CLI to Codeberg and keeps setup.sh for backwards compatibility.
- Adds CLI logging and fixes installer paths containing spaces and special characters in issues #144 and #253.

[Provider release notes](https://github.com/zelikos/davincibox/releases/tag/v4.0.0) · [Installer path issue #144](https://github.com/zelikos/davincibox/issues/144) · [Special characters issue #253](https://github.com/zelikos/davincibox/issues/253) · [DaVinciBox CLI](https://codeberg.org/zelikos/davincibox-cli)

### fotufilm-engine

v1.20 → v2.0-beta.7 (preview, stable remains v1.20)

- Beta 7 adds a photo library with filtering, flags and copying edits between photos.
- Beta 6 changes Kodak 2383 and 2393 print rendering. Beta 5 adds film borders and lens profiles on Windows and Linux.
- The beta includes a Mac Resolve plugin. Stable version 1.20 remains available.

[Provider release notes](https://github.com/DhaliwalX/fotufilm-engine/releases/tag/v2.0-beta.7) · [v2.0-beta.6](https://github.com/DhaliwalX/fotufilm-engine/releases/tag/v2.0-beta.6) · [v2.0-beta.5](https://github.com/DhaliwalX/fotufilm-engine/releases/tag/v2.0-beta.5) · [v2.0-beta.4](https://github.com/DhaliwalX/fotufilm-engine/releases/tag/v2.0-beta.4)

### shumai

v0.7.6 → v0.7.8

- Adds opt-in Kanban commands and team controls for agent and MCP operations.
- Adds workspace branding. Version 0.7.7 supports direct review of compatible MP4 uploads and compares source and proxy video properties.

[Provider release notes](https://github.com/shumaiOne/shumai/releases/tag/v0.7.8) · [v0.7.7](https://github.com/shumaiOne/shumai/releases/tag/v0.7.7)

### smoothyapp

v4.5.0 → v4.5.1

- Restores reading the current Resolve timeline. The provider recommends working on a copy.
- Provides macOS, Windows and Ubuntu builds. Ubuntu 22.04 has a known Sound Lab noise reduction issue.

[Provider release notes](https://github.com/alibahrawy/smoothyapp/releases/tag/v4.5.1) · [SmoothyApp changelog](https://smoothyedit.com/changelog)

### autoresolvedeb

Source update · 2026-12-31

- Adds unzip to the dependency check and clears a stale DaVinciBox checkout before retrying an installation.

[Compare source revisions](https://github.com/psygreg/autoresolvedeb/compare/0d1392a253e85a75f6a03d2654547ec0e24bd6a6...079952baff39d1592bf5aa7f3ffd53c0e4cef1f4) · [Source commit](https://github.com/psygreg/autoresolvedeb/commit/079952baff39d1592bf5aa7f3ffd53c0e4cef1f4)

### Resolve Telemetry Overlay

1.1.30 (build 202612141) → 1.1.34 (build 202612311)

- Adds manual magnetic variation for course gauges, saved with the project.
- Version 1.1.33 adds nautical units, Course Over Ground and Course Compass.
- Version 1.1.32 fixes paused readings and fills short heart rate and power gaps during activity.

[Provider release notes](https://ligh-t-ouch.com/resolve-telemetry-overlay/history?lang=en)

## Added resources

- [Faded-Balancer-OFX](https://github.com/fabiocolor/Faded-Balancer-OFX) (fabiocolor) — Balances faded film scans using an OpenFX plugin for Resolve Free and Studio. Free. [Source](https://github.com/fabiocolor/Faded-Balancer-OFX/releases/tag/v1.9.1)
- [Open-Texture-OFX](https://github.com/Lo1s-pgn/Open-Texture-OFX) (Lo1s-pgn) — Combines halation, MTF blur and highlight diffusion in one node with factory presets. Free. [Source](https://github.com/Lo1s-pgn/Open-Texture-OFX/releases/tag/v0.1.23)
- [Color-Palette-OFX](https://github.com/Lo1s-pgn/Color-Palette-OFX) (Lo1s-pgn) — Extracts 3 to 24 dominant colors in OKLab and overlays swatches sorted by weight, hue, lightness, saturation or temperature. Free. [Source](https://github.com/Lo1s-pgn/Color-Palette-OFX/releases/tag/v0.1.14)
- [bloodshot-fusion](https://github.com/joshp123/bloodshot-fusion) (joshp123) — Compiles Bloodshot graphics into editable Resolve titles and effects with six OpenFX generators. Public source. [Source](https://github.com/joshp123/bloodshot-fusion/commit/5b88d4e828b7f545ba5149e61f806efe38ddbea2)
- [resolve-box](https://github.com/psygreg/resolve-box) (psygreg) — Runs Resolve in AlmaLinux 10 containers. The launcher selects a CUDA or OpenCL image for the GPU. Public source. Resolve licensing applies. [Source](https://github.com/psygreg/resolve-box/commit/36f7b57a588265111c6bcc90fc443cf6b8847e9635b74da57c42ab7785498494)
- [donclips-resolve-tools](https://github.com/donclips/donclips-resolve-tools) (donclips) — Includes single-node grades, film looks, anamorphic flares and a Reels safe-zone overlay. Free. [Source](https://github.com/donclips/donclips-resolve-tools/commit/8dc37b879eb25c8372a8868a02841952bb67068b)
- [ordrett](https://github.com/stephanteig/ordrett) (stephanteig) — Transcribes files and timelines locally with NB-Whisper or Whisper Large v3 Turbo. Places timed subtitles back into Resolve. Free. [Source](https://github.com/stephanteig/ordrett/commit/2e2910c4e685f6fd0af8d015ccd7e436657a9833)
- [caption-studio-free-subtitle-to-text-plus-plugin](https://github.com/nogimarcell/caption-studio-free-subtitle-to-text-plus-plugin) (nogimarcell) — Edits, splits and merges native subtitles into animated Text+ clips on a new track. The interface is Hungarian. Free. [Version 2026.12.27.1](https://github.com/nogimarcell/caption-studio-free-subtitle-to-text-plus-plugin#readme)
- [blender-agx-for-davinci-resolve-and-after-effects](https://github.com/burakyak/blender-agx-for-davinci-resolve-and-after-effects) (burakyak) — Transforms Blender AgX Log EXRs into Blender looks with DCTLs and ACES transforms. Includes sRGB and Rec.709 outputs. Free. [Source](https://github.com/burakyak/blender-agx-for-davinci-resolve-and-after-effects/releases/tag/v1.1.1)
- [davinci-resolve-streamdock-plugin](https://github.com/MeltdownCore/davinci-resolve-streamdock-plugin) (MeltdownCore) — Maps 475 Resolve shortcuts to the Soomfon Stream Controller and lets users record custom keys. Free. [Source](https://github.com/MeltdownCore/davinci-resolve-streamdock-plugin/releases/tag/v1.0.1)
- [srt-to-text](https://github.com/Marlve/srt-to-text) (Marlve) — Converts subtitles to editable Text+ clips using a Lua script and Resolve’s built-in file picker. Free. [Source](https://github.com/Marlve/srt-to-text/commit/d1a9f468cc3af915680066a6cebdf3775e9d5a51)
- [OpticalDiffusion](https://github.com/doriup/OpticalDiffusion) (doriup) — Simulates optical diffusion filters using measured filter data for Resolve and Livegrade Frontier. Free. [Source](https://github.com/doriup/OpticalDiffusion/releases/tag/v0.6.1)
- [newb-editor-tools](https://github.com/call-me-newbie/newb-editor-tools) (call-me-newbie) — Includes Simple Deflicker, Simple Outline & Fill and Simple Showcase for animated outlines and framed video. Free. [Source](https://github.com/call-me-newbie/newb-editor-tools/commit/7fb56f0159d3d14fc1d5b4598b194a110120fb92)
- [polyQuickshade](https://github.com/PolyNub/polyQuickshade) (PolyNub) — Adds directional highlights, shadows and rim lighting to transparent artwork. Includes eight presets and a Text+ example. Free. [Source](https://github.com/PolyNub/polyQuickshade/releases/tag/v1.0.0)
- [kanti-voice-resolve](https://github.com/kantiai/kanti-voice-resolve) (kantiai) — Generates English voiceovers from blue timeline markers or subtitles and places them on a separate audio track. Free. [Source](https://github.com/kantiai/kanti-voice-resolve/releases/tag/v1.0.0)
- [resolve-ding-error-flash](https://github.com/HiMyNameIsZuzi/resolve-ding-error-flash) (HiMyNameIsZuzi) — Adds a timed flash effect for ding and error cues in gaming clips and short videos. Free. [Source](https://github.com/HiMyNameIsZuzi/resolve-ding-error-flash/commit/a17bf02a60aa87cab1387cf5e8f5fc9cf023ea36)
- [davinci-resolve-skill](https://github.com/t2y/davinci-resolve-skill) (t2y) — Agent skill for headless editing with Resolve and ffmpeg. Supports condensing footage, stabilization, GPX overlays and captions. Free. [Version 0.4.0](https://github.com/t2y/davinci-resolve-skill/blob/main/CHANGELOG.md)

## v1.35 - Resolve 21.2.2 and verified provider updates (2026-12-25)

## Verified provider updates

### DaVinci Resolve and Resolve Studio

21.2.1 → 21.2.2

- Adds Blackmagic RAW 6.1 SDK support.
- Adds camera control for selected Nikon models in Studio.
- Decodes packed DCDM files in both editions.
- Adds packed DCDM encoding in Studio.
- Corrects the ARRI RAW input transform in ACES AMF exports.
- Fixes numbering for spanned BRAW clips during media management.
- Removes the extra spatial audio track from iPhone clips in Studio.
- Corrects the LFE channel in 5.1 output from nested timelines.
- Fixes revealing XDCAM render jobs in Media Storage.
- Improves playback of complex compositions with all video frames enabled.
- Fixes an empty Inspector for some Fusion transitions.
- Improves the Studio scripting API.
- Includes performance and stability fixes.

[Official Resolve release notes](https://www.blackmagicdesign.com/support/readme/11690d9607014e7584a3818a6d69d955) · [Official Resolve Studio release notes](https://www.blackmagicdesign.com/support/readme/80ec658fb65a44f0b89513d6be9fd964)

### Fusion Studio

21.2.1 → 21.2.2

- Adds Blackmagic RAW 6.1 SDK support.
- Fixes connections between OpenPBR materials.
- Corrects saved viewer buffer LUT settings.
- Improves recovery after EXR read errors.
- Corrects points returned by the Fuse shape GetPoints method.
- Fixes font metrics in scripting calls.
- Includes performance and stability fixes.

[Official Fusion Studio release notes](https://www.blackmagicdesign.com/support/readme/d3870f68408347a092360d8458ef589e)

### arkiv

v1.9.0 → v1.10.0

- Publishes macOS Apple Silicon and Windows x64 builds. Both installers are unsigned.

[Provider release notes](https://github.com/vulture-s/arkiv/releases/tag/v1.10.0)

### Auto-Editor

31.12.0 → 31.13.0

- Treats a zero-speed clip as a frame hold.
- Accepts a directory for output and writes the exported file inside it, fixing issue #1298.
- Speeds up motion and AAC audio analysis.

[Provider release notes](https://github.com/WyattBlue/auto-editor/releases/tag/31.13.0) · [Output directory issue #1298](https://github.com/WyattBlue/auto-editor/issues/1298)

### ayon-resolve

0.7.0 → 0.8.0

- Uses AYON identifiers for new containers while preserving older workfiles.
- Fixes publishing from dotted clip names and shot folder names, including issue #43.
- Restores scripting setup when Resolve is installed outside the default location.

[Provider release notes](https://github.com/ynput/ayon-resolve/releases/tag/0.8.0) · [Shot publishing issue #43](https://github.com/ynput/ayon-resolve/issues/43)

### cogwheel

v0.6.4 → v0.6.5

- Limits the preset installer to Resolume so it stays inactive in other hosts.

[Provider release notes](https://github.com/stoatworks-labs/cogwheel/releases/tag/v0.6.5)

### compander

v0.1.5 → v0.1.6

- Limits the preset installer to Resolume so it stays inactive in other hosts.

[Provider release notes](https://github.com/stoatworks-labs/compander/releases/tag/v0.1.6)

### DaVinci Resolve MCP

v5.14.38 → v11.12.1

- Adds render progress and Magic Mask checks in v5.14.48.
- Fixes audio trims in v5.14.56 and progress reporting for background analysis in v5.15.0.
- Fixes interchange imports in v7.1.1 and Fusion keyframe and input queries in v7.1.2.
- Adds Windows dialog detection in v11.12.0 and updates dependencies in v11.12.1.

[Provider release notes](https://github.com/samuelgursky/davinci-resolve-mcp/releases/tag/v11.12.1) · [Render checks in v5.14.48](https://github.com/samuelgursky/davinci-resolve-mcp/releases/tag/v5.14.48) · [Audio trims in v5.14.56](https://github.com/samuelgursky/davinci-resolve-mcp/releases/tag/v5.14.56) · [Progress reporting in v5.15.0](https://github.com/samuelgursky/davinci-resolve-mcp/releases/tag/v5.15.0) · [Interchange fix in v7.1.1](https://github.com/samuelgursky/davinci-resolve-mcp/releases/tag/v7.1.1) · [Fusion fixes in v7.1.2](https://github.com/samuelgursky/davinci-resolve-mcp/releases/tag/v7.1.2) · [Windows dialog detection in v11.12.0](https://github.com/samuelgursky/davinci-resolve-mcp/releases/tag/v11.12.0) · [Audio trim issue #441](https://github.com/samuelgursky/davinci-resolve-mcp/issues/441) · [Progress issue #446](https://github.com/samuelgursky/davinci-resolve-mcp/issues/446) · [Fusion keyframes issue #451](https://github.com/samuelgursky/davinci-resolve-mcp/issues/451) · [Fusion inputs issue #452](https://github.com/samuelgursky/davinci-resolve-mcp/issues/452)

### davincibox

v3.3.0 → v3.6.0

- Adds a command-line interface and checks for AMD GPUs on SteamOS.
- Version 3.5.0 fixes GPU detection and silent Fairlight recording on PipeWire hosts.
- Version 3.4.0 adds USB Speed Editor rules and removes Toolbx integration.

[Provider release notes](https://github.com/zelikos/davincibox/releases/tag/v3.6.0) · [Fairlight and GPU fixes in v3.5.0](https://github.com/zelikos/davincibox/releases/tag/v3.5.0) · [Fairlight issue #280](https://github.com/zelikos/davincibox/issues/280) · [GPU detection issue #262](https://github.com/zelikos/davincibox/issues/262) · [USB rules in v3.4.0](https://github.com/zelikos/davincibox/releases/tag/v3.4.0)

### FFmpeg Encoder Plugin

v1.5.1 → v1.5.2

- Adds a shared Custom Options field and separates Constant Quality from Constant QP.
- Adds 8-bit and 10-bit 4:2:2 and 4:4:4 NVENC encoding for H.264 and H.265.
- The static macOS build now requires Apple Silicon.

[Provider release notes](https://github.com/EdvinNilsson/ffmpeg_encoder_plugin/releases/tag/v1.5.2) · [NVENC options issue #27](https://github.com/EdvinNilsson/ffmpeg_encoder_plugin/issues/27)

### flenser

v0.1.7 → v0.1.8

- Limits the preset installer to Resolume so it stays inactive in other hosts.

[Provider release notes](https://github.com/stoatworks-labs/flenser/releases/tag/v0.1.8)

### fotufilm-engine

v1.19 → v1.20

- Adds a Mac beta for scanning negatives with a connected Nikon camera.
- Combines pixel-shift captures and brings exposure and color adjustments into one Print panel.

[Provider release notes](https://github.com/DhaliwalX/fotufilm-engine/releases/tag/v1.20)

### macroblock

v0.1.5 → v0.1.6

- Limits the preset installer to Resolume so it stays inactive in other hosts.

[Provider release notes](https://github.com/stoatworks-labs/macroblock/releases/tag/v0.1.6)

### pybmd

v2026.6.0 → v2026.7.0

- Marker queries now return typed MarkerInfo objects keyed by frame number.
- In and out queries return typed ranges. Existing code that reads dictionary keys needs updating.

[Provider release notes](https://github.com/WheheoHu/pybmd/releases/tag/v2026.7.0)

### RenderHub-DCTLs

December-2026-Bundle → December-2026-Bundle-2

- Packages ten DCTLs for RH DCTL Manager and includes the starter PowerGrade.
- The free bundle expires March 31, 2027. The provider offers perpetual Pro licenses.

[Provider release notes](https://github.com/Senthil360/RenderHub-DCTLs/releases/tag/December-2026-Bundle-2)

### shumai

v0.7.3 → v0.7.6

- Adds separate hardware acceleration settings for H.264 and HEVC.
- Adds project-specific task controls and an option to share only the latest file version.

[Provider release notes](https://github.com/shumaiOne/shumai/releases/tag/v0.7.6)

### smoothyapp

v3.7.0 → v4.5.0

- Adds mixed-language captions and saved styles. Restores audio conversion and extraction.
- Adds credit-based video generation for Pro and Max plans.
- Version 4.5.0 is available for Mac and Windows. The provider directs Linux users to 4.0.2.

[Provider release notes](https://github.com/alibahrawy/smoothyapp/releases/tag/v4.5.0)

### SubFix

v3.5.0 → v3.5.3

- Opens subtitle search and selection tools faster and checks cached results in the background.
- Supports undo for individual replacements and fixes repeated transcription errors.

[Provider release notes](https://github.com/HooperH/SubFix/releases/tag/v3.5.3)

### tilter

v0.1.7 → v0.1.8

- Limits the preset installer to Resolume so it stays inactive in other hosts.

[Provider release notes](https://github.com/stoatworks-labs/tilter/releases/tag/v0.1.8)

### tscaps

web-v0.7.0 → engine-v0.9.0

- Web 0.8.0 adds template import and export and applies framing to multiple shots.
- Fixes audio drift for trimmed MP4 files and exposes transcription progress.
- Engine 0.9.0 adds word placement controls and configurable punctuation removal.

[Provider release notes](https://github.com/francozanardi/tscaps/releases/tag/engine-v0.9.0) · [Web editor 0.8.0](https://github.com/francozanardi/tscaps/releases/tag/web-v0.8.0) · [MP4 sync issue #15](https://github.com/francozanardi/tscaps/issues/15) · [Shot framing issue #16](https://github.com/francozanardi/tscaps/issues/16) · [Transcription progress issue #17](https://github.com/francozanardi/tscaps/issues/17)

### resolve-scripts

Source update · 2026-12-16

- Updates Resolve scripting references for 21.2.2.

[Compare source revisions](https://github.com/thatcherfreeman/resolve-scripts/compare/e3b532291c410bfe495ced71a6b195b0fab58ccd...fba5c02e29bc1091209afbca7f763a9ce82c6a11) · [Source commit](https://github.com/thatcherfreeman/resolve-scripts/commit/fba5c02e29bc1091209afbca7f763a9ce82c6a11)

### Resolve_Tools_Public

Source update · 2026-12-22

- Adds RL_CONTRAST for scene-linear contrast, with shadow fill, highlight rolloff, color controls and a curve overlay.

[Compare source revisions](https://github.com/jdanna/Resolve_Tools_Public/compare/a5966b5691da9689168bd6357cd6aab80ac052a3...f5cc55b3add036aa86bf6f64b25dcdff75bf7474) · [Source commit](https://github.com/jdanna/Resolve_Tools_Public/commit/f5cc55b3add036aa86bf6f64b25dcdff75bf7474)

### Jumper

macOS 3749 (Apple silicon), 3750 (Intel), Windows 1638 → macOS 3797 (Apple silicon), Windows 1641

- Adds multicam support in Resolve.
- Moves faces between named people and adjusts grouping sensitivity.
- Adds filtering by Summary Analysis.

[macOS release notes](https://docs.getjumper.io/release-notes/macos) · [Windows release notes](https://docs.getjumper.io/release-notes/windows)

### CrossFlow

1.2.2 → 1.3.0

- Rebuilds Premiere Pro titles as editable Fusion Text+ titles with keyframes.
- Lists missing fonts and approximations. Media Encoder can render titles for an exact look.
- Supports custom render presets and placing transcodes above disabled originals.

[Provider release notes](https://nablast.com/release-notes/#v1-3-0)

### fcp2aaf

26.12.01 → 26.12.03

- Keeps silenced sections as separate clips with adjustable gain.
- Improves speed changes, dissolves, fades and audio preparation for multi-microphone projects.

[Provider release notes](https://fcp2aaf.com/changelog/)

### LogSortie

2.1 → 2.2.1

- Adds 13 DJI models for a total of 23 in version 2.2.
- Fixes sidecar handling during rename and undo, including duplicate filenames from different cards.

[Provider release notes](https://logsortie.com/changelog/)

### Resolve Telemetry Overlay

1.1.28 (build 202611281) → 1.1.30 (build 202612141)

- Reads temperature and humidity from FIT files with separate source selection for each value.
- Version 1.1.29 adds reconnection for expired COROS sessions.

[Provider release notes](https://ligh-t-ouch.com/resolve-telemetry-overlay/history?lang=en)

### MediaInfo

26.10 → 26.12

- Lists all supported output formats, including EBUCore+ and EBU QC Report.
- Changes some format labels and reports displayed dimensions for rotated video.

[Provider release notes](https://mediaarea.net/MediaInfo/ChangeLog)

## Added resources

- [Lined 2.0](https://lined2.com/) — Aligns dialogue in recorded takes with a screenplay on the Mac. Click a line to audition a take in Resolve and place it on the timeline. Supports Final Draft, Fountain and plain text. Free for two active scripts. Paid plans expand access.
- [Glasspectrum](https://github.com/wbarreto00/Glasspectrum) — Lens emulation OFX with 50 presets, adjustable optical traits, bokeh, distortion and chromatic aberration. The provider supplies builds for Resolve 18.6 or later. Free. MIT license.
- [Lens Debaser](https://github.com/blacktar/lens-debaser) — Metal OFX effect for lens character, including softness, diffusion, distortion and bokeh. Version 1.73 preserves loaded preset lists across node copies and saved projects. Free download. CC BY-NC-SA 4.0 terms.
- [Resolve Media Pool Navigator](https://github.com/mjiggidy/resolve-mediapool-navigator) — Workflow Integration that opens Media Pool folders by typing a path. Includes autocomplete and searchable bookmarks. The v0.10 prerelease requires Python 3.12 or newer. Free. GPL-3.0 prerelease.

## v1.34 - Resolve 21.2.1 and verified provider updates (2026-12-10)

## Verified provider updates

### DaVinci Resolve and Resolve Studio

21.2 → 21.2.1

- Adds Blackmagic Ambisonic Microphone support in Studio.
- Supports sixth- and seventh-order ambisonics in Studio.
- Raises the audio bus limit to 2,048 channels.
- Uses the omnidirectional channel when previewing ambisonic sources from the media pool in Studio.
- Reads higher-order ambisonics from CAF files in Studio.
- Reads Panasonic V-Gamut and V-Log from RW2 photos.
- Adds Smart Bin criteria and filters for Super Scale clips.
- Enables vertical Dolby Vision timelines for Studio IMF workflows.
- Expands the Studio AI Assistant MCP with skills and deeper integration.
- Improves playback of spanned clips.
- Refreshes the project media location when switching projects.
- Adds an application menu command to create an audio keyframe.
- Fixes automatic audio sync for paired left and right mono files.
- Fixes interactions between clip EQ and other clip effects.
- Fixes Studio Music Editor retiming on very short clips.
- Fixes ripple deletion of silence that overlaps a transition.
- Preserves iPhone spatial audio instead of importing it as four mono tracks in Studio.
- Corrects muting on Studio tracks containing iPhone spatial audio.
- Corrects audio problems in media-managed timelines.
- Refreshes the Edit sizing palette as playback moves between clips.
- Clears leftover Power Windows after pasting grades.
- Removes formatting when exporting SRT with formatting disabled.
- Corrects the global defocus control in Resolve FX Lens Flare.
- Corrects Glow output with non-square pixels.
- Improves the adjustment range for Resolve FX Detail Recovery.
- Fixes Film Look Creator flicker on the Fusion page in Studio.
- Addresses HDR Vivid problems in Studio IMF supplemental packages.
- Fixes multilayer Fusion EXR export with timecode enabled.
- Restores the Fusion overlay context menu in the Edit viewer.
- Corrects the right-eye output of Fusion transitions in stereo 3D.
- Fixes Studio Magic Mask render-in-place on keyframed nodes.
- Corrects KeyKode and record filename data burn-ins.
- Stops RED clips re-uploading to Blackmagic Cloud after a relaunch.
- Keeps Cloud project settings when applying a settings preset.
- Corrects HDR10 brightness metadata in HEVC outputs.
- Fixes pinch-to-zoom in the Photo viewer.
- Addresses several Windows ASIO audio issues.
- Fixes Windows voiceover recording with some USB headsets.
- Restores the media pool in affected vertical timeline layouts.
- Fixes a hang when selecting timelines with many compound clips.
- Fixes a hang when trimming the start of clips with Voice Isolation.
- Fixes OpenCL discovery with custom Windows installation paths.
- Includes scripting API improvements in Studio.
- Corrects the frame rate of captures above HD.
- Includes general performance and stability fixes.

[Official Resolve release notes](https://www.blackmagicdesign.com/support/readme/41b257c64a734eef8e37cddfcde55377) · [Official Resolve Studio release notes](https://www.blackmagicdesign.com/support/readme/26c0f3fee6c042a09b025c5d14accb01)

### Fusion Studio

21.2 → 21.2.1

- Fixes Text+ underlines and multithreaded rendering.
- Restores MultiText color controls in macros.
- Fixes black areas with some OpenPBR metal materials.
- Fixes multilayer EXR export with embedded timecode.
- Restores flicker when using Film Look Creator flicker presets.
- Corrects selection of unconnected modifier outputs in the Macro Editor.
- Stops spline visibility checkboxes from changing the current item.
- Adds tool scripting reference documentation in Developer.
- Improves file dialog bookmarks and category handling.
- Adds font metrics to the FontManager scripting API.
- Includes further scripting improvements.
- Includes general performance and stability fixes.

[Official Fusion Studio release notes](https://www.blackmagicdesign.com/support/readme/4963c2f84cfb458c92f9f9ad8e188cba)

### Auto-Editor

31.11.0 → 31.12.0

- Adds separate intro and outro margins for silence-based cuts.
- Improves scrubbing for H.264 MP4 and MOV output and speeds up animated adjustments.

[Provider release notes](https://github.com/WyattBlue/auto-editor/releases/tag/31.12.0)

### BadWords

4.1.2 → 4.2.3

- Version 4.2.1 fixes Resolve connection failures reported in issue #21.
- Version 4.2.2 fixes final assembly when BadWords uses its fallback Python bridge.
- Version 4.2.3 starts proxy generation for a single local video and shows a clear error if Resolve cancels or fails an audio render.

[Provider release notes](https://github.com/veritus-git/BadWords/releases/tag/4.2.3) · [Connection fix in 4.2.1](https://github.com/veritus-git/BadWords/releases/tag/4.2.1) · [Fallback bridge fix in 4.2.2](https://github.com/veritus-git/BadWords/releases/tag/4.2.2) · [Upstream issue #21](https://github.com/veritus-git/BadWords/issues/21)

### braw-pack

v0.5.0 → v1.0.0

- First stable release. Downloads cover Windows, Linux, Apple Silicon and Intel Macs.
- macOS packages and command-line binaries are signed and notarized. The earlier manual quarantine-removal step is no longer needed.
- The provider verified a full-length 17K archive on an 8 GB NVIDIA card. A full 17K rebuild remains untested.

[Provider release notes](https://github.com/laurentchicoine/braw-pack/releases/tag/v1.0.0)

### compander

v0.1.4 → v0.1.5

- Fixes audio follower decay in Resolume and exposes four more looks in its native preset menu.

[Provider release notes](https://github.com/stoatworks-labs/compander/releases/tag/v0.1.5)

### DaVinci Resolve MCP

v5.7.4 → v5.14.38

- Version 5.7.7 keeps a confirmed edit tied to the intended timeline, addressing issue #408.
- Version 5.7.14 reports out-of-range marker frames, addressing issue #415.
- Version 5.14.38 fixes installer test failures when a Node version-manager shim appears first on PATH.

[Provider release notes](https://github.com/samuelgursky/davinci-resolve-mcp/releases/tag/v5.14.38) · [Timeline confirmation fix in v5.7.7](https://github.com/samuelgursky/davinci-resolve-mcp/releases/tag/v5.7.7) · [Marker validation fix in v5.7.14](https://github.com/samuelgursky/davinci-resolve-mcp/releases/tag/v5.7.14) · [Upstream issue #408](https://github.com/samuelgursky/davinci-resolve-mcp/issues/408) · [Upstream issue #415](https://github.com/samuelgursky/davinci-resolve-mcp/issues/415)

### Text+ Style Gallery

v1.1.0 → v1.3.3

- Keeps the destination clip’s Anchor and Justify settings when applying a style. Enable the new alignment option to apply the saved settings.
- Existing style libraries remain readable.

[Provider release notes](https://github.com/tetsutaroh0/DaVinci-Resolve-TextPlus-Style-Gallery/releases/tag/v1.3.3)

### editorscripts

v1.1.1 → v1.2.0

- Adds Time Tracker for local project timesheets and CSV exports on macOS and Windows.
- Fixes scripts becoming unresponsive when users switch projects.
- On Resolve 21.2 or later, Node Toggle stays in sync when a node is changed manually.

[Provider release notes](https://github.com/oliwiergesla/editorscripts/releases/tag/v1.2.0)

### flenser

v0.1.6 → v0.1.7

- Makes Simmer fade at the configured speed and adds oil-wheel looks to Resolume’s preset menu.

[Provider release notes](https://github.com/stoatworks-labs/flenser/releases/tag/v0.1.7)

### fotufilm-engine

v1.17 → v1.19

- Lets one frame or a whole scanned roll share film and scan settings.
- Adds generic C-41 and black-and-white stocks and finer controls for color balance, exposure and noise.
- Adds an optional Vogel GPU renderer to the macOS Apple Silicon app and Resolve plugin.

[Provider release notes](https://github.com/DhaliwalX/fotufilm-engine/releases/tag/v1.19)

### O-Side Resolve MCP

v0.8.3 → v0.10.0

- Imports selected shot portions and provisional footage with the newer interchange formats.
- Reuses a single imported file across distinct timeline shots while respecting each shot’s trim and audio.
- The provider reports incomplete validation for some 200 fps source trims and audio.

[Provider release notes](https://github.com/OSideMedia/oside-resolve-mcp/releases/tag/v0.10.0)

### pybmd

v2026.5.0 → v2026.6.0

- Adds Resolve 21.2.1 methods for remote rendering, timeline lookup and folder renaming.
- Render job listings now return typed objects. Code that indexes the old dictionaries needs updating.

[Provider release notes](https://github.com/WheheoHu/pybmd/releases/tag/v2026.6.0)

### RenderHub-DCTLs

September-2026-Bundle → December-2026-Bundle

- Bundles ten DCTLs alongside a starter PowerGrade.
- Adds a display rendering transform, two hue-shaping tools and a selective color adjustment tool.

[Provider release notes](https://github.com/Senthil360/RenderHub-DCTLs/releases/tag/December-2026-Bundle)

### shumai

v0.7.2 → v0.7.3

- Adds timestamped video transcription with automatic language detection or a language picker.
- Opens projects in new tabs and shows model usage totals in session logs.

[Provider release notes](https://github.com/shumaiOne/shumai/releases/tag/v0.7.3)

### smoothyapp

v3.6.0 → v3.7.0

- Fixes compressor gain in voice polishing and trims unused binaries from installers.
- Adds direct timeline editing in Premiere Pro. That workflow applies to Premiere.

[Provider release notes](https://github.com/alibahrawy/smoothyapp/releases/tag/v3.7.0)

### SubFix

v3.4.4 → v3.5.0

- Searches subtitles across selected timelines and remembers the selection for each project.
- Groups results by timeline and jumps to a subtitle from its result.
- Adds case-insensitive batch replacement and preserves spaces in replacements.

[Provider release notes](https://github.com/HooperH/SubFix/releases/tag/v3.5.0)

### tilter

v0.1.6 → v0.1.7

- Adds tilt-shift looks to Resolume’s native preset menu and syncs them with the plugin’s own preset control.

[Provider release notes](https://github.com/stoatworks-labs/tilter/releases/tag/v0.1.7)

### autoresolvedeb

Source update · 2026-12-06

- Removes the unused xorriso dependency and aligns LinuxToys packaging scripts with the upstream installer.

[Compare source revisions](https://github.com/psygreg/autoresolvedeb/compare/a914f425e800862f3f1fbee4ba0f840a57f5be57...0d1392a253e85a75f6a03d2654547ec0e24bd6a6) · [Source commit](https://github.com/psygreg/autoresolvedeb/commit/0d1392a253e85a75f6a03d2654547ec0e24bd6a6)

### DaVinci-Resolve-Container

Source update · 2026-12-03

- Updates the container setup and installation documentation to Resolve 21.2.1 build 7.

[Compare source revisions](https://github.com/Distortions81/DaVinci-Resolve-Container/compare/f080b08ac1fd6f6d54b43c697a0383227c5de586...7f451f6de8403d642ec2cda70317bc13cee2ffb0) · [Source commit](https://github.com/M45-Software/DaVinci-Resolve-Container/commit/7f451f6de8403d642ec2cda70317bc13cee2ffb0)

### np-public-dctl

Source update · 2026-12-03

- Adds the NP Pinch Color DCTL.

[Compare source revisions](https://github.com/nikita-petrovich/np-public-dctl/compare/8941f3bab4af8f45bc5a7907eac747a01899e35d...6c79172dbaff25f71d3b441f9bc06427d36b0a00) · [Source commit](https://github.com/nikita-petrovich/np-public-dctl/commit/6c79172dbaff25f71d3b441f9bc06427d36b0a00)

### resolve-scripts

Source update · 2026-12-03

- Updates the Resolve and Fusion scripting type references for Resolve 21.2.1.

[Compare source revisions](https://github.com/thatcherfreeman/resolve-scripts/compare/b85f76e79c605782eff44ffd6d5e8a60f2a6e5ee...e3b532291c410bfe495ced71a6b195b0fab58ccd) · [Source commit](https://github.com/thatcherfreeman/resolve-scripts/commit/e3b532291c410bfe495ced71a6b195b0fab58ccd)

### Jumper

macOS 3660 (Apple silicon), 3661 (Intel); Windows 1637 → macOS 3749 (Apple silicon), 3750 (Intel), Windows 1638

- Remote View lets invited collaborators search, tag, comment on and download subclips in a browser.
- Groups visual search hits by clip and lets macOS and Windows share analysis results through mapped mounts.
- Fixes long transcript failures and improves shared analysis folders on network drives.

[macOS release notes](https://docs.getjumper.io/release-notes/macos#2026-12-08) · [Windows release notes](https://docs.getjumper.io/release-notes/windows#2026-12-08)

### CrossFlow

1.2.1 → 1.2.2

- Stops transcoding unused parts of nested sequences and preserves them for later relinking.
- Keeps locked tracks locked after replacement. Waits for Media Encoder to load large projects.
- Corrects a one-frame transcode offset on 23.976, 29.97 and 59.94 fps sequences.

[Provider release notes](https://nablast.com/release-notes/#v1-2-2)

### fcp2aaf

26.11.03 → 26.12.01

- Exports the existing marker list directly as CSV or MIDI without running the AAF conversion again.

[Provider release notes](https://fcp2aaf.com/changelog/)

### LogSortie

1.1.1 → 2.1

- Drags clips into Resolve or other apps with their LRF, SRT and AAC sidecar files.

[Provider release notes](https://logsortie.com/changelog/)

### Resolve Telemetry Overlay

1.1.27 (build 202611191) → 1.1.28 (build 202611281)

- Stops weather requests when disabled, including after reopening a project or refreshing.
- Corrects several FIT metrics and routes crossing the international date line.
- Fixes overlay alignment with non-square pixels.

[Provider release notes](https://ligh-t-ouch.com/resolve-telemetry-overlay/history?lang=en)

## Added resources

- [Ciaro Pro for DaVinci Resolve](https://ciaro.pro/davinci-resolve) — Connects a Ciaro workspace to Resolve Studio to browse story media, import or sync paired sequences and generate images, video and audio from the Edit workflow. Requires a Ciaro account. Generation uses workspace credits. Account and workspace credits required for generation.
- [Resolve Free MCP Compatibility Guide](https://orkas.ai/blog/davinci-resolve-mcp/?lang=en) — Free reference comparing community MCP bridges for Resolve Free. Shows how to read compatibility by exact host version, operating system and connection method, with separate evidence for startup, status queries and timeline editing. Free to read.
- [WIP Cine Lens](https://anukalpwip.com/plugins/cine-lens/) — GPU-based Edit-page effect with six cinema lens looks, shaped bokeh, flare, halation and grain. Uses a Fusion Fuse and a DRFX package. The provider documents Resolve 21 Free and Studio, with testing reported on macOS. Paid one-time purchase for the listed version.

### MONONODES

- [MONO DCTL Finder](https://mononodes.com/dctl-finder/) — Color-page Lua script that finds missing DCTLs, LUTs and OFX effects, identifies the clips and nodes that use them, and exports a text report. Paid one-time purchase.
- [MONO Split Screen](https://mononodes.com/split-screen/) — Edit-page Lua script that lays stacked clips out as an animated split screen. Includes grid and organic presets and applies a Fusion composition to each clip. Paid one-time purchase.
- [MONONODES Face-Off](https://mononodes.com/face-off/) — OFX plugin that detects faces and lines them up at similar sizes for skin-tone comparisons. Includes face-only scopes and heatmaps. Requires an NVIDIA RTX GPU on Windows or Apple Silicon on macOS. Time-limited demo and paid full version.
- [MONO Render Monitor](https://mononodes.com/mono-render-monitor/) — Lua script that shares Resolve render progress and queue estimates with a browser via an optional status link. Requires an internet connection on the Resolve machine. Keep the script window open while rendering. Free. No account required.

## Official documentation

- Blackmagic refreshed the support listing for the [DaVinci Resolve Replay Editor Operation Manual](https://documents.blackmagicdesign.com/UserManuals/DaVinciResolveReplayEditor.pdf?_v=1796716810000).

## v1.33 - Provider updates and four new tools (2026-11-30)

## Verified provider updates

### Auto-Editor

31.10.0 → 31.11.0

- Adds weight and face selection for text and burned-in captions, including collections containing multiple fonts.
- Supports additional Parakeet models and improves partial-lossless and layered rendering performance.

[Provider release notes](https://github.com/WyattBlue/auto-editor/releases/tag/31.11.0)

### AYON Resolve

0.6.7 → 0.7.0

- Lets editorial packages temporarily clear and restore timeline in/out marks when rendering.
- Accepts arbitrary tags for extracted product resources.

[Provider release notes](https://github.com/ynput/ayon-resolve/releases/tag/0.7.0)

### BadWords

4.0.1 → 4.1.2

- Improves macOS window sizing, state restoration, Settings dismissal and fullscreen scaling.
- Makes pop-up controls draggable and replaces enlarged raster icons with vector icons.

[Provider release notes](https://github.com/veritus-git/BadWords/releases/tag/4.1.2)

### cogwheel

v0.6.3 → v0.6.4

- Fixes animation speed and straight-alpha compositing in Resolume.
- Lets Cogwheel Ink pick up source alpha and adds native Resolume presets.

[Provider release notes](https://github.com/stoatworks-labs/cogwheel/releases/tag/v0.6.4)

### ColorEqualizer

eq-v0.6.6 → eq-v0.7.5

- The provider labels this release as a fix without specifying what changed.

[Provider release notes](https://github.com/ciqueira/ColorEqualizer/releases/tag/eq-v0.7.5)

### DaVinci Resolve MCP

v5.4.0 → v5.7.4

- Corrects Windows file-name extraction across advanced Resolve tools.
- Fixes reference clip lookup and shared path handling for conform, round-trip and provenance operations.

[Provider release notes](https://github.com/samuelgursky/davinci-resolve-mcp/releases/tag/v5.7.4)

### FFmpeg Encoder Plugin

v1.5.0 → v1.5.1

- Fixes setting the AAC audio profile.

[Provider release notes](https://github.com/EdvinNilsson/ffmpeg_encoder_plugin/releases/tag/v1.5.1)

### Gyroflow Plugins

v3.0.0 → v3.0.1

- The provider published v3.0.1 without detailed release notes.

[Provider release notes](https://github.com/gyroflow/gyroflow-plugins/releases/tag/v3.0.1)

### macroblock

v0.1.4 → v0.1.5

- Keeps audio envelope timing consistent when Resolume draws a frame more than once.
- Reuses GPU buffers and adds sampling-format presets to Resolume.

[Provider release notes](https://github.com/stoatworks-labs/macroblock/releases/tag/v0.1.5)

### shumai

v0.7.0 → v0.7.2

- Adds internal and public comments, inline editing and a print view.
- Adds public share activity and view counts.

[Provider release notes](https://github.com/shumaiOne/shumai/releases/tag/v0.7.2)

### SubFix

v3.4.1 → v3.4.4

- Opens the compact interface sooner and speeds up loading and refreshing projects with many subtitles.

[Provider release notes](https://github.com/HooperH/SubFix/releases/tag/v3.4.4)

### VST for Resolve Linux

v0.3.1 → v0.3.2

- Reports provider verification on Resolve 21.2 and improves plugin windows and VST3 editor communication.
- Adds lib64 plugin folders and limits how long a project save waits for an unresponsive plugin.

[Provider release notes](https://github.com/JaySNL/VSTForResolveLinux/releases/tag/v0.3.2)

### awesome-davinci-resolve

Source update · 2026-11-28

- The November directory update adds 24 entries, removes seven dead links and reorganizes developer listings.

[Compare source revisions](https://github.com/Greenysmac/awesome-davinci-resolve/compare/6cfd3d5d99d9603b6d6e77536225b461df7ea45c...7d22cee58fa66f48cf442554dd9c473237035b80) · [Source commit](https://github.com/Greenysmac/awesome-davinci-resolve/commit/7d22cee58fa66f48cf442554dd9c473237035b80)

### BMD-MicroColorPanel-Tools

Source update · 2026-11-26

- Adds a Windows helper for mapping panel controls and a Lightroom Classic plugin. The 0.2.0 changes add drag-and-drop bindings and let layers override only selected controls.

[Provider change history](https://github.com/Bipedal/BMD-MicroColorPanel-Tools/blob/main/CHANGES.md) · [Compare source revisions](https://github.com/Bipedal/BMD-MicroColorPanel-Tools/compare/f044256c15ad024b92b401687ace3d106c67e41a...47be096949d0720e066fa26ee5b08bad9bf193b1) · [Source commit](https://github.com/Bipedal/BMD-MicroColorPanel-Tools/commit/47be096949d0720e066fa26ee5b08bad9bf193b1)

### resolve-multicam-angle-colorizer

Source update · 2026-11-26

- Script version 1.4 limits clip coloring and angle detection to multicam sources, skipping titles, overlays and other timeline media.

[Compare source revisions](https://github.com/postflows/resolve-multicam-angle-colorizer/compare/e696dc7a5d966374510b26557707a7305a1af453...cdefaef547aeaa8987cddd13b5ffc4af5268a7fb) · [Source commit](https://github.com/postflows/resolve-multicam-angle-colorizer/commit/cdefaef547aeaa8987cddd13b5ffc4af5268a7fb)

### CrossFlow

1.2 → 1.2.1

- Keeps missing or unreadable media as offline placeholders so their timeline positions survive.
- Adds a relink action for media that arrives later and improves Adobe Media Encoder recovery.
- Fixes an audio trim error on non-30 fps timelines.

[Provider release notes](https://nablast.com/release-notes/#v1-2-1)

### Jumper

macOS 3658 (Apple silicon), 3659 (Intel); Windows 1637 → macOS 3660 (Apple silicon), 3661 (Intel); Windows 1637

- Speeds up Face Collections and adds a scrubbable Summary Analysis timeline with Watch Folder support.
- The November 22 Mac hotfix recognizes Premiere Pro 2027. Windows build 1637 is dated November 19.

[macOS release notes](https://docs.getjumper.io/release-notes/macos) · [Windows release notes](https://docs.getjumper.io/release-notes/windows)

## Compatibility correction

- fcp2aaf 26.11.03 also supports Intel Macs as of the November 22 build. [Provider changelog](https://fcp2aaf.com/changelog/)

## Added resources

- [Layer AI for DaVinci Resolve](https://layer.ai/integrations/davinci-resolve) — Workflow Integration for Resolve Studio 19+ that generates video, stills and audio, then imports the results into the Media Pool and timeline. Also edits, reframes and upscales viewer frames. Requires a Layer account and uses workspace Creative Units. Free installer with any Layer plan. Generation uses workspace credits.
- [smoothyapp](https://github.com/alibahrawy/smoothyapp) — Editing toolkit with multicam switching, silence removal, captions and audio cleanup. The provider documents a Lua connector for Resolve Free. Core processing is local and free with optional cloud features. Free local tools (MIT). Optional cloud Studio features use credits.
- [design2fusion](https://github.com/TulunLK/design2fusion) — Converts Figma, Penpot and FigCraft designs into positioned Fusion nodes. Text becomes editable Text+ and images and shapes become Loader layers. The provider lists Resolve 18+ for importing the output and reports testing on Resolve 21. Public source code.
- [Valmera Browser LUT Exporter](https://valmera.io/tools/color-grade-video#use-lut) — Free local browser grade preview and 33-point display-referred .cube LUT export. Includes RGB test charts, a sample monochrome LUT and provider measurements from FFmpeg. Log and HDR footage need an appropriate input transform before applying the LUT. Resolve import and playback were not tested. Free local preview and LUT export.

## v1.32 - Six verified listing updates (2026-11-23)

Six existing listings were updated. Four tools have new releases and two have reviewed source changes.

## Verified provider updates

### Auto-Editor

31.9.0 → 31.10.0

- Adds named timeline markers that follow cuts and carry through supported timeline exports. Video exports write them as chapters by default.
- Accepts clock time and timecode in time ranges.
- Keeps separate clip names and lengths when exporting an FCPXML timeline with multiple sources.

[Provider release notes](https://github.com/WyattBlue/auto-editor/releases/tag/31.10.0) · [Full comparison](https://github.com/WyattBlue/auto-editor/compare/31.9.0...31.10.0)

### FFmpeg Encoder Plugin

v1.4.0 → v1.5.0

- Adds AAC audio export using the AAC encoder introduced in FFmpeg 9.1.
- Fixes a Resolve crash on Linux systems with LSFG-VK installed.

[Provider release notes](https://github.com/EdvinNilsson/ffmpeg_encoder_plugin/releases/tag/v1.5.0) · [Full comparison](https://github.com/EdvinNilsson/ffmpeg_encoder_plugin/compare/v1.4.0...v1.5.0)

### GDC Plugin Manager

v1.42.0 → v1.43.0

- Adds Scaner GDC to Apps and recognizes installed disk-image copies by their app identity and Apple signature.
- Recognition through a catalogue refresh requires Manager 1.43.0 or later.

[Provider release notes](https://github.com/gordasgdc/gdc-plugin-manager/releases/tag/v1.43.0) · [Full comparison](https://github.com/gordasgdc/gdc-plugin-manager/compare/v1.42.0...v1.43.0)

### SubtitleYC

v0.7.0 → v0.7.1

- Guides Windows users through optional NVIDIA GPU OCR during setup. CPU OCR remains required.
- Offers GPU OCR on supported NVIDIA GTX 16 and RTX 20–50 cards with driver 576.57 or newer.
- Shows progress for the first-launch GPU download and lets users pause, resume, or retry it.

[Provider release notes](https://github.com/BambooYC123/SubtitleYC/releases/tag/v0.7.1) · [Full comparison](https://github.com/BambooYC123/SubtitleYC/compare/v0.7.0...v0.7.1)

### AutoResolveDeb

Source update · 2026-11-23

- Adds a workaround for NVIDIA container startup on Podman 6.2.0 in the optional AutoDaVinciBox setup.

[Provider revision](https://github.com/psygreg/autoresolvedeb/commit/a914f425e800862f3f1fbee4ba0f840a57f5be57) · [Full comparison](https://github.com/psygreg/autoresolvedeb/compare/5e1b3b003fa8229dbdc748d5efaa5df8f233cc24...a914f425e800862f3f1fbee4ba0f840a57f5be57)

### DaVinci Wide Gamut Transforms

Source update · 2026-11-21

- Adds a DaVinci Wide Gamut input transform for Pixboom Spark DNG footage.
- Adds a separate input transform for Pixboom Spark Rec.709 footage.

[Provider revision](https://github.com/thatcherfreeman/dwg-transforms/commit/5bb40b4b99a4222ed6c9a93e1495a93148245c7a) · [Full comparison](https://github.com/thatcherfreeman/dwg-transforms/compare/22f2134e5b2f62a8508ebe02f77f2691d4794d8a...5bb40b4b99a4222ed6c9a93e1495a93148245c7a)

## v1.31 - Verified provider updates and additions (2026-11-21)

17 resources added, with updates and corrections to 25 existing listings.

## Verified provider updates

### AutoResolveDeb

Source update · 2026-11-14

- Improves free-space checks and download handling.
- Updates Linux dependencies and graphics-driver setup.

[Provider notes](https://github.com/psygreg/autoresolvedeb/commit/5e1b3b003fa8229dbdc748d5efaa5df8f233cc24) · [Full comparison](https://github.com/psygreg/autoresolvedeb/compare/2d7b16c3fc07b5149ba9bb5256d5b33d76aad25e...5e1b3b003fa8229dbdc748d5efaa5df8f233cc24)

### Awesome DaVinci Resolve directory

Source update · 2026-11-17

- Adds links to audio resources and a VHS effect.
- Updates the SnapCaptions link. These are directory changes, not plugin releases.

[Provider notes](https://github.com/cutbypham/awesome-davinci-resolve/commit/34686f6071ed82ec7b2c1945ec85585ed6883c3c) · [Full comparison](https://github.com/cutbypham/awesome-davinci-resolve/compare/86cd3895754822fd0a4ead1c241989d235921705...34686f6071ed82ec7b2c1945ec85585ed6883c3c)

### DaVinci Resolve Container

Source update · 2026-11-05

- Updates the container setup to Resolve 21.2 build 6.
- Adds instructions for upgrading an existing container.
- The repository has moved to M45-Software; existing catalogue links still work.

[Provider notes](https://github.com/M45-Software/DaVinci-Resolve-Container/commit/f080b08ac1fd6f6d54b43c697a0383227c5de586) · [Full comparison](https://github.com/M45-Software/DaVinci-Resolve-Container/compare/9e669d86eafb14bab58a96bc872ba7ab1cdd78df...f080b08ac1fd6f6d54b43c697a0383227c5de586)

### DaVinci Resolve MCP

v5.2.8 -> v5.4.0

- Adds optional playback controls and frame capture through a separately supplied helper.
- Rejects invalid track numbers and misplaced arguments before editing.
- Checks the active timeline before adding clips, reducing edits that land in another timeline. This check does not lock out other clients.
- Fixes color-parameter decoding, project-setting writes and timeline start timecodes.

[Provider notes](https://github.com/samuelgursky/davinci-resolve-mcp/releases/tag/v5.4.0) · [Full comparison](https://github.com/samuelgursky/davinci-resolve-mcp/compare/v5.2.8...v5.4.0)

### Fotufilm

v1.16 -> v1.17

- Speeds up Resolve renders on Apple Silicon by processing frames on the GPU.
- Improves scanned-negative balancing, film rendering and print surfaces. Existing grades may look different after updating.
- Mac packages are signed and notarized. Linux and Android builds remain alpha.

[Provider notes](https://github.com/DhaliwalX/fotufilm-engine/releases/tag/v1.17) · [Full comparison](https://github.com/DhaliwalX/fotufilm-engine/compare/v1.16...v1.17)

### Fusion MediaIn ID Update

Source update · 2026-10-27

- Repairs more broken media links when projects or timelines move between machines.
- Can scan every timeline, match media by file path and import missing files.
- Adds preview-only checks, undo and verification; ambiguous matches are left alone.
- Scanning Fusion effects and adjustment clips requires Resolve 21.1.2 or later.

[Provider notes](https://github.com/postflows/Fusion-MediaIn-ID-Update-/commit/9f630a91c6433bb61025fe0efac880a2a596589c) · [Full comparison](https://github.com/postflows/Fusion-MediaIn-ID-Update-/compare/99797ede9151cdb34c85419543082985a4372310...9f630a91c6433bb61025fe0efac880a2a596589c)

### GDC Plugin Manager

v1.41.1 -> v1.42.0

- Adds the free Pe sârmă app for macOS 14 or later.
- Recognizes installations made through a DMG or Homebrew. This needs Manager 1.42.0 or later.

[Provider notes](https://github.com/gordasgdc/gdc-plugin-manager/releases/tag/v1.42.0)

### HushCut

First published alpha: v0.4.0-alpha

- Adds manual adjustments to silence-removal regions.
- Improves multichannel audio and linked-clip handling.
- Updates its interface framework and waveform viewer. This is still an alpha release.

[Provider notes](https://github.com/oliwoli/HushCut/releases/tag/v0.4.0-alpha) · [Full comparison](https://github.com/oliwoli/HushCut/compare/160dfffed4739108c5e22fecdf734ab74460105b...v0.4.0-alpha)

### Resolve Tools Classic

Source update · 2026-10-29

- The old Python scripts are now frozen as the Classic edition.
- Documents support for Resolve 18 through 21.0, Free or Studio, with Python 3.
- Adds the PolyForm Noncommercial license. Check it before using the scripts for commercial work.
- The newer Studio 21.1+ app is listed separately.

[Provider notes](https://github.com/h9d6hrbzyn-debug/Marker-Madness-Suite-for-Davinci-Resolve/commit/fcfe653b7d2afdad8b926e8002c13d82ea86e8f0) · [Full comparison](https://github.com/h9d6hrbzyn-debug/Marker-Madness-Suite-for-Davinci-Resolve/compare/5990c1c77919d0f847d5332b4d57a001f985d86b...fcfe653b7d2afdad8b926e8002c13d82ea86e8f0)

### NP Public DCTLs

Source update · 2026-11-16

- Adds Lazy Banding, a mask-based creative banding effect.
- The collection still requires Resolve Studio 19.1 or later. The provider documents NVIDIA and Apple Silicon; other systems are untested.

[Provider notes](https://github.com/nikita-petrovich/np-public-dctl/commit/8941f3bab4af8f45bc5a7907eac747a01899e35d) · [Full comparison](https://github.com/nikita-petrovich/np-public-dctl/compare/e13d3bf8af6943eb4745b62439812650da253cd7...8941f3bab4af8f45bc5a7907eac747a01899e35d)

### Rembg Fuse

Source update · 2026-11-14

- Fixes compatibility with Resolve 21.1.
- Fixes models not updating.
- The README identifies Fuse 0.5 and setup manager 1.4; this listing tracks the source update, not a new packaged release.

[Provider notes](https://github.com/Akascape/Rembg-Fuse/commit/5f5f9e681a54684fdff4205f444a589d3f58eba7) · [Full comparison](https://github.com/Akascape/Rembg-Fuse/compare/9726f575d044494c66c70611109d90559191985f...5f5f9e681a54684fdff4205f444a589d3f58eba7)

### Resolve Conform Tools

Source update · 2026-11-19

- Can scale export timelines by the long or short edge, including mixed portrait and landscape footage.
- Improves even-pixel sizing and checks that prevent unwanted upscaling.
- Removes the older ExportTimelineGenerator script.

[Provider notes](https://github.com/Pinionist/Resolve-Conform-tools/commit/bb17a7edf5c2ed92839053eb9570716ada4c1521) · [Full comparison](https://github.com/Pinionist/Resolve-Conform-tools/compare/52b394069fadc47471c8629b61054b0d78323b38...bb17a7edf5c2ed92839053eb9570716ada4c1521)

### Linux Studio AAC FDK Encoder

Source update · 2026-11-13

- The provider has retired this standalone encoder.
- Use the combined Resolve AAC Bridge project instead; the old listing remains available for reference.

[Provider notes](https://github.com/hexitnz/Resolve-Linux-Studio-AAC-FDK-Encoder-plugin/commit/337315fe50c752df2e162b815cf687bbddda7bd7) · [Full comparison](https://github.com/hexitnz/Resolve-Linux-Studio-AAC-FDK-Encoder-plugin/compare/232a5e04cb605236541cf0cd08bde3eed9f1f20a...337315fe50c752df2e162b815cf687bbddda7bd7)

### Thatcher Freeman’s Resolve Scripts

Source update · 2026-11-08

- Updates the scripting reference for Resolve 21.1.1, 21.1.2 and 21.2.
- This is a documentation update, not a new script feature release.

[Provider notes](https://github.com/thatcherfreeman/resolve-scripts/commit/b85f76e79c605782eff44ffd6d5e8a60f2a6e5ee) · [Full comparison](https://github.com/thatcherfreeman/resolve-scripts/compare/2ab9ed607bee8c35c773725e77ed09f316a8deee...b85f76e79c605782eff44ffd6d5e8a60f2a6e5ee)

### Shumai

v0.6.6 -> v0.7.0

- Adds a Korean interface and improves command-line setup.
- Moves optional agent command execution into separately configured Runners.
- Command execution is off by default; existing workflows that use it need a Runner.

[Provider notes](https://github.com/shumaiOne/shumai/releases/tag/v0.7.0) · [Full comparison](https://github.com/shumaiOne/shumai/compare/v0.6.6...v0.7.0)

### SubFix

v3.4.0 -> v3.4.1

- Fixes cloud captions incorrectly asking for local Qwen models.
- Local recognition and alignment still need model downloads.
- The Apple Silicon installer remains unsigned and does not include model weights.

[Provider notes](https://github.com/HooperH/SubFix/releases/tag/v3.4.1) · [Full comparison](https://github.com/HooperH/SubFix/compare/v3.4.0...v3.4.1)

### SubtitleYC

v0.6.0 -> v0.7.0

- Brings extraction and subtitle editing into one workspace.
- Adds a timeline with draggable ranges and subtitle timing, plus WebVTT import.
- Improves cancellation, previews and protection against losing unsaved edits.
- Windows installers remain unsigned; GPU builds require GPU processing.

[Provider notes](https://github.com/BambooYC123/SubtitleYC/releases/tag/v0.7.0) · [Full comparison](https://github.com/BambooYC123/SubtitleYC/compare/v0.6.0...v0.7.0)

### Theia

Source update · 2026-11-19

- Improves reel-name reading and dissolve handling in EDL files.
- Shows scanned frames in the Elements tab.
- The source identifies version 1.1.0, but no packaged release was established.

[Provider notes](https://github.com/ming-qiu/theia/commit/ed30814352c9fb97c9abdb3eebb288fc29fba5c4) · [Full comparison](https://github.com/ming-qiu/theia/compare/7e4d8ffc3929ba78de9854e3bec0a8193677455e...ed30814352c9fb97c9abdb3eebb288fc29fba5c4)

### tscaps

web-v0.6.0 -> web-v0.7.0

- Adds b-roll, graphics, transitions, audio controls and aspect-ratio choices to the web editor.
- Adds optional editing through an agent connection.
- The web app is 0.7.0; its separate processing engine is 0.8.

[Provider notes](https://github.com/francozanardi/tscaps/releases/tag/web-v0.7.0) · [Full comparison](https://github.com/francozanardi/tscaps/compare/web-v0.6.0...web-v0.7.0)

### Thatcher Freeman’s Utility DCTLs

Source update · 2026-10-28

- Adds a dissolve transition that blends scene-light values.
- Includes controls for easing, transparency and the input color encoding.
- Use it before the display transform, following the provider’s color-workflow notes.

[Provider notes](https://github.com/thatcherfreeman/utility-dctls/commit/e78315c3600e23409f0f0cd7e1212af73323cbcb) · [Full comparison](https://github.com/thatcherfreeman/utility-dctls/compare/771d6cbbb22c7f27141afaf1d8edbffda702dfd9...e78315c3600e23409f0f0cd7e1212af73323cbcb)

### BlobTrackingFuse

1.3 -> 1.4

- The product page now identifies version 1.4.
- No detailed change list or release date was published.

[Provider notes](https://akascape.gumroad.com/l/blobtracker)

### Jumper

macOS 3658 / 3659 · Windows 1637

- Speeds up large face collections and analysis of long, high-resolution clips.
- Adds a timeline for reading Summary Analysis and allows it to run from watch folders.
- Upgraded face collections need current Jumper on every computer sharing them.
- Mac builds are 3658/3659; Windows build 1637 was released November 19.

[Provider notes](https://docs.getjumper.io/release-notes/macos)

### fcp2aaf

26.11.02 -> 26.11.03

- Adds support for Final Cut Pro 13 and FCPXML 1.15.
- Corrects placement of clips disconnected from the primary storyline.
- Adds progress and cancellation during final writes and improves responsiveness.

[Provider notes](https://fcp2aaf.com/changelog/)

### CrossFlow

Version now documented: 1.2

- Keeps extra frames around rendered clips so they can be extended or recut in Resolve and on return to Premiere.
- Improves large transcodes and adds Premiere Pro 2027 support.
- Also documents transfers between two Mac/Windows computers using one license.

[Provider notes](https://nablast.com/release-notes/)

### Resolve Tools

Version now documented: 2.1

- Combines its five editing tools in one desktop app for Resolve Studio 21.1 or later.
- Adds scene-level continuity reports as spreadsheets and PDFs.
- Adds Premiere marker import alongside Avid workflows. Older Classic scripts are listed separately.

[Provider notes](https://resolve-tools.com/)

## Added resources

### Totonoe Skin Retouch for DaVinci Resolve

- Mac OFX skin smoothing with texture restoration. Color-based selection can affect similar tones together. Creator checked Free 20.3.2 on Apple Silicon only.

- Paid one-time license; watermarked free trial.

[Original source](https://totonoe.designstudiomarimo.com/en/resolve/)

### BMD Micro Color Panel Tools

- Micro Color Panel HID protocol and Python driver for use outside Resolve. Requires the physical panel; maintainer testing covers Windows 11 only.

- Free; CC0-1.0 code and documentation; physical panel separate.

[Original source](https://github.com/Bipedal/BMD-MicroColorPanel-Tools)

### Resolve Telemetry Overlay

- Editable FIT activity gauges, routes and telemetry in Resolve. Mac Apple Silicon or Windows x64; license checks and optional weather/imports use the network.

- Paid one-time major-version license; seven-day trial.

[Original source](https://ligh-t-ouch.com/resolve-telemetry-overlay/?lang=en)

### Switcheroo

- Switch Resolve pages and keyboard presets together with Hammerspoon on macOS. Requires local external scripting and matching preset names.

- Free; MIT.

[Original source](https://github.com/huggeebear2011/Switcheroo)

### GPX to Fusion

- Turn GPX or drawn routes into editable Fusion polylines, map images and Text+ labels. Windows app; map-provider licenses remain separate.

- Free; MIT code; map-provider terms separate.

[Original source](https://github.com/DorwinDT/GpxToFusion)

### DaVinci Font Auditor

- Audit and map fonts in exported DRP projects using a local Python/browser app. Windows-project parsing may crash; license file not established.

- Public source; README claims MIT, license file not established.

[Original source](https://github.com/mrchrisster/davinci-font-auditor)

### Resolve AAC Bridge

- Experimental Linux Studio AAC import/export bridge. Replaces the deprecated FDK encoder; host layouts and AAC profiles have limits.

- Free source; GPL-2.0-only; dependency licenses separate.

[Original source](https://github.com/hexitnz/resolve-linux-aac-full)

### CorridorKey 2.0 — Python source

- Official local Python chroma keyer with matte, foreground and linear-EXR outputs. Requires NVIDIA/CUDA; custom license restrictions apply.

- Source available; custom CorridorKey license, not unrestricted open source.

[Original source](https://github.com/nikopueringer/CorridorKey2.0)

### Cutdown

- Score footage for focus, exposure and motion, then export adjustable selects into Resolve. Free Lite; paid Pro. Local analysis with license checks.

- Free Lite; paid one-time Pro.

[Original source](https://cutdown.app/)

### VanityFilter

- Local skin retouching with per-person masks and plate/matte exports for Resolve. Paid license or paid demo; activation checks required.

- Paid one-time license; paid 14-day demo.

[Original source](https://www.vanityfilter.com/)

### LogSortie

- Sort original DJI Pocket footage by Log profile and recording mode before grading. Moves files; existing edits need relinking. Apple Silicon only.

- First 30 clips free; paid one-time license.

[Original source](https://logsortie.com/)

### Lodge

- Mac camera-card ingest with custom names, incremental copies and SHA-256 verification. Standalone companion with a paid license and trial.

- Paid one-time license; three-day trial.

[Original source](https://bashfra.me/lodge/)

### MCNexus

- OFX distribution, updates, DCTL conversion and MIDI-control companion for Resolve. Individual plugin licenses and requirements remain separate.

- Free community distribution; individual plugin and developer-plan terms vary.

[Original source](https://mcnexus.app/)

### CloudRoomy

- Cloud Finder drive documented for Resolve footage and exports. Apple Silicon only; requires a hosted plan or separately billed S3 storage.

- Paid hosted subscription or one-time app with own storage; 30-day trial.

[Original source](https://cloudroomy.app/)

### Final Frame

- Design and render end credits as ProRes alpha, DNxHR, DPX or EXR finishing plates. Mac app; clean exports need a license.

- Free watermarked exports; paid production/season licenses or subscription.

[Original source](https://finalframe.cc/)

### CorridorKey 2.0 OFX and standalone

- Commercial local chroma keyer for Resolve/OpenFX with temporal analysis and alpha hints. OS/GPU limits apply; manual still labels the line beta.

- Paid one-time 2.x license; activation required.

[Original source](https://corridorkey.com/)

### WAVScribe

- Windows audio-post metadata editor for WAV/BWF, iXML, XMP and ID3, with batch/spreadsheet tools. Resolve field visibility is not established.

- Paid one-time 1.x license; seven-day trial.

[Original source](https://wavscribe.com/)

## v1.30 - Verified provider updates (2026-11-14)

- vulture-s/arkiv: v1.8.0 → v1.9.0. Adds an English interface and language selection, including translated API errors. [Source changelog](https://github.com/vulture-s/arkiv/releases/tag/v1.9.0).
- WyattBlue/auto-editor: 31.8.0 → 31.9.0. Imports Final Cut Pro XML with connected clips and supported timing, volume and transition data. Adds native transition rendering and Premiere OTIO export, plus keyframed speed ramps. [Source changelog](https://github.com/WyattBlue/auto-editor/releases/tag/31.9.0).
- veritus-git/BadWords: 4.0.0 → 4.0.1. Fixes NTSC drift and source timecode in XML and OTIO exports. Adds continuous word selection and improves custom install paths, upgrade recovery and the update dialog. [Source changelog](https://github.com/veritus-git/BadWords/releases/tag/4.0.1).
- laurentchicoine/braw-pack: v0.4.0 → v0.5.0. Repairs dropped-frame gaps by repeating the previous frame without modifying the source clip. Adds hardware HEVC encoding on Apple Silicon; macOS builds remain beta and unnotarized. [Source changelog](https://github.com/laurentchicoine/braw-pack/releases/tag/v0.5.0).
- ciqueira/ColorEqualizer: eq-v0.6.5 → eq-v0.6.6. The provider published this tag with an automated release notice and no detailed feature changelog. [Source changelog](https://github.com/ciqueira/ColorEqualizer/releases/tag/eq-v0.6.6).
- samuelgursky/davinci-resolve-mcp: v4.19.0 → v5.2.8. Honors the top-level record-frame mode when clip rows omit their own mode. Stops archiving the source timeline during duplication and rejects missing render target directories before applying settings. [Source changelog](https://github.com/samuelgursky/davinci-resolve-mcp/releases/tag/v5.2.8).
- DhaliwalX/fotufilm-engine: v1.14.2 → v1.16. Adds an Android alpha for the standalone editor. Revises color-negative rendering and mist filters, and fixes zoomed photo previews. [Source changelog](https://github.com/DhaliwalX/fotufilm-engine/releases/tag/v1.16).
- gyroflow/gyroflow-plugins: v2.1.1 → v3.0.0. The provider published the v3.0.0 release tag without detailed release notes. [Source changelog](https://github.com/gyroflow/gyroflow-plugins/releases/tag/v3.0.0).
- WheheoHu/pybmd: v2026.4.0 → v2026.5.0. Adds Resolve 21.2 Extras package management and thumbnail-grid exports for timeline, Media Pool and photo-album objects. [Source changelog](https://github.com/WheheoHu/pybmd/releases/tag/v2026.5.0).
- shumaiOne/shumai: v0.6.4 → v0.6.6. Adds project creation via the built-in agent, MCP and CLI, plus standalone CLI downloads for all three desktop platforms. Improves agent session handling and cleans up empty embedding folders. [Source changelog](https://github.com/shumaiOne/shumai/releases/tag/v0.6.6).
- HooperH/SubFix: v3.3.9 → v3.4.0. Moves recognition and alignment models out of the installer and adds a model center with download and offline import. Fixes subtitle imports into busy collaboration bins and constrains recognition to the selected range when timestamps are irregular. Upgrading from 3.3.9 or earlier requires the full package. [Source changelog](https://github.com/HooperH/SubFix/releases/tag/v3.4.0).
- fcp2aaf: 26.11.01 → 26.11.02. Makes interface text lookups cheaper to improve window responsiveness. [Source changelog](https://fcp2aaf.com/changelog/).
- Jumper: macOS 3490 (Apple silicon), 3491 (Intel); Windows 1635 → macOS 3542 (Apple silicon), 3543 (Intel); Windows 1636. Adds transcript corrections, find and replace, and shared edits that feed speech search and exports. Improves large media tables and Avid handling. Windows build 1636 is dated November 6. [Source changelog](https://docs.getjumper.io/release-notes/macos).
- Meta Fide Computer Vision 2: Original Computer Vision → 2. The free edition adds customizable text, fonts and ink/paper colors. Pro adds source color, edge mode, dithering and mask- or depth-driven character scaling. [Source changelog](https://www.metafide.com/?product=computer-vision-2).

### Added resource

- [Filmic Texture](https://filmictexture.com/): Resolve OFX plugin for gate-scaled film grain, halation, MTF and scan dust in ACEScct or DaVinci Wide Gamut / Intermediate, with HDR support. Watermarked 0.1 trial for Apple Silicon Macs on macOS 26+ with Metal 4. The provider lists a paid license; Windows builds are planned.

## v1.29 - Verified provider updates (2026-11-06)

- DaVinci Resolve — official downloads: 21.1.1 → 21.1.2. Updates edit-point and timeline controls, metadata, OGraf graphics and scripting, with media, monitoring and collaboration fixes. [Source changelog](https://www.blackmagicdesign.com/support/readme/be08842994c94d999da4ab052d0a2b2a).
- Fusion Studio — official product: 21.1.1 → 21.1.2. Updates Fusion tools and OGraf behavior, fixes animation and processing issues and improves performance and stability. [Source changelog](https://www.blackmagicdesign.com/support/readme/30e6d0796e0e4e6a8a41c840fa62e427).
- DaVinci Resolve — official downloads: 21.1.2 → 21.2. Updates edit-point and timeline controls, metadata, OGraf graphics and scripting, with media, monitoring and collaboration fixes. [Source changelog](https://www.blackmagicdesign.com/support/readme/801a108506a54a908ffcd497f13b60de).
- Fusion Studio — official product: 21.1.2 → 21.2. Updates Fusion tools and OGraf behavior, fixes animation and processing issues and improves performance and stability. [Source changelog](https://www.blackmagicdesign.com/support/readme/b9f8f52968a645a7afd796524d5afb03).
- vulture-s/arkiv: v1.7.2 → v1.8.0. Adds signed Pro-license import in Settings with offline verification, and improves loading resilience and library layout. [Source changelog](https://github.com/vulture-s/arkiv/releases/tag/v1.8.0).
- WyattBlue/auto-editor: 31.7.2 → 31.8.0. Adds subtitle burn-in and text generators, scale and rotation actions, audio convolution, polygon masks and timed keyframes; imports FCP7 dissolves and warns about export limitations. [Source changelog](https://github.com/WyattBlue/auto-editor/releases/tag/31.8.0).
- ynput/ayon-resolve: 0.6.6 → 0.6.7. Makes intermediate editorial-media reviewability configurable and preserves original media when no extraction profile matches. [Source changelog](https://github.com/ynput/ayon-resolve/releases/tag/0.6.7).
- veritus-git/BadWords: 3.2.4 → 4.0.0. Adds standalone audio/video editing and timeline exports, bulk word selection and clearer cut marking; repairs fresh installations broken by an upstream PyAV change. [Source changelog](https://github.com/veritus-git/BadWords/releases/tag/4.0.0).
- laurentchicoine/braw-pack: v0.3.0 → v0.4.0. Adds Pyxis 6K and Cinema Camera 6K layouts, optional output filename suffixes and improved large-frame packing. macOS builds remain manually untested beta. [Source changelog](https://github.com/laurentchicoine/braw-pack/releases/tag/v0.4.0).
- ciqueira/ColorEqualizer: eq-v0.6.4 → eq-v0.6.5. Updates the provider SDK. No detailed feature notes were published. [Source changelog](https://github.com/ciqueira/ColorEqualizer/releases/tag/eq-v0.6.5).
- hoyt-harness/davinci-mcp-professional: v5.0.1 → v5.1.0. Adds startup domain pre-activation and automatic recovery from stale Resolve scripting handles, alongside dependency updates. [Source changelog](https://github.com/hoyt-harness/davinci-mcp-professional/releases/tag/v5.1.0).
- samuelgursky/davinci-resolve-mcp: v4.15.3 → v4.19.0. Adds guarded offline speed-ramp writing, keyframed grades and Magic Mask click authoring. Some operations require Resolve to be closed and remain version-specific; eased ramps require Node 22.15+. [Source changelog](https://github.com/samuelgursky/davinci-resolve-mcp/releases/tag/v4.19.0).
- Creative-Crafter/davinci-shortform-overlays: v1.2.0 → v1.3.0. Adds a Snapchat Spotlight overlay. [Source changelog](https://github.com/Creative-Crafter/davinci-shortform-overlays/releases/tag/v1.3.0).
- DhaliwalX/fotufilm-engine: v1.13 → v1.14.2. Fixes Linux startup on distributions without OpenEXR 3.1 and restores the AV1 HEIF decoder. macOS artifacts remain 1.14.1; Linux app and plugin remain alpha. [Source changelog](https://github.com/DhaliwalX/fotufilm-engine/releases/tag/v1.14.2).
- gordasgdc/gdc-plugin-manager: v1.40.1 → v1.41.1. Clarifies that application updates open the product page rather than replacing the app, and only shows an update badge when both versions are known. [Source changelog](https://github.com/gordasgdc/gdc-plugin-manager/releases/tag/v1.41.1).
- OSideMedia/oside-resolve-mcp: v0.6.1 → v0.8.3. Adds project-bound SFX spotting plans, timeline snapshots and collision/readback checks; strengthens template privacy checks and recovery after partial writes. [Source changelog](https://github.com/OSideMedia/oside-resolve-mcp/releases/tag/v0.8.3).
- WheheoHu/pybmd: v2026.3.0 → v2026.4.0. Adds photo album, photo item and effect wrappers, plus status polling for operations made asynchronous in Resolve 21.1.1/21.1.2. [Source changelog](https://github.com/WheheoHu/pybmd/releases/tag/v2026.4.0).
- lightsailvr/ResolveOFX_NDIOutput: v1.17.0 → v1.18.0. Renames the plugin to VR.NDI Sender and adds ILPD camera metadata input. Existing default stream names change; custom names and project identifiers are retained. [Source changelog](https://github.com/light-sail-vr/lsvr-vrndi-resolve-plugin/releases/tag/v1.18.0).
- shumaiOne/shumai: v0.6.1 → v0.6.4. Adds optional local/S3 archive storage with restoration and age policies, hardens access controls and improves MCP deployment handling and web caching. [Source changelog](https://github.com/shumaiOne/shumai/releases/tag/v0.6.4).
- HooperH/SubFix: v3.3.7 → v3.3.9. Fixes subtitle boundary overlaps when characters share a frame, merges unsafe zero-duration splits and improves alignment diagnostics. [Source changelog](https://github.com/HooperH/SubFix/releases/tag/v3.3.9).
- JaySNL/VSTForResolveLinux: v0.3.0.1 → v0.3.1. Adds Resolve 21.1.2 support by discovering audio-effect member offsets. The provider reports an antivirus detection; that claim has not been independently assessed. The separate 0.3.1.1 fixed-offset build supports 21.1.2 only. [Source changelog](https://github.com/JaySNL/VSTForResolveLinux/releases/tag/v0.3.1).
- fcp2aaf: 26.10.03 → 26.11.01. Adds a legacy AAF mode for Pro Tools 12-era systems, includes delivery settings in reports, improves help and diagnostics, and prepares smaller differential updates. [Source changelog](https://fcp2aaf.com/changelog/).
- Jumper: macOS 3409 (Apple silicon), 3391 (Intel); Windows 1632 → macOS 3490 (Apple silicon), 3491 (Intel); Windows 1635. Adds current-timeline search and dragging matched ranges into Resolve and other NLEs, transcript exports and people-management controls. Fixes incorrect frame analysis in some Avid Op-Atom MXF media. [Source changelog](https://docs.getjumper.io/release-notes/macos).

## v1.28 - Verified provider updates (2026-10-26)

- vulture-s/arkiv: v1.3.0 → v1.7.2. Adds desktop library switching, first-run setup and drag-out clips, plus J/K/L playback controls and clearer failed-ingest reporting. Windows startup and placeholder-library display are corrected. [Source changelog](https://github.com/vulture-s/arkiv/releases/tag/v1.7.2).
- ynput/ayon-resolve: 0.6.4 → 0.6.6. Adds an AYON console menu and configurable Chocolate-clip defaults; fixes Loader launching, media-handle clamping, workfile save failures and macOS hidden render files. [Source changelog](https://github.com/ynput/ayon-resolve/releases/tag/0.6.6).
- Gianluca-Improta/cinekive: v0.5.3 → v0.6.0. Publishes v0.6.0. The release has no detailed notes and the root changelog still ends at v0.5.3; no feature changes are inferred. [Source changelog](https://github.com/Gianluca-Improta/cinekive/releases/tag/v0.6.0).
- stoatworks-labs/cogwheel: v0.6.2 → v0.6.3. Uses the Windows known-folder API for XML exports, supports Unicode folder names and initializes the XML picker to the export folder. macOS export behavior is unchanged. [Source changelog](https://github.com/stoatworks-labs/cogwheel/releases/tag/v0.6.3).
- samuelgursky/davinci-resolve-mcp: v4.9.0 → v4.15.3. Adds subtitle database editing during this release range and improves conform-session safeguards, frame capture and large marker handling. v4.15.3 itself changes CI coverage, with no server behavior change. [Source changelog](https://github.com/samuelgursky/davinci-resolve-mcp/releases/tag/v4.15.3).
- Creative-Crafter/davinci-shortform-overlays: v1.0.2 → v1.2.0. Adds an opacity slider beneath the platform selector. [Source changelog](https://github.com/Creative-Crafter/davinci-shortform-overlays/releases/tag/v1.2.0).
- DhaliwalX/fotufilm-engine: v1.11 → v1.13. Speeds up opening library photos, supports folder-wide photo strips and multi-photo preset editing, and fixes repeating grain patches. Linux app and Resolve plugin remain alpha. [Source changelog](https://github.com/DhaliwalX/fotufilm-engine/releases/tag/v1.13).
- gordasgdc/gdc-plugin-manager: v1.40.0 → v1.40.1. Shows GDC STYLE Client in My Applications with launch, installed-version and update information. [Source changelog](https://github.com/gordasgdc/gdc-plugin-manager/releases/tag/v1.40.1).
- KeibiSoft/KeibiDrop: v0.4.8 → v0.5.1. Fixes macOS Teleport-mode crashes caused by macFUSE signing permissions, reports driver-load failures and preserves larger crash reports. [Source changelog](https://github.com/KeibiSoft/KeibiDrop/releases/tag/v0.5.1).
- ntsc-rs/ntsc-rs: v0.9.6 → v0.9.7. Adds 2D and adaptive chroma demodulation, fixes initial preset loading, restores multithreading and removes misleading scanline-phase controls. [Source changelog](https://github.com/ntsc-rs/ntsc-rs/releases/tag/v0.9.7).
- lightsailvr/ResolveOFX_NDIOutput: v1.15.0 → v1.17.0. Corrects NDI limited-range stream levels and thumbnail-frame streaming, adds output color-space/LUT controls and improves macOS CPU-path performance. Existing streams may look less contrasty because clipping is corrected. [Source changelog](https://github.com/light-sail-vr/lsvr-vrndi-resolve-plugin/releases/tag/v1.17.0).
- DMiradakis/resolver: v0.0.17 → v0.1.0. Adds CLI update checks and an update command, validates release versions and expands ConfigService tests and CI safeguards. [Source changelog](https://github.com/DMiradakis/resolver/releases/tag/v0.1.0).
- shumaiOne/shumai: v0.5.1 → v0.6.1. Adds Team Dashboard workflow-task monitoring and stopping, fixes accidental file selection during metadata edits and prevents clipped overlays and date pickers. [Source changelog](https://github.com/shumaiOne/shumai/releases/tag/v0.6.1).
- HooperH/SubFix: v3.3.2 → v3.3.7. Fixes the mini subtitle-search window close button, including exit when the full interface has not been opened. [Source changelog](https://github.com/HooperH/SubFix/releases/tag/v3.3.7).
- francozanardi/tscaps: web-v0.5.0 → web-v0.6.0. Exports animated captions as a separate video with transparent or solid backgrounds, adds editable keyboard shortcuts and improves transcript navigation and caption effects. [Source changelog](https://github.com/francozanardi/tscaps/releases/tag/web-v0.6.0).
- fcp2aaf: 26.10.01 → 26.10.03. Adds an option to move excluded tracks below delivered tracks. The intervening release fixes negative timeline starts and stereo waveform display. [Source changelog](https://fcp2aaf.com/changelog/).
- MediaInfo: 26.05 → 26.10. Improves conformance reporting, ARRI MXF metadata and HEVC analysis, adds AV2 stream support and fixes malformed-file parsing and audio metadata issues. [Source changelog](https://mediaarea.net/MediaInfo/ChangeLog).
- NeoFinder: 9.3 → 9.3.1. Adds macOS 27 compatibility and OPUS cataloging, fixes RAW cataloging on macOS 15.8 and corrects path searches, sidecar metadata and PDF handling. This is the last release supporting macOS 10.15. [Source changelog](https://www.cdfinder.de/versions.html).
- Jumper: macOS 3361/3362; Windows 1628 → macOS 3409 (Apple silicon), 3391 (Intel); Windows 1632. Adds naming people and transcript speakers from reference photos, summary exports and richer search filters. September builds fix Resolve OTIO relinking and timeline frame rates; Windows also supports CPU Parakeet transcription. [Source changelog](https://docs.getjumper.io/release-notes/macos).
- SuperTrails: 1.0 → 1.1. The original product listing now identifies version 1.1. No detailed release notes or publication date were established. [Source changelog](https://akascape.gumroad.com/l/supertrails).
- Filmbox Pro: 3.5.3 → 3.6.0. Adds Skin Hue and revised Hi-Sat Density controls, two looks and a DaVinci Wide Gamut Linear source option. Rendering performance improves; macOS 12+ is required and existing grades may render slightly differently. [Source changelog](https://videovillage.com/filmbox/releasenotes).
- psygreg/autoresolvedeb: 7b403e1055c6db70ddd93aa18aa1d0433349957f → 2d7b16c3fc07b5149ba9bb5256d5b33d76aad25e. Source revision: Updates upstream packaging fixes and automatically installs plugins for Studio installations. This is not a published software release. [Source revision](https://github.com/psygreg/autoresolvedeb/commit/2d7b16c3fc07b5149ba9bb5256d5b33d76aad25e) · [Source comparison](https://github.com/psygreg/autoresolvedeb/compare/7b403e1055c6db70ddd93aa18aa1d0433349957f...2d7b16c3fc07b5149ba9bb5256d5b33d76aad25e).
- cutbypham/awesome-davinci-resolve: c13ca4bd839d7487bc00e46fdc1e3d036dd1f95e → 86cd3895754822fd0a4ead1c241989d235921705. Source revision: Updates directory links and resource annotations. This is not a published software release. [Source revision](https://github.com/cutbypham/awesome-davinci-resolve/commit/86cd3895754822fd0a4ead1c241989d235921705) · [Source comparison](https://github.com/cutbypham/awesome-davinci-resolve/compare/c13ca4bd839d7487bc00e46fdc1e3d036dd1f95e...86cd3895754822fd0a4ead1c241989d235921705).
- Distortions81/DaVinci-Resolve-Container: 3a2831dc925133dc1613cc17a7501b15c7d01d6d → 9e669d86eafb14bab58a96bc872ba7ab1cdd78df. Source revision: Adds an MCP launcher with AMD/NVIDIA detection and configurable container selection. This is not a published software release. [Source revision](https://github.com/Distortions81/DaVinci-Resolve-Container/commit/9e669d86eafb14bab58a96bc872ba7ab1cdd78df) · [Source comparison](https://github.com/Distortions81/DaVinci-Resolve-Container/compare/3a2831dc925133dc1613cc17a7501b15c7d01d6d...9e669d86eafb14bab58a96bc872ba7ab1cdd78df).
- apvlv/davinci-resolve-mcp: d025e4ecaf46f9ba7bcc1a814201791821c8f281 → 33678a6c44849ef0026d8ba95aa59d86943c41a6. Source revision: Adds a Dockerfile for the Glama listing. This is not a published software release. [Source revision](https://github.com/apvlv/davinci-resolve-mcp/commit/33678a6c44849ef0026d8ba95aa59d86943c41a6) · [Source comparison](https://github.com/apvlv/davinci-resolve-mcp/compare/d025e4ecaf46f9ba7bcc1a814201791821c8f281...33678a6c44849ef0026d8ba95aa59d86943c41a6).
- MoazElgabry/DCTLs: fe7f860751a483d56e24125ad2e3e84c6669d55d → b84b411e5cee217330a281bd4aec0b53b9f9ec71. Source revision: Adds split and saturation-mask DCTLs, revises the exposure chart and reorganizes the repository. This is not a published software release. [Source revision](https://github.com/MoazElgabry/DCTLs/commit/b84b411e5cee217330a281bd4aec0b53b9f9ec71) · [Source comparison](https://github.com/MoazElgabry/DCTLs/compare/fe7f860751a483d56e24125ad2e3e84c6669d55d...b84b411e5cee217330a281bd4aec0b53b9f9ec71).
- h9d6hrbzyn-debug/Marker-Madness-Suite-for-Davinci-Resolve: 21b14063c82f1ddfab50a34c2678c10de3cecd4b → 5990c1c77919d0f847d5332b4d57a001f985d86b. Source revision: Updates Marker Madness to 1.8.5, Clipper to 1.5.2 and Clip Renamer Pro to 2.2.5 in the source suite, improving stamp settings, tail handles, grade copying and name handling. This is not a published software release. [Source revision](https://github.com/h9d6hrbzyn-debug/Marker-Madness-Suite-for-Davinci-Resolve/commit/5990c1c77919d0f847d5332b4d57a001f985d86b) · [Source comparison](https://github.com/h9d6hrbzyn-debug/Marker-Madness-Suite-for-Davinci-Resolve/compare/21b14063c82f1ddfab50a34c2678c10de3cecd4b...5990c1c77919d0f847d5332b4d57a001f985d86b).
- Kemerd/premiere-agent: 77ed50f4bff14b67b054a64d26aedd7ec217b701 → 8e84dc6dbdaf6504685acbfcbc20e9d8447dade8. Source revision: Adds proxy/LRF filing and long-audio chunking, makes TensorRT opt-in and fixes an FFmpeg stderr extraction deadlock. This is not a published software release. [Source revision](https://github.com/Kemerd/premiere-agent/commit/8e84dc6dbdaf6504685acbfcbc20e9d8447dade8) · [Source comparison](https://github.com/Kemerd/premiere-agent/compare/77ed50f4bff14b67b054a64d26aedd7ec217b701...8e84dc6dbdaf6504685acbfcbc20e9d8447dade8).
- Pinionist/Resolve-Conform-tools: 8916f83e8e82da5bf2058b372fe640cc711eab61 → 52b394069fadc47471c8629b61054b0d78323b38. Source revision: Adds connected-clip navigation and grid timeline tools and updates XMLScaleConverter and SequenceImporter variants without PySide. This is not a published software release. [Source revision](https://github.com/Pinionist/Resolve-Conform-tools/commit/52b394069fadc47471c8629b61054b0d78323b38) · [Source comparison](https://github.com/Pinionist/Resolve-Conform-tools/compare/8916f83e8e82da5bf2058b372fe640cc711eab61...52b394069fadc47471c8629b61054b0d78323b38).
- postflows/resolve-find-clip-on-timelines: bf3ab8301dcd1553c3dded1686eab1ec971b3752 → 29c883a474d14fb54747c2eccdd320e40fd19e12. Source revision: Fixes timeline names in the result tree, lists individual clip instances and seeks to an instance on double-click. Long drop-frame timelines can still have small navigation offsets. This is not a published software release. [Source revision](https://github.com/postflows/resolve-find-clip-on-timelines/commit/29c883a474d14fb54747c2eccdd320e40fd19e12) · [Source comparison](https://github.com/postflows/resolve-find-clip-on-timelines/compare/bf3ab8301dcd1553c3dded1686eab1ec971b3752...29c883a474d14fb54747c2eccdd320e40fd19e12).
- postflows/resolve-markers-to-render-queue: e8be7924b74755a0cfd64e28519f30461d0ea751 → 1f5cdb6c83909c0f65b120a4dfd96d1314e971b1. Source revision: Fixes custom filenames for duration markers in the script labelled 4.1. This is not a published software release. [Source revision](https://github.com/postflows/resolve-markers-to-render-queue/commit/1f5cdb6c83909c0f65b120a4dfd96d1314e971b1) · [Source comparison](https://github.com/postflows/resolve-markers-to-render-queue/compare/e8be7924b74755a0cfd64e28519f30461d0ea751...1f5cdb6c83909c0f65b120a4dfd96d1314e971b1).
- jdanna/Resolve_Tools_Public: dc6659f713387676b2f46f5f35ce560c9ed8acdc → a5966b5691da9689168bd6357cd6aab80ac052a3. Source revision: Fixes batch timecode setting and cleans up timecode entry. This is not a published software release. [Source revision](https://github.com/jdanna/Resolve_Tools_Public/commit/a5966b5691da9689168bd6357cd6aab80ac052a3) · [Source comparison](https://github.com/jdanna/Resolve_Tools_Public/compare/dc6659f713387676b2f46f5f35ce560c9ed8acdc...a5966b5691da9689168bd6357cd6aab80ac052a3).
- ming-qiu/theia: 1523d635a14235a0a6caaebbe34207e9a99dfef8 → 7e4d8ffc3929ba78de9854e3bec0a8193677455e. Source revision: Fixes a one-frame source-timecode offset, adjusts frame-counter limits and updates the updater icon. This is not a published software release. [Source revision](https://github.com/ming-qiu/theia/commit/7e4d8ffc3929ba78de9854e3bec0a8193677455e) · [Source comparison](https://github.com/ming-qiu/theia/compare/1523d635a14235a0a6caaebbe34207e9a99dfef8...7e4d8ffc3929ba78de9854e3bec0a8193677455e).
- thatcherfreeman/utility-dctls: 5f6f4e55a932c9b4599b8e53727305aad73eb4b1 → 771d6cbbb22c7f27141afaf1d8edbffda702dfd9. Source revision: Adds halftone-dot printing and banding-suppression DCTLs. This is not a published software release. [Source revision](https://github.com/thatcherfreeman/utility-dctls/commit/771d6cbbb22c7f27141afaf1d8edbffda702dfd9) · [Source comparison](https://github.com/thatcherfreeman/utility-dctls/compare/5f6f4e55a932c9b4599b8e53727305aad73eb4b1...771d6cbbb22c7f27141afaf1d8edbffda702dfd9).

### Added resource

- [braw-pack](https://github.com/laurentchicoine/braw-pack) (laurentchicoine): Experimental local BRAW archive and recompression utility. Rebuilds H.265 archives into usable BRAW while retaining camera metadata, and can make smaller BRAW files. Lossy: retain original footage until rebuilt clips are checked. Windows and Linux builds plus unnotarized macOS beta builds; Linux GUI and interactive Mac workflows remain incompletely tested. NVIDIA accelerates supported Windows/Linux paths; CPU fallback is slower.
- [CrossFlow](https://nablast.com/) (Nablast): Moves Premiere projects into editable Resolve projects and returns graded clips to Premiere. Preserves supported timeline structures and renders unsupported effects through Media Encoder. Requires Resolve Studio 20+; Premiere/Media Encoder 25+ are needed for automatic preparation and return. Windows 10+ and macOS 12+ on Intel or Apple Silicon. Paid one-time license; trial is limited to 10 clips per sequence.

## v1.27 - Verified provider updates (2026-10-08)

- Fusion Studio: 21.1 → 21.1.1. Fixes sTrace, Console shortcuts, dual-screen layouts and OGraf caching, and improves Magic Mask performance. [Source changelog](https://www.blackmagicdesign.com/support/readme/7aaa03ea8f2d4a3794d1b9accb2a71d8).
- DaVinci Resolve / Studio: 21.1 → 21.1.1. Improves trim editing, USAC decoding on Windows 11, Fusion effects and collaboration stability. [Source changelog](https://www.blackmagicdesign.com/support/readme/62817b75bdf744718e93909ca6d58f0d).
- VocalSlice: 1.475.0 → 2.6.0. Becomes free and open source under GPL-3.0, removes trial and licence activation, and fixes release-note formatting. [Source changelog](https://vocalslice.com/changelog.html).
- PostWatch: 4.10 → 4.11. Adds initial macOS Golden Gate compatibility and fixes Bluetooth battery monitoring. [Source changelog](https://chrisroyfilms.com/postwatch/version-history/).
- fcp2aaf: 26.9.21 → 26.10.01. Adds iPhone Spatial Audio stereo import and RED KOMODO/V-RAPTOR R3D audio support. [Source changelog](https://fcp2aaf.com/changelog/).
- WyattBlue/auto-editor: 31.6.0 → 31.7.2. Skips damaged packets without aborting analysis, drains decoders and avoids caching incomplete analysis; progress output moves to stderr. [Source changelog](https://github.com/WyattBlue/auto-editor/releases/tag/31.7.2).
- tmoroney/auto-subs: v3.10.1 → v3.11.0. Adds speech-detection controls and fixes Resolve timeline delivery, non-English installs, long transcription and SRT import. [Source changelog](https://github.com/tmoroney/auto-subs/releases/tag/v3.11.0).
- ynput/ayon-resolve: 0.6.3 → 0.6.4. Supports multiple render passes per profile and adds a pre-hook to reject unsupported Free-edition scripting configurations. [Source changelog](https://github.com/ynput/ayon-resolve/releases/tag/0.6.4).
- stoatworks-labs/cogwheel: v0.6.1 → v0.6.2. Fixes OpenFX preset crashes and Fusion frame-rate handling, and makes its generator animate instead of repeating a cached frame. [Source changelog](https://github.com/stoatworks-labs/cogwheel/releases/tag/v0.6.2).
- ciqueira/ColorEqualizer: eq-v0.6.1 → eq-v0.6.4. Records the provider SDK update; no detailed feature changelog was published. [Source changelog](https://github.com/ciqueira/ColorEqualizer/releases/tag/eq-v0.6.4).
- stoatworks-labs/compander: v0.1.3 → v0.1.4. Declares the OpenFX output frame-varying so hosts correctly refresh still-input frames; the FFGL build is unchanged. [Source changelog](https://github.com/stoatworks-labs/compander/releases/tag/v0.1.4).
- samuelgursky/davinci-resolve-mcp: v4.8.22 → v4.9.0. Adds bounded Media Pool imports with folder restoration, input validation and reporting when an imported item cannot be renamed. [Source changelog](https://github.com/samuelgursky/davinci-resolve-mcp/releases/tag/v4.9.0).
- stoatworks-labs/flenser: v0.1.5 → v0.1.6. Fixes Fusion rendering and makes the generator animate by using the host frame rate and declaring frame-varying output. [Source changelog](https://github.com/stoatworks-labs/flenser/releases/tag/v0.1.6).
- DhaliwalX/fotufilm-engine: v1.10 → v1.11. Adds Lab Scan finishing controls, blends film-grain patches to remove grid seams and provides a Linux alpha build. [Source changelog](https://github.com/DhaliwalX/fotufilm-engine/releases/tag/v1.11).
- lightsailvr/ResolveOFX_NDIOutput: v1.14.1 → v1.15.0. Adds mono 360 streaming and fixes stereo Edit-page playback. HDR output is removed; streams are now SDR only. [Source changelog](https://github.com/light-sail-vr/lsvr-vrndi-resolve-plugin/releases/tag/v1.15.0).
- shumaiOne/shumai: v0.4.9 → v0.5.1. Adds GPU decoding and scaling, RAW-image preview fallback and clickable asset notifications; fixes RAW transcoding hangs. [Source changelog](https://github.com/shumaiOne/shumai/releases/tag/v0.5.1).
- francozanardi/tscaps: web-v0.4.1 → web-v0.5.0. Adds scene-level timeline editing and SRT/VTT input, improves waveform display and fixes transcription timing and dropped sentences. [Source changelog](https://github.com/francozanardi/tscaps/releases/tag/web-v0.5.0).

### Added resource

- [MONONODES LOOK / LAB / PRINT OFX](https://mononodes.com/look-lab-print-ofx/) (MONONODES): Film-inspired OpenFX grading suite for Resolve Studio 20+. Includes Lab and Print; the higher product tier adds Color Shift and HDR. Supports Windows NVIDIA RTX and Apple Silicon Macs. Paid licenses with a watermarked demo.

- [DaVinci Resolve 21 Supported Codecs](https://documents.blackmagicdesign.com/SupportNotes/DaVinci_Resolve_21_Supported_Codec_List.pdf): Official Resolve 21 codec and format support reference. Consult the document for operating-system and Free/Studio distinctions. Support listing dated 2026-09-28.
- [DaVinci Resolve 21 Studio and iPad Features](https://documents.blackmagicdesign.com/SupportNotes/DaVinci_Resolve_Studio_21_Features.pdf): Official Resolve 21 comparison of Studio and iPad features, codecs and licensing-dependent items. Edition differences are version-specific. Support listing dated 2026-09-28.

## v1.26 — Verified provider updates (2026-09-29)

- samuelgursky/davinci-resolve-mcp: v4.8.20 -> v4.8.22. Prevents the control-panel port check from hanging when macOS lsof is wedged, while preserving safe missing-process handling. https://github.com/samuelgursky/davinci-resolve-mcp/releases/tag/v4.8.22
- DhaliwalX/fotufilm-engine: v1.8.2 -> v1.10. Adds negative scanning controls and closer Fujifilm slide-film rendering for the Mac app and Resolve plugins. https://github.com/DhaliwalX/fotufilm-engine/releases/tag/v1.10
- gordasgdc/gdc-plugin-manager: v1.39.4 -> v1.40.0. Refreshes product and content cards with clearer loading, empty, error and compatibility states plus scheduled promotional banners. https://github.com/gordasgdc/gdc-plugin-manager/releases/tag/v1.40.0
- shumaiOne/shumai: v0.4.8 -> v0.4.9. Adds email notifications, VA-API transcoding and software fallback, and improves poster-frame and sprite generation. https://github.com/shumaiOne/shumai/releases/tag/v0.4.9
- francozanardi/tscaps: web-v0.3.0 -> web-v0.4.1. Keeps smaller Ezra caption lines inside the frame and improves line wrapping. https://github.com/francozanardi/tscaps/releases/tag/web-v0.4.1

This release records 5 verified provider releases; no new catalogue resources were added.
## v1.25 — Verified provider updates (2026-09-26)

- **[stoatworks-labs/compander](https://github.com/stoatworks-labs/compander)**: v0.1.2 → v0.1.3. Adds the SW vendor prefix to the Resolume display name while preserving the plugin ID and bundle filenames. [Source changelog](https://github.com/stoatworks-labs/compander/releases/tag/v0.1.3).
- **[stoatworks-labs/cogwheel](https://github.com/stoatworks-labs/cogwheel)**: v0.6.0 → v0.6.1. Adds the SW vendor prefix to the Resolume display names while preserving plugin IDs and bundle filenames. [Source changelog](https://github.com/stoatworks-labs/cogwheel/releases/tag/v0.6.1).
- **[stoatworks-labs/flenser](https://github.com/stoatworks-labs/flenser)**: v0.1.4 → v0.1.5. Adds the SW vendor prefix to the Resolume display names while preserving plugin IDs and bundle filenames. [Source changelog](https://github.com/stoatworks-labs/flenser/releases/tag/v0.1.5).
- **[stoatworks-labs/tilter](https://github.com/stoatworks-labs/tilter)**: v0.1.5 → v0.1.6. Adds the SW vendor prefix to the Resolume display name while preserving the plugin ID and bundle filename. [Source changelog](https://github.com/stoatworks-labs/tilter/releases/tag/v0.1.6).
- **[stoatworks-labs/macroblock](https://github.com/stoatworks-labs/macroblock)**: v0.1.2 → v0.1.4. Records the provider’s v0.1.4 release; the provider publishes a comparison changelog without additional release notes. [Source changelog](https://github.com/stoatworks-labs/macroblock/releases/tag/v0.1.4).
- **[samuelgursky/davinci-resolve-mcp](https://github.com/samuelgursky/davinci-resolve-mcp)**: v4.8.13 → v4.8.20. Coerces boolean parameters consistently so explicit false values are honoured across the MCP server and utilities. [Source changelog](https://github.com/samuelgursky/davinci-resolve-mcp/releases/tag/v4.8.20).
- **[shumaiOne/shumai](https://github.com/shumaiOne/shumai)**: v0.4.7 → v0.4.8. Adds HDR proxy generation and playback support, a documentation changelog, and fixes playback, rotation and daemon behaviour. [Source changelog](https://github.com/shumaiOne/shumai/releases/tag/v0.4.8).
- **[gordasgdc/gdc-plugin-manager](https://github.com/gordasgdc/gdc-plugin-manager)**: v1.37.1 → v1.39.4. Improves download authorization and verification, and prevents the installer from replacing a newer version with an older one. [Source changelog](https://github.com/gordasgdc/gdc-plugin-manager/releases/tag/v1.39.4).

### Added resources

- **[ComfyUI-SecondUnit](https://github.com/lumosai8/ComfyUI-SecondUnit)** (lumosai8): Free ComfyUI custom nodes that exchange images, video, audio and subtitles with DaVinci Resolve, including timeline grabs, media-library actions and automatic subtitle placement. [Provider source](https://github.com/lumosai8/ComfyUI-SecondUnit#readme).

This release adds 1 verified resource and records all provider version changes.
# Changelog

Releases contain provider additions and verified updates to existing providers. Each added or updated resource has its own entry. Maintenance changes remain in Git tags and commit history only; existing tag numbers and targets are preserved, so release numbers can have gaps. Versions identify catalogue snapshots, not upstream software releases.

## [v1.23](https://github.com/subtlesayak/open-resolve-list/releases/tag/v1.23) — 2026-09-20

### Catalogue and website updates

- Official Blackmagic Design resources are hidden by default and can be shown with the checkbox.
- Resource source links are displayed on their own line.
- Added a verified Resolve, Fusion and color YouTube creators directory.
- Repeated directory names are disambiguated with creator identifiers.
- Reviewed accumulated GitHub, changelog, external provider, Blackmagic Design and Reddit sources.
- Updated generated release and source-reference views so earlier catalogue releases remain discoverable.

This release records catalogue and presentation changes. Listed third-party tools retain their own licences and distribution terms.

## [v1.24](https://github.com/subtlesayak/open-resolve-list/releases/tag/v1.24) — 2026-09-20

### Verified provider updates

Thirteen provider updates were recorded from original release or source revision pages: AutoSubs 3.10.1, BarkTed 1.1.0, DaVinci Resolve MCP 4.8.13, dvr 1.7.0, FotuFilm Engine 1.8.2, Galactic Crawl 0.2.0, KeibiDrop 0.4.8, pybmd 2026.3.0, Resolve Configurator 0.1.6, Resolve Markers to Render Queue, Shumai 0.4.7, sub-translator, and SubFix 3.3.2. Each resource page links its provider release or changelog. Commit revisions are labelled as revisions, not software releases.

- **AutoSubs**: v3.8.0 → v3.10.1. [Source changelog](https://github.com/tmoroney/auto-subs/releases/tag/v3.10.1).
- **BarkTed**: v1.0.0 → v1.1.0. [Source changelog](https://github.com/TeddieWang/BarkTed/releases/tag/v1.1.0).
- **DaVinci Resolve MCP**: v4.5.2 → v4.8.13. [Source changelog](https://github.com/samuelgursky/davinci-resolve-mcp/releases/tag/v4.8.13).
- **dvr**: v1.6.4 → v1.7.0. [Source changelog](https://github.com/mhadifilms/dvr/releases/tag/v1.7.0).
- **FotuFilm Engine**: v1.8.1 → v1.8.2. [Source changelog](https://github.com/DhaliwalX/fotufilm-engine/releases/tag/v1.8.2).
- **Galactic Crawl Fusion Title**: v0.1.0 → v0.2.0. [Source changelog](https://github.com/pacoestrada/galactic-crawl-fusion-title/releases/tag/v0.2.0).
- **KeibiDrop**: v0.4.7 → v0.4.8. [Source changelog](https://github.com/KeibiSoft/KeibiDrop/releases/tag/v0.4.8).
- **pybmd**: v2026.2.0 → v2026.3.0. [Source changelog](https://github.com/WheheoHu/pybmd/releases/tag/v2026.3.0).
- **Resolve Configurator**: v0.1.5 → v0.1.6. [Source changelog](https://github.com/stoatworks-labs/resolve-configurator/releases/tag/v0.1.6).
- **Resolve Markers to Render Queue**: 331dc5776df572f5b59dd8bbf743d0792b169a44 → e8be7924b74755a0cfd64e28519f30461d0ea751. This is a source revision, not a published release. [Source changelog](https://github.com/postflows/resolve-markers-to-render-queue/commit/e8be7924b74755a0cfd64e28519f30461d0ea751).
- **Shumai**: v0.4.5 → v0.4.7. [Source changelog](https://github.com/shumaiOne/shumai/releases/tag/v0.4.7).
- **sub-translator**: 130e3850b01a7840d739b60e10e5add7c2323dda → 4168d474f34ec20b427f476ad39845c1669549a7. This is a source revision, not a published release. [Source changelog](https://github.com/vkastrup/sub-translator/commit/4168d474f34ec20b427f476ad39845c1669549a7).
- **SubFix**: v3.3.1 → v3.3.2. [Source changelog](https://github.com/HooperH/SubFix/releases/tag/v3.3.2).

## [v1.22](https://github.com/subtlesayak/open-resolve-list/releases/tag/v1.22) — 2026-09-15

### Updated tools

- **[thatcherfreeman/utility-dctls](https://github.com/thatcherfreeman/utility-dctls)**: a495531de3e4704a0a6e0113daa69be303172ed0 → 5f6f4e55a932c9b4599b8e53727305aad73eb4b1. Fixes a NaN issue in the source revision. This is a repository revision, not a published release. [Source changelog](https://github.com/thatcherfreeman/utility-dctls/commit/5f6f4e55a932c9b4599b8e53727305aad73eb4b1).
- **[thatcherfreeman/aces-transforms](https://github.com/thatcherfreeman/aces-transforms)**: e72d6de9a7328005956e5fc597c8b603614ea309 → 50b385ae3b0dfe35e8179ed57960a690a3242525. Adds a linear-to-log DCTL header. This is a source revision, not a published release. [Source changelog](https://github.com/thatcherfreeman/aces-transforms/commit/50b385ae3b0dfe35e8179ed57960a690a3242525).
- **[samuelgursky/davinci-resolve-mcp](https://github.com/samuelgursky/davinci-resolve-mcp)**: v2.213.2 → v4.5.2. Corrects granular-tool risk ratings and audit outcomes in the latest release. [Source changelog](https://github.com/samuelgursky/davinci-resolve-mcp/releases/tag/v4.5.2).
- **[psygreg/autoresolvedeb](https://github.com/psygreg/autoresolvedeb)**: 7ce8250a78d4f5cd2f4dfd5fcca7221b568b9542 → 7b403e1055c6db70ddd93aa18aa1d0433349957f. Adds an AUR PKGBUILD patch in the source revision. [Source changelog](https://github.com/psygreg/autoresolvedeb/commit/7b403e1055c6db70ddd93aa18aa1d0433349957f).
- **[JaySNL/VSTForResolveLinux](https://github.com/JaySNL/VSTForResolveLinux)**: v0.2.11 → v0.3.0.1. Adds a proposed lock-order repair for Fairlight freezes. Provider has not yet confirmed the formerly freezing session is fixed. [Source changelog](https://github.com/JaySNL/VSTForResolveLinux/releases/tag/v0.3.0.1).
- **[ciqueira/ColorEqualizer](https://github.com/ciqueira/ColorEqualizer)**: eq-v0.1.0 → eq-v0.6.1. Records the previously missed eq-v0.6.1 release. Upstream supplies only a brief SDK production note. [Source changelog](https://github.com/ciqueira/ColorEqualizer/releases/tag/eq-v0.6.1).
- **[Dec18studios/Dec18-Plugin-Manager](https://github.com/Dec18studios/Dec18-Plugin-Manager)**: plugin-manager-v0.1.20 → plugin-manager-v0.1.21. Updates the plugin manager desktop release to 0.1.21. [Source changelog](https://github.com/Dec18studios/Dec18-Plugin-Manager/releases/tag/plugin-manager-v0.1.21).
- **[postflows/resolve-multicam-angle-colorizer](https://github.com/postflows/resolve-multicam-angle-colorizer)**: d3888d671b415b53f0a609eedd693a2398638dbd → e696dc7a5d966374510b26557707a7305a1af453. Expands angle-detection documentation. This is a documentation revision, not a new software release. [Source changelog](https://github.com/postflows/resolve-multicam-angle-colorizer/commit/e696dc7a5d966374510b26557707a7305a1af453).
- **[NishadDeulkar/PolyaMath-Vonk-Ultra-Fuses](https://github.com/NishadDeulkar/PolyaMath-Vonk-Ultra-Fuses)**: 84a83d263e05a5d4f6c22458aaf0fd703459026b → 5aea4c478056b6e6becacbe0148ebe67996b63cf. Revises the documented Vonk Ultra dependency. This is a README revision. [Source changelog](https://github.com/NishadDeulkar/PolyaMath-Vonk-Ultra-Fuses/commit/5aea4c478056b6e6becacbe0148ebe67996b63cf).
- **[DhaliwalX/fotufilm-engine](https://github.com/DhaliwalX/fotufilm-engine)**: v1.7.1-build12 → v1.8.1. Revises cinema-print timing, source illumination and channel contrast behavior. Existing edits may render differently. [Source changelog](https://github.com/DhaliwalX/fotufilm-engine/releases/tag/v1.8.1).
- **[shumaiOne/shumai](https://github.com/shumaiOne/shumai)**: v0.4.3 → v0.4.5. Adds NLE comment export, including Resolve, and faster preview navigation. [Source changelog](https://github.com/shumaiOne/shumai/releases/tag/v0.4.5).
- **[fcp2aaf](https://fcp2aaf.com/)**: 26.9.17 → 26.9.21. Improves preview-track exclusion, interface behavior and AAF preparation feedback. [Source changelog](https://fcp2aaf.com/changelog/).
- **[FrameSeek](https://frameseek.app/)**: 0.2.0 → 0.2.1. Records the previously missed 0.2.1 release with new transcription and search controls. [Source changelog](https://frameseek.app/updates).
- **[VocalSlice](https://vocalslice.com/)**: 1.462.0 → 1.475.0. Records the previously missed 1.475.0 release and the earlier move to a perpetual license. [Source changelog](https://vocalslice.com/changelog.html).
- **[StockSilo](https://addons.mozilla.org/en-US/firefox/addon/stocksilo/)**: 1.3.7 (Firefox) → 1.4.1. Updates the recorded browser-extension release to 1.4.1. [Source changelog](https://addons.mozilla.org/en-US/firefox/addon/stocksilo/versions/).
- **[MediaInfo](https://mediaarea.net/en/MediaInfo)**: Not established → 26.05. Establishes the previously unrecorded MediaInfo 26.05 release. [Source changelog](https://mediaarea.net/MediaInfo/ChangeLog).
- **[Oidn Denoiser](https://gitlab.com/WeSuckLess/Reactor/-/blob/master/Atoms/com.JacobDanell.OidnDenoiser/com.JacobDanell.OidnDenoiser.atom)**: 1.1 → 2.0501. Updates the OIDN dependency and library loading, with expanded platform support. [Source changelog](https://gitlab.com/WeSuckLess/Reactor/-/blob/master/Atoms/com.JacobDanell.OidnDenoiser/com.JacobDanell.OidnDenoiser.atom).

### Added resources

- **[Cinekive](https://github.com/Gianluca-Improta/cinekive)** (Gianluca-Improta): Local cinematic stills archive with lookbooks, moodboards and semantic image search. Companion reference tool for edit and grading work. Windows and macOS installers include the engine; Linux requires Docker. Initial model downloads need internet. Free community edition and optional paid Pro features.
- **[SubFix](https://github.com/HooperH/SubFix)** (HooperH): Apple Silicon subtitle utility using local Qwen speech recognition and alignment, batch processing, Chinese text correction, translation and simplified/traditional conversion. Includes an unsigned macOS installer; initial model downloads are required. Exact Resolve edition compatibility and repository reuse license are not established.
- **[dvr](https://github.com/mhadifilms/dvr)** (mhadifilms): CLI, Python client and MCP interface for Resolve projects, timelines, media and grading operations, with structured JSON output. Requires Resolve Studio 18.5+ and Python 3.10+. Any connected AI assistant has separate processing and access terms.
- **[DJI Clip Color](https://github.com/erik-sutton95/dji-clip-color)** (erik-sutton95): Identifies DJI camera profiles from clip metadata and assigns Resolve clip colors for D-Log, D-Log 2, D-Log M and HLG. It organizes media rather than applying a color transform. Windows requires 64-bit Python 3. Python scripting requires Studio in Resolve 21.1.
- **[BarkTed](https://github.com/TeddieWang/BarkTed)** (TeddieWang): Local Whisper transcription and subtitle translation for Apple Silicon Macs running Resolve Studio 21+. Installer bundles the runtime and transcription model. Optional TranslateGemma translation runs locally; API translation sends subtitle text to the chosen provider and may incur charges. Intel Macs, Windows and Linux are not supported by this installer.
- **[DaVinci Resolve Container](https://github.com/Distortions81/DaVinci-Resolve-Container)** (Distortions81): Community Fedora container setup for Resolve Free or Studio 21.1 on Linux using Docker or Distrobox. Documents AMD ROCm/OpenCL and NVIDIA container setup. Provider tested AMD/X11; NVIDIA and Wayland validation remains incomplete. Supply the official Resolve installer and any required Studio license separately.
- **[VM Cursor](https://github.com/zirmila/vm-cursor)** (zirmila): Windows screen-capture companion and OFX effect for cursor-following zooms, highlights and keystroke overlays. The plugin requires NVIDIA CUDA; capture can use other hardware. Creator reports Resolve 21 Studio testing but only assumes Free support. Portrait/letterboxed recordings have known positioning limitations.
- **[GDC Plugin Manager](https://github.com/gordasgdc/gdc-plugin-manager)** (gordasgdc): Apple Silicon app for installing and updating GDC DCTLs, LUTs and Fusion Fuses. The manager is free; individual GDC products retain their own prices and licenses. Exact Resolve compatibility varies by installed tool.
- **[DaVinci AAC Support](https://github.com/broskisworld/davinci-aac-support)** (broskisworld): Linux background watcher that detects imported AAC media, converts audio to PCM with FFmpeg and relinks clips through Resolve scripting. Leaves compatible video streams unchanged. Requires Python 3, FFmpeg/ffprobe and a systemd user service. Creator claims Free/Studio support; Resolve 21.1 scripting restrictions require a separate compatibility check.
- **[Galactic Crawl Fusion Title](https://github.com/pacoestrada/galactic-crawl-fusion-title)** (pacoestrada): Editable perspective text crawl with a star-field background, distributed as a Fusion title/DRFX package for Resolve 21 on Linux. Initial provider checks are limited; not every control, export format or platform has been validated.
- **[OSIDE Resolve MCP](https://github.com/OSideMedia/oside-resolve-mcp)** (OSideMedia): MCP workflow that builds Resolve projects from JSON manifests and a user-supplied DRP template: bins, ordered timelines, markers, narration and CDL look data. Requires Resolve Studio; provider documents Studio 21.1 checks on macOS. Includes read-back acceptance checks, with no service account required for the local server.
- **[DaVinci Resolve Linux Toolkit](https://github.com/amsomr/davinci-resolve-linux-toolkit)** (amsomr): Community installation and compatibility helpers for Fedora, Debian/Ubuntu and Arch. Covers FUSE2, library/ABI conflicts and OpenCL or GPU setup. Scripts can modify host libraries and drivers; follow the distribution-specific instructions. Not an official Blackmagic installer.
- **[TextPlus Style Gallery](https://github.com/tetsutaroh0/DaVinci-Resolve-TextPlus-Style-Gallery)** (tetsutaroh0): Lua gallery for capturing and reapplying Text+ styles while preserving the text. Offers 100 slots, thumbnails, shading/gradient styles and a JSON library. Installation paths are documented for Windows and macOS; exact Resolve edition/version requirements are not established.
- **[Enlightened Pickleball Scoreboard](https://github.com/captainch0mpy/Enlightened-Pickleball-Scoreboard)** (captainch0mpy): Fusion scoreboard assets and a Python scorekeeping panel for pickleball match edits, including keyframed score changes. Provider developed and tested on Windows; macOS/Linux paths are supplied without native tests. Python scripting requires Studio in Resolve 21.1.
- **[Resolve Configurator](https://github.com/stoatworks-labs/resolve-configurator)** (stoatworks-labs): Builds project bins and empty timeline scaffolds from session CSV files, with background media and smart-bin recipes. Uses Resolve Studio external scripting. Provides desktop packages plus a Python 3.11+ source installation; Intel Mac users follow the Python installation path.
- **[FX3 Ingest](https://github.com/jpmontez/fx3-ingest)** (jpmontez): macOS Bash/ExifTool companion for Sony FX3 footage offload, date-based folders, SHA-256 verification and gyro-metadata checks. Prepares media for editing; it is not a Resolve plugin. Review its verification results before erasing any camera card.
- **[DaVinci ConsoleBinding](https://github.com/titasmallick/DaVinci-ConsoleBinding)** (titasmallick): Windows XInput controller bindings for Resolve using PowerShell/C# keyboard and mouse automation. Supports configurable gamepad actions and limits input to the foreground Resolve window; no Resolve scripting bridge is required.
- **[Macroblock](https://github.com/stoatworks-labs/macroblock)** (stoatworks-labs): Experimental OpenFX/FFGL effect for separate luminance and chroma mosaic grids. Offers desktop builds; OFX host compatibility and final Resolve renders need validation. Audio-reactive FFGL features should not be assumed available in Resolve.
- **[Compander](https://github.com/stoatworks-labs/compander)** (stoatworks-labs): Experimental analog-companding video effect with OFX and FFGL builds. Provider reports host-probe checks but has not opened the OFX plugin in Resolve. Treat Resolve use as unverified until tested on the intended setup.
- **[Flenser](https://github.com/stoatworks-labs/flenser)** (stoatworks-labs): Experimental oil/liquid-light-show effect with OFX and FFGL builds. Provider has not loaded it in Resolve and has not run the Linux build. Host probes and another host do not establish Resolve compatibility.
- **[Tilter](https://github.com/stoatworks-labs/tilter)** (stoatworks-labs): Experimental tilt-shift/depth-of-field effect with OFX and FFGL builds for desktop systems. Provider reports probe-level OFX checks; use in Resolve is not yet verified.
- **[Cogwheel](https://github.com/stoatworks-labs/cogwheel)** (stoatworks-labs): Spirograph and gear-based generative graphics with subtractive-ink controls, distributed as OFX and FFGL plugins. Provider registered the OFX plugin in Resolve Studio 21.0.2.4 but did not render it over a clip there; render and platform validation remain incomplete.
- **[Resolve Codec Converter](https://github.com/MohammedBoulifa/Resolve-Codec-Converter)** (MohammedBoulifa): Linux batch transcoding GUI for H.264/H.265, DNxHR and ProRes, including PCM audio conversion and a video-passthrough audio mode. Useful for preparing footage for Resolve Free on Linux. The x64 AppImage bundles PyQt5/Qt5; FFmpeg must be installed separately. Release tag is a build label, not a numeric version.
- **[KeibiDrop](https://github.com/KeibiSoft/KeibiDrop)** (KeibiSoft): Mounts remote shared media folders for on-demand editing, with a documented Resolve/NAS workflow. Supports desktop systems plus a separate Android app. Direct peer connections can fall back to a relay; network quality affects editing. Engine is MPL-2.0, while UI/mobile components have separate terms. Paid relay data packs are optional.
- **[AI Video Studio](https://kevinvandermarliere.gumroad.com/l/Aivideostudio)** (Kevin Vandermarliere): Generates video and images through Fal.ai or ComfyUI from Resolve 21, with node workflows, bin integration and batch rendering. Creator lists Free and Studio on Windows/macOS; Linux is a separate early standalone build. Local models require suitable GPU resources; cloud providers and optional agents have separate costs. Version 3.1.7; no unambiguous release date.
- **[AnamorphicTool OFX Suite](https://anamorphictool.gumroad.com/l/ofx)** (AnamorphicTool): AnamorphicFX and AnamorphicUtility OFX effects for Resolve 17+: lens geometry, astigmatism, chromatic aberration, vignette, horizontal sharpening and alignment. Both components are listed as v1.1. Windows/macOS distribution; Metal on Apple Silicon, NVIDIA CUDA and CPU fallback are documented. Exact Resolve edition and release date are not established.
- **[LUMIFX Cinematic Optics](https://lumicosmos.gumroad.com/l/lumifx)** (LUMIFX): OpenFX toolkit with bloom, halation, highlight roll-off, grain, vignette, denoising and optical/transitional effects. Requires Resolve Studio 18+, Windows 10/11, NVIDIA CUDA, at least 4 GB VRAM and 16 GB RAM. macOS and V2 are advertised as upcoming, not available releases; current numeric version is unverified.
- **[Instant Saver](https://analator.gumroad.com/l/rhlmj)** (Analator): Fusion Fuse for image-sequence export, automatic Loader creation and timestamped output folders. Exports PNG, JPEG, TIFF and EXR; MP4/MOV/AVI export is specifically listed for Fusion Studio. Exact Resolve edition, OS support and numeric release version are not established.
- **[Nova Particle Background Builder](https://davidkohen.gumroad.com/l/Fusion-Nova)** (Learn Now FX): Procedural Fusion particle-background Fuse with GPU acceleration through Metal, CUDA or OpenCL. Creator lists Resolve/Fusion 15+ and Free support, but the Lua installer may be affected by later Studio-only UIManager restrictions. Current-version installation and OS compatibility are not verified.
- **[Mirage Heat Distortion](https://davidkohen.gumroad.com/l/FusionMirage)** (Learn Now FX): GPU-accelerated heat-distortion effect using procedural noise, height-map displacement and wind controls. Creator documents Resolve/Fusion 16 and 17; later-version and desktop OS compatibility are not established. No current numeric tool version or release date is stated.
- **[ACES Lite iPhone Kit](https://www.joo.works/iphone)** (Joo.Works): Resolve Free/Studio kit with Apple Log calibration LUTs, a De-Phone PowerGrade, an ARRI-based output LUT and an input transform for non-Pro iPhone models. Download form requests contact details and promotional-email consent. Version, release date and desktop OS support are not established.
- **[PROPAGATE](https://gitlab.com/WeSuckLess/Reactor/-/blob/master/Atoms/com.DominikBargiel.Propagate/com.DominikBargiel.Propagate.atom)** (Dominik Bargiel): Captures parameter edits on an active Fusion node and applies them to other selected nodes, including connections, expressions and animation. Reactor manifest version 1.3. Exact host edition and OS requirements are not established.
- **[Chroma Compress](https://gitlab.com/WeSuckLess/Reactor/-/blob/master/Atoms/com.JacobDanell.ChromaCompress/com.JacobDanell.ChromaCompress.atom)** (Jacob Danell): Fusion Fuse for soft-knee chroma compression with directional targets, per-channel strength and a matte view. Reactor declares package version 1.1, while the embedded changelog mentions 1.2; that discrepancy is unresolved.
- **[MaskPaint Switch](https://gitlab.com/WeSuckLess/Reactor/-/blob/master/Atoms/com.JacobDanell.MaskPaintSwitch/com.JacobDanell.MaskPaintSwitch.atom)** (Jacob Danell): Fusion shortcut script that switches MaskPaint alpha for adding or removing painted areas. Default shortcut is X with the MaskPaint node and viewer selected. Its September 2026 manifest date is separate from the embedded January 2023 initial-release note.
- **[Retimer and Retimer3D](https://gitlab.com/WeSuckLess/Reactor/-/blob/master/Atoms/com.JacobDanell.Retimer/com.JacobDanell.Retimer.atom)** (Jacob Danell): Retimes Fusion footage or 3D scenes by accumulating frame steps. Provides nearest, blend and existing-subframe modes; it does not generate new subframes. Manifest version 1.5 has a September 2026 package date, while its embedded 1.5 changelog is dated December 2023.
- **[NBV-Lightwrap](https://gitlab.com/WeSuckLess/Reactor/-/blob/master/Atoms/com.NBVFilms.Lightwrap/com.NBVFilms.Lightwrap.atom)** (NBVFilms): Fusion light-wrap macro with edge controls and a color-cast option for matching foreground edges to background luminance and hue. Distributed through Reactor; exact Resolve edition and OS requirements are not established.
- **[Change Strings](https://gitlab.com/WeSuckLess/Reactor/-/blob/master/Atoms/com.NoahH.ChangeStrings/com.NoahH.ChangeStrings.atom)** (Noah Hähnel): Fusion batch search/replace for node names, file paths, expressions and text inputs. Includes version stepping, dynamic variables, a preview mode and an operation summary. Version 3.2 preserves Loader/Saver settings when paths change. Reactor package numbering is 3.2; creator changelog calls it 3.2.0.
- **[pna_colourise](https://gitlab.com/WeSuckLess/Reactor/-/blob/master/Atoms/com.pureandapplied.colourise/com.pureandapplied.colourise.atom)** (stib): GPU Fusion Fuse for solid-color luminance mapping, alpha-aware color multiplication, duotone and tritone looks. Part of stib’s Fuses and distributed through Reactor. Platform and exact host compatibility remain unverified.

### Catalogue maintenance

- Refreshed GitHub stars and repository activity, reviewed tags for all additions, and expanded the Reactor inventory from 707 to 711 package folders. Inventory folders are separate from the catalogue resource count.
- Blackmagic downloads, manuals and support feeds rechecked; no newer Resolve/Fusion release than the already recorded 21.1 was found.
- Discovery thanks to the original creators, Reactor contributors, community directories and Reddit contributors. Access restrictions prevent a complete seven-day Reddit/comments review. Research captures and coverage reports remain local. No installation testing is claimed.

## [v1.21](https://github.com/subtlesayak/open-resolve-list/releases/tag/v1.21) — 2026-09-08

### Added resources

- **[Open Film Pipe](https://github.com/lupoter/Openfilmpipe)** (lupoter): Film-emulation PowerGrade with a DaVinci Wide Gamut to Rec.709 rendering workflow. Repository includes Open Film Pipe V1.3.drx and a 2383 LUT; connect the bundled LUT to the named node as documented. No published GitHub release or reuse license established.
- **[Ultimate LUT Converter](https://github.com/NorthernPilgrim/Ultimate-LUT-Converter)** (NorthernPilgrim): Standalone HTML utility converting CUBE LUTs to and from PNG HALD and OBS grids. Batch ZIP conversion preserves folder structure. Run in a browser alongside Resolve; Adobe XMP conversion is a future request, not an implemented feature. Release is named Lut Converter 1.0 with tag default; reuse license is not established.
- **[Premiere Agent](https://github.com/Kemerd/premiere-agent)** (Kemerd): Agent-assisted editing workflow exporting FCPXML for Resolve, FCP7 XML for Premiere and SRT subtitles. Speech, visual and audio preprocessing runs locally; Claude Code or Codex can receive derived material for editing decisions. Python, FFmpeg and model downloads required. Florence-2 dependency has noncommercial terms according to the README; repository reuse license is not established.
- **[DeliveryQC Beta](https://deliveryqc.com/)** (MeterPlugs Audio): Browser-based loudness and true-peak checks for exported WAV audio, with plots and PDF reports. Supports 44.1/48 kHz and mono through 7.1.4. Audio analysis stays in the browser, but anonymized measurement metrics and web analytics are sent. Companion delivery-QC tool for exported Fairlight mixes.
- **[fcp2aaf](https://fcp2aaf.com/)** (Soonus): Converts Final Cut FCPXML to audio AAF for Resolve/Fairlight and other audio applications. Runs locally on Apple Silicon with macOS 14+. Free conversions are limited to five minutes; paid licenses periodically need an online check. Version 26.9.17 adds a marker panel, selective marker delivery and optional CSV/MIDI marker files. [Provider changelog](https://fcp2aaf.com/changelog/).
- **[FrameSeek](https://frameseek.app/)** (FrameSeek): Searches local footage by visual content, speech and on-screen text, then exports FCPXML or EDL for Resolve. Requires Apple Silicon and macOS 15+. Local AI is the default; optional Gemini API mode uses cloud processing. Current price is $59 for two Macs and one year of updates. Version 0.2.0 adds Quick Search, improved ranking and saved searches. [Provider changelog](https://frameseek.app/updates).
- **[Filmkid 16 PowerGrade and LUT](https://filmkid.com/products/filmkid-16)** (Filmkid): 16mm-inspired film look offered as a Resolve PowerGrade or LUT package, with camera-log profiles and monitoring LUTs. PowerGrade includes DRX/DPX files. The number 16 is the product name, not a software version; exact Resolve edition and OS support are not established.
- **[Lacerta Film Lab](https://lacertafilmlab.com/)** (Lacerta Film Lab): Resolve OpenFX film-emulation plugin with modeled negatives, printer lights, print response, halation, grain and LUT export. Windows/Linux 64-bit and macOS Intel/Apple Silicon builds. $249 perpetual license for one machine with online activation; unlimited demo has a watermark and disables LUT export. Exact Resolve edition/version is not established.
- **[VocalSlice](https://vocalslice.com/)** (VocalSlice): Local Whisper transcription and text-based audio selection, exporting named WAV clips for editing. Standalone audio preparation tool. Windows 10/11 x64 or macOS 11+ Intel/Apple Silicon; initial model download and license activation need internet. $29 license covers three machines. Version 1.462.0 adds in-app release notes and fixes trial-expiry behavior. [Provider changelog](https://vocalslice.com/changelog.html).
- **[Chime](https://www.overview-app.com/chime)** (Overview): Render-completion sound and macOS notifications for background Resolve exports. Requires macOS Sonoma 14+ and Apple Silicon. No current numeric release version or exact Resolve compatibility is established.
- **[SafeFrame for DaVinci Resolve](https://creovanta.com/plugins/safeframe-davinci-resolve)** (Creovanta): Social-video safe-zone overlays for TikTok, Reels, Shorts and Snapchat, launched through Workspace Scripts. Creator lists Resolve 18+ Free/Studio, but exact later-version behavior is not independently tested. Current download costs $2.99+; version 2.0.1 improves installation lookup, errors and success checks.
- **[SyncPass](https://jklediting.com/syncpass)** (JKL Editing): Resolve Studio text-based rough assembly and Word edit-script export using local Whisper transcripts. Version 1.0 beta offers a 30-day trial for Windows 10/11 x64 and Apple Silicon macOS. Requires Python 3.13. Supports one video track and up to eight locked audio tracks; no J/L cuts or Linux build yet. Optional AI export shares transcripts with the assistant you choose.
- **[VES On-Set VFX Data Collection and Usage Guide](https://ves-on-set-data.org/dashboard/)** (Visual Effects Society): Online and PDF reference for camera/lens metadata, color references, folder structure and on-set data handoff to VFX and editorial. Created for the VES Technology Committee by Sheena Duggal and contributors; licensed CC BY 4.0. General production reference, not a Resolve plugin. Linked PDF filename says 1.1.0 while its footer says 1.0.0, so current version remains unverified.
- **[StockSilo](https://addons.mozilla.org/en-US/firefox/addon/stocksilo/)** (Rampant Octopus Softworks): Tracks stock-comp download origins and exports a CSV for later licensing and relinking. Companion browser utility; it does not grant stock-media licenses. Firefox 1.3.7 adds clickable CSV hyperlinks; Chrome remains 1.3.6 and also offers download-folder routing, which Firefox does not. [Provider changelog](https://addons.mozilla.org/en-US/firefox/addon/stocksilo/versions/).

Discovery thanks to contributors in r/davinciresolve, r/editors, r/VideoEditing, r/colorists, r/ColorGrading, r/AudioPost and r/vfx. The wider search also covered r/blackmagicdesign, r/bmpcc, r/cinematography and r/Filmmakers. Original sources were reviewed; search tags and available version evidence accompany all additions. No installation testing is claimed.

## [v1.20](https://github.com/subtlesayak/open-resolve-list/releases/tag/v1.20) — 2026-09-08

### Added resources

- **[Fotufilm](https://github.com/DhaliwalX/fotufilm-engine)** (DhaliwalX) — v1.7.1-build12: Film simulation engine with a Resolve OpenFX plugin and Mac app. Stable release v1.7.1-build12; v1.8-alpha adds scanned-negative import and sampled film curves. Includes film profiles with separate CC BY-SA terms.
- **[Tscaps](https://github.com/francozanardi/tscaps)** (francozanardi) — web-v0.3.0: Browser subtitle editor with local Whisper transcription, animated captions, SRT export and burned-in video export. Useful alongside Resolve through subtitle/media files; it does not create editable Fusion captions.
- **[SubtitleYC](https://github.com/BambooYC123/SubtitleYC)** (BambooYC123) — v0.6.0: Extracts burned-in subtitles with OCR, supports frame-accurate review and exports SRT, ASS or text. Standalone subtitle preparation utility; not a Resolve plugin.
- **[BaldavengerOFX (Magno Ciqueira builds)](https://github.com/ciqueira/BaldavengerOFX)** (ciqueira) — pd-latest: Independently maintained Baldavenger OFX builds, including FilmGrade, VideoGrade, frequency tools and ResolveMath. Downloads and installation use MCNexus with a free key for each plugin.
- **[DaVinci Resolve RPC](https://github.com/elpideus/DavinciResolveRPC)** (elpideus) — v1.0.1: Discord Rich Presence utility displaying the active Resolve project and timeline. Requires Discord desktop and Resolve external scripting; project names become visible through Discord.
- **[Flow Studio](https://github.com/anuzdhk/flow-studio)** (anuzdhk) — v2.0: Workflow Integration panel for easing curves, animation presets and keyframe utilities on Fusion/Edit pages. Uses Python and external scripting; Edit-page animation works through Fusion effects.
- **[Lowcat](https://github.com/debuxxed/lowcat)** (debuxxed) — 1.2: Local music and sound-effects library browser with multiple tags, file conversion and stem grouping. Companion audio preparation tool; no direct Resolve integration is documented.
- **[Shumai](https://github.com/shumaiOne/shumai)** (shumaiOne) — v0.4.3: Self-hosted creative asset review and collaboration server with video previews, timestamped feedback and project management. Companion post-production service; no direct Resolve timeline integration is documented.
- **[Theia](https://github.com/ming-qiu/theia)** (ming-qiu) — Source revision 1523d635a142: Resolve Studio VFX editorial suite for clip inventories, frame counters, shot metadata and shot-list spreadsheets. Source revision tracked because no GitHub release is published.
- **[SubTranslator](https://github.com/vkastrup/sub-translator)** (vkastrup) — Source revision 130e3850b01a: LLM subtitle translation from the command line or a Resolve Studio Workflow Integration. Supports multiple subtitle formats and cloud providers or local Ollama; review translated text before delivery.
- **[TypeFlare](https://tagger.mov/typeflare/)** (Tagger) — 1.5.5: Local Whisper transcription and translation with editable word-level Text+ Fusion captions. Free tier has unlimited SRT and 60-second Fusion exports; Pro adds presets and styling. macOS 12+ and Windows 10+.
- **[3D Cube DCTL and Cube Slice](https://mononodes.com/3d-cube/)** (MONONODES) — 1.1: Visualizes image pixels as an RGB point cloud. Cube Slice supplies color patches for inspecting how node operations reshape the cube. Downloads are linked by the creator; original distribution terms apply.
- **[KeyCut](https://getkeycut.com/)** (KeyCut) — No numbered release: iPad/iPhone shortcut reference and control surface for Resolve, Premiere and Final Cut. Live control uses a Mac helper over local Wi-Fi and requires a lifetime purchase or subscription.
- **[Resolve Directory](https://resolve.directory/)** (Resolve Directory) — No numbered release: Directory linking free PowerGrades, LUTs, camera log transforms and guides. Product availability and licenses belong to the linked creators; dynamic listings were not fully enumerated in this review.

Discovery thanks to Greenysmac and contributors to the [September open-source thread](https://www.reddit.com/r/editors/comments/1w6ilmv/sept_open_source_tools_around_post_production/) and related r/editors monthly threads. Original creator documentation was checked for each addition. Source links and search tags accompany the entries. No installation testing is claimed.

## [v1.19](https://github.com/subtlesayak/open-resolve-list/releases/tag/v1.19) — 2026-09-08

### Added resources

- **[DaVinci Resolve Online Seminars](https://www.blackmagicdesign.com/event/davinci-resolve-online-seminars)** (Blackmagic Design): Six free online training sessions scheduled September to November 2026. Registration required; lessons include Studio features.
- **[PolyaMath Vonk Ultra Fuses](https://github.com/NishadDeulkar/PolyaMath-Vonk-Ultra-Fuses)** (Nishad Deulkar / PolyaMath): Free Lua Fuses for graph and geometry animation. Requires Resolve 19+ and Vonk Ultra v2+. Windows use and macOS/Linux installation paths are documented; some nodes are experimental. Source revision tracked, with no published release.
- **[Cinematic Reality Powergrade](https://www.illkoncept.com/shop/powergrade)** (illKoncept): Paid native Resolve grading workflow with Kodak 2383 print emulation and a tutorial. Studio is needed for the complete effect set; Free opens it with missing effects. No numbered product version is published.

### Updated resources

- **[DaVinci Resolve MCP](https://github.com/samuelgursky/davinci-resolve-mcp)**: v2.212.4 → v2.213.2. Complete Resolve 21.1 transcript retrieval and corrected timeline marks after frame capture. [Upstream release notes](https://github.com/samuelgursky/davinci-resolve-mcp/releases/tag/v2.213.2).
- **[Resolve Scripts](https://github.com/thatcherfreeman/resolve-scripts)**: Source revision 2314e5b33aa005ea1c3b77a1ce3e85521906cbef → 2ab9ed607bee8c35c773725e77ed09f316a8deee, refreshing scripting documentation. [Upstream commit](https://github.com/thatcherfreeman/resolve-scripts/commit/2ab9ed607bee8c35c773725e77ed09f316a8deee). This is not a published software release.

448 catalogue items. New entries include search tags and source-backed requirements. GitHub metadata refreshed; Blackmagic support feeds were unchanged since the earlier check. Recent Reddit posts and comments supplied discovery leads, verified against creator sources. Reddit coverage was partial because direct feeds were blocked. No installation testing is claimed.

## [v1.18](https://github.com/subtlesayak/open-resolve-list/releases/tag/v1.18) — 2026-09-08

### Official manuals and support references

#### Blackmagic Design

- **[DaVinci Resolve 21.1 Manual](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21.1_Reference_Manual.pdf)**: Editing, color grading, Fairlight audio, Fusion and delivery reference for Resolve 21.1. Support listing dated 2026-09-08.
- **[Fusion 21.1 User Manual](https://documents.blackmagicdesign.com/UserManuals/FusionManual.pdf)**: Node-based compositing and effects reference for Fusion 21.1. Support listing dated 2026-09-08.
- **[Blackmagic Cloud Manual](https://help.cloud.blackmagicdesign.com/intro/what-is-blackmagic-cloud/)**: Online help for Blackmagic Cloud accounts, project libraries, collaboration and cloud workflows. Services can require an account and paid storage. Support listing dated 2026-09-08.
- **[DaVinci Resolve 21 New Features Guide](https://documents.blackmagicdesign.com/SupportNotes/DaVinci_Resolve_21_New_Features_Guide.pdf)**: Guide to features introduced in Resolve 21; this is the 21 guide, not a complete 21.1 changelog. Support listing dated 2026-04-16.
- **[Desktop Video Manual](https://documents.blackmagicdesign.com/UserManuals/DesktopVideoManual.pdf)**: Installation and operation reference for DeckLink and UltraStudio capture/playback hardware used with Resolve monitoring workflows. Support listing dated 2026-04-08.
- **[Blackmagic RAW SDK Manual](https://documents.blackmagicdesign.com/DeveloperManuals/BlackmagicRAW-SDK.pdf)**: Developer reference for applications integrating Blackmagic RAW decoding and processing. This is separate from the Resolve scripting API. Support listing dated 2025-08-07.
- **[DaVinci Resolve 20 Supported Codecs](https://documents.blackmagicdesign.com/SupportNotes/DaVinci_Resolve_20_Supported_Codec_List.pdf)**: Format and codec support tables for Resolve 20. Consult OS and Free/Studio distinctions; this document does not establish Resolve 21.1 support. Support listing dated 2025-07-07.
- **[DaVinci Resolve Studio and iPad Features](https://documents.blackmagicdesign.com/SupportNotes/DaVinci_Resolve_Studio_20_Features.pdf)**: Resolve 20 feature comparison for Free, Studio and iPad. Edition differences are version-specific. Support listing dated 2025-07-07.
- **[DaVinci Resolve Immersive Workflow Guide](https://documents.blackmagicdesign.com/SupportNotes/DaVinci_Resolve_Immersive_Workflow_Guide.pdf)**: Official reference for immersive video workflows in Resolve. Consult the guide for hardware and edition requirements. Support listing dated 2025-08-07.
- **[DaVinci Resolve Wide Gamut Intermediate](https://documents.blackmagicdesign.com/InformationNotes/DaVinci_Resolve_17_Wide_Gamut_Intermediate.pdf)**: Technical reference for DaVinci Wide Gamut and Intermediate color space. Published for Resolve 17; it is not an application release. Support listing dated 2021-08-12.
- **[Fusion 8 Scripting Guide](https://documents.blackmagicdesign.com/UserManuals/Fusion8_Scripting_Guide.pdf)**: Legacy FusionScript API introduction for automating and extending Fusion 8. Check current API documentation before reusing examples. Support listing dated 2016-04-01.
- **[Fusion 18 GPU Accelerated Tool Comparison Guide](https://documents.blackmagicdesign.com/UserManuals/Fusion_GPU_Accelerated_Tools.pdf)**: Version-specific comparison of GPU-accelerated tools in Resolve, Resolve Studio and Fusion Studio. This 2022 guide is not a current compatibility matrix. Support listing dated 2022-07-25.
- **[Fairlight Desktop Console Operation Manual](https://documents.blackmagicdesign.com/UserManuals/Fairlight_Desktop_Console_Operation_Manual.pdf)**: Operation reference for the Fairlight Desktop Console and its audio-post controls. Hardware is required to follow console workflows. Support listing dated 2024-11-26.
- **[DaVinci Resolve Micro Color Panel Manual](https://documents.blackmagicdesign.com/InstallationGuides/DaVinciMicroColorPanelManual.pdf)**: Installation and operation guide for the Resolve Micro Color Panel. Support listing dated 2024-09-25.
- **[DaVinci Resolve Micro Color Panel Quick Start Guide](https://documents.blackmagicdesign.com/InstallationGuides/DaVinciMicroColorPanelQSG.pdf)**: Quick setup reference for the Resolve Micro Color Panel. Support listing dated 2024-04-15.
- **[DaVinci Resolve Replay Editor Operation Manual](https://documents.blackmagicdesign.com/UserManuals/DaVinciResolveReplayEditor.pdf)**: Operation reference for the Resolve Replay Editor control surface and replay workflows. Support listing dated 2024-09-18.
- **[DaVinci Resolve Advanced Panel Manual](https://documents.blackmagicdesign.com/UserManuals/DaVinciResolveAdvancedPanel.pdf)**: Operation reference for the Resolve Advanced Panel color-grading control surface. Support listing dated 2024-09-04.
- **[DaVinci Advanced Panel Keycaps Installation Guide](https://documents.blackmagicdesign.com/InstallationGuides/DaVinciAdvancedPanelKeycapsInstall.pdf)**: Instructions for replacing keycaps on the Resolve Advanced Panel. Support listing dated 2021-03-09.
- **[Fairlight Console Assembly Instruction Manual](https://documents.blackmagicdesign.com/UserManuals/Fairlight_Console_Assembly_Manual.pdf)**: Assembly and module installation instructions for Fairlight consoles used with Resolve. Support listing dated 2020-02-05.
- **[Blackmagic Design email support](https://www.blackmagicdesign.com/support/contact/email)**: Official support enquiry form. Choose a product and region; support eligibility varies, and free Resolve technical support is provided through the community forum.
- **[Blackmagic Design regional support contacts](https://www.blackmagicdesign.com/support/contact/phone)**: Official regional telephone support directory. Check local office hours and product support eligibility.
- **[What’s New in DaVinci Resolve 21.1](https://player.vimeo.com/video/1224498809?dnt=1)**: Official overview video of Resolve 21.1 features, including AI assistant integration, expanded still photography tools and editing/color controls. Listed by Blackmagic support on September 8, 2026.

Software versions remain Resolve/Fusion 21.1. Document editions and support-listing dates are separate from application releases. Includes reviewed search tags for all 22 additions.

## [v1.17](https://github.com/subtlesayak/awesome-resolve/releases/tag/v1.17) — 2026-09-08

### Added resources

- **[Fujifilm Classic Negative LUT](https://www.veresdenialex.com/product-page/classic-negative-lut)** (Veres Deni Alex): Creative .cube LUT for supported camera log footage, combining Rec.709 conversion with a Classic Negative-inspired look. Follow the listed camera-profile and white-balance setup.
- **[Asteroid City LUT](https://www.veresdenialex.com/product-page/asteroid-city-lut-kodak-vision-200t)** (Veres Deni Alex): Kodak Vision 200T-inspired LUT variations for Sony S-Log3/S-Gamut3.Cine to Rec.709, with natural and vibrant teal-orange treatments.
- **[Aerochrome Emulation PowerGrade](https://www.veresdenialex.com/product-page/aerochrome-emulation-davinci-power-grade)** (Veres Deni Alex): Resolve PowerGrade advertised for an infrared-inspired Aerochrome look with pink/red foliage and deeper skies. The page mixes photo and PowerGrade wording; confirm exact requirements with the creator.
- **[Kodachrome PowerGrades](https://www.veresdenialex.com/product-page/kodachrome-power-grades)** (Veres Deni Alex): Kodachrome-inspired grading collection for log workflows. Rec.709 footage needs exposure and contrast adjustments. Product title identifies PowerGrades but some description text says LUTs; confirm deliverables before purchase.
- **[RED-X PowerGrades](https://www.veresdenialex.com/product-page/red-x-power-grades)** (Veres Deni Alex): Five editable red-biased creative PowerGrades for log footage. Rec.709 inputs need exposure and contrast adjustment.
- **[Kodachrome LUT Pack](https://www.veresdenialex.com/product-page/kodachrome-luts)** (Veres Deni Alex): Six 65-point .cube LUTs for Sony S-Log3 footage, combining Rec.709 conversion with Kodachrome-inspired looks. The creator explicitly limits these LUTs to S-Log3.
- **[Red-X LUTs](https://www.veresdenialex.com/product-page/red-x)** (Veres Deni Alex): Five creative LUTs that emphasize red tones and strong contrast for log workflows.
- **[Super 8 Film Emulation PowerGrades](https://www.veresdenialex.com/product-page/super-8mm-home-film-power-grade)** (Veres Deni Alex): Seventeen customizable Resolve PowerGrades for a Super 8 home-movie look, with log and Rec.709 workflows. Creator lists 8-bit footage support; exact edition and OS requirements are not given.
- **[CineGrit Super 16mm PowerGrades](https://www.veresdenialex.com/product-page/cinegrit-16mm-film-power-grade)** (Veres Deni Alex): Twenty-three editable 16mm-inspired Resolve grades with controls for color, contrast, grain and halation. Supports log and Rec.709 workflows; requirements for individual effect nodes are not established.
- **[Breathe In 35mm PowerGrades](https://www.veresdenialex.com/product-page/breathe-in-film-original-16mm-35mm-film-look)** (Veres Deni Alex): 35mm-inspired Resolve grading pack for log and Rec.709 footage, with customizable looks and an included Aerochrome emulation. Exact edition and effect-node requirements are not established.
- **[Feel Free Cinema LUTs](https://www.veresdenialex.com/product-page/cinema-feel-free-luts-automate-log-conversion-to-rec709)** (Veres Deni Alex): Nine creative film-look LUTs for log and Rec.709 footage. The product is paid despite its name; Resolve is among the listed hosts.
- **[VHS Retro Camcorder PowerGrades](https://www.veresdenialex.com/product-page/vhs-emulation)** (Veres Deni Alex): Six adjustable Resolve PowerGrade variations for a retro VHS camcorder appearance. Sold under an individual license.
- **[Classic Filmic Log to Rec709](https://www.veresdenialex.com/product-page/sony-classic-film-s-log-to-rec709)** (Veres Deni Alex): Free pack of two editable .drx PowerGrades and a .cube LUT for a filmic starting grade. Set the PowerGrade CST node to the source camera color space and log curve.
- **[Film Halation Guide](https://www.veresdenialex.com/post/film-halation-effect-davinci-lightroom-capture-one)** (Veres Deni Alex): Free article explaining halation and a Resolve Studio workflow using the built-in Halation effect. Also covers Lightroom and Capture One.
- **[Kodak 2383 PowerGrade](https://juanmelara.com.au/products/kodak-2383-powergrade)** (Juan Melara): Legacy editable Kodak 2383 D65/D55 print-film emulation, offered pay-what-you-want with versions for Resolve 14, 15 and 16. The page links newer paid YRGB and RCM collections.
- **[YRGB Print Film Emulation PowerGrades](https://juanmelara.com.au/products/davinci-yrgb-print-film-emulation-powergrades)** (Juan Melara): Editable Kodak 2383/2393 and Fujifilm 3510/3513DI/3521XD print-film PowerGrades for DaVinci YRGB. Includes separate purchase options combined with Kodak 250D negative emulation; successor to the bookmarked Kodak 2393 pack.
- **[RCM Wide Gamut Print Film PowerGrades](https://juanmelara.com.au/products/rcm-davinci-wide-gamut-print-film-emulation-powergrades)** (Juan Melara): Kodak and Fujifilm print-film PowerGrades for Resolve Color Management and DaVinci Wide Gamut, covering SDR and HDR workflows. Includes setup and node-graph guidance.
- **[K83 Cinematic PowerGrade](https://nomadicgeorge.sellfy.store/p/k83powergrade/)** (George.Colorist): Kodak 2383-inspired PowerGrade with six starting looks and a DaVinci Wide Gamut node workflow. Works in Free with Studio-only nodes disabled; film grain and noise reduction require Studio. iPad compatibility is not guaranteed.
- **[DIGIFILM PowerGrade](https://meliorstudios.com/digifilm)** (Melior Studios): Film-look PowerGrade collection with a modular look table, grading nodes and tutorials. Current header advertises 4.5; older 2.5/Resolve 19 wording remains elsewhere, so confirm current host requirements before purchase.
- **[MagicGradient](https://ko-fi.com/s/aed8dd3b04)** (MrAlexTech): DRFX tool for gradient backgrounds and alpha gradients on clips. Requires Resolve 17.4 or later. Creator page describes installation but checkout pricing did not render reliably.
- **[DCI 4K Film Grain Plates](https://tdcat.com/downloads/filmgrain)** (tdcat): Free 4096 x 2160 ProRes 422 HQ grain overlays in light and heavy variants for 8mm, 16mm, Super 16, Super 35 and 35mm looks. Place above footage with Overlay blending; requires compatible ProRes decoding.
- **[Free LUT Packs](https://tdcat.com/downloads/free-lut-packs)** (tdcat): Free .cube look collections including Subtle Film, Summer Warmth, Scandi Cool, Milky Blacks and Black and White. Creator lists Resolve support.
- **[Halation in Resolve 18 Guide](https://easyedit.pro/blog/halation-effect-in-da-vinci-resolve-18-free-and-studio-version-tips)** (EasyEdit): Free tutorial with separate Resolve 18 Free and Studio methods for a halation effect. Instructions are version-specific and have not been retested on current Resolve.
- **[36 Cinematic Film Titles](https://tikastudio.gumroad.com/l/filmtitlepack)** (TiKa-Studios): Paid Resolve title pack with 36 customizable designs and included fonts. Product title labels this pack V3; exact Resolve host version and OS requirements are not established.

Sources are linked creator pages. Unspecified versions and compatibility remain unverified; no installation testing is claimed.

## [v1.16](https://github.com/subtlesayak/open-resolve-list/releases/tag/v1.16) — 2026-09-08

### Added resource

- **[MotionCam Tools](https://www.motioncamapp.com/tools) — 2.0 beta.** Free desktop utility for Windows and macOS that mounts .mcraw as DNG sequences for Resolve. Includes GPU preview, proxies, per-clip settings and saved sessions. Windows requires NTFS, ProjectedFS and Vulkan; macOS requires fuse-t. Minimum 8 GB RAM. Exact Resolve compatibility and release date are not established; no installation testing is claimed.

## [v1.15](https://github.com/subtlesayak/open-resolve-list/releases/tag/v1.15) — 2026-09-08

### Updated providers

- **thatcherfreeman/resolve-scripts: edbb5bdc23cd3b9458eaf6234c176169ac876731 → 2314e5b33aa005ea1c3b77a1ce3e85521906cbef.** Source revision restores older documentation; this is not a published software release. [Source](https://github.com/thatcherfreeman/resolve-scripts/commit/2314e5b33aa005ea1c3b77a1ce3e85521906cbef).
- **samuelgursky/davinci-resolve-mcp: v2.210.0 → v2.212.4.** Updates Node and Python dependency manifests and removes unused uuid dependency. Provider reports remaining transitive advisories. [Source](https://github.com/samuelgursky/davinci-resolve-mcp/releases/tag/v2.212.4).
- **Fusion Studio: 21.0.4 → 21.1.** Adds Krokodove shapes/3D, OpenPBR, DJI D-Gamut2/D-Log2, GoPro Log, Leica L-Log and Vivo transforms. [Source](https://www.blackmagicdesign.com/support/readme/f832945b3a384a50ac202b3a881ce7d9).
- **DaVinci Resolve / Studio: 21.0.4 → 21.1.** Media: editable pool fields, recursive/exact searches, geometry previews, timecode and marker batch edits, multicam dates and audio-track controls. [Source](https://www.blackmagicdesign.com/support/readme/59dd4eef1f4941c29fb8dc48b33f5c87).

Resolve 21.1 moves Python/advanced scripting to Studio. Full edition-specific BMD notes are linked in the website update details.

### Added resources

- **Cullen Kelly Color / [Referent](https://cullenkellycolor.com/toolkit/referent)**: Viewing LUT set for camera log formats and DaVinci Wide Gamut, intended as a grading and on-set viewing foundation. 🆓 Free; creator download form required.
- **Cullen Kelly Color / [Exposure Chart DCTL](https://cullenkellycolor.com/toolkit/exposure-chart-dctl)**: Generates middle-gray exposure charts or ramps in 14 tone curves, with adjustable stop intervals. 🆓 Free; creator download form required.
- **Cullen Kelly Color / [Sweet Spot](https://cullenkellycolor.com/toolkit/sweet-spot)**: Exposure metering LUT that highlights a narrow range around middle gray for on-set camera and monitor use. 🆓 Free; creator download form required.
- **Cullen Kelly Color / [Greyscale Ramp DCTL](https://cullenkellycolor.com/toolkit/greyscale-ramp-dctl)**: Grayscale diagnostic ramp for assessing LUTs, exposure bias and split-tone behavior during look development. 🆓 Free; creator download form required.
- **Cullen Kelly Color / [Phantom IDT](https://cullenkellycolor.com/toolkit/phantom-idt)**: DCTL input transform from Phantom Log 1 or Log 2 footage into DaVinci Wide Gamut. 🆓 Free; creator download form required.
- **Cullen Kelly Color / [Template Node Tree PowerGrade](https://cullenkellycolor.com/toolkit/template-node-tree-powergrade)**: Reusable node-tree foundation for organizing color grading work in Resolve. 🆓 Free; creator download form required.
- **Cullen Kelly Color / [Mid-Gray Cheatsheet](https://cullenkellycolor.com/toolkit/mid-gray-cheatsheet)**: Reference middle-gray values for 14 color spaces in normalized, 10-bit and 12-bit notation. 🆓 Free; creator download form required.
- **Cullen Kelly Color / [Pro Colorist Prep Guide](https://cullenkellycolor.com/toolkit/pro-colorist-prep-guide)**: Preparation guide for organizing projects before a Resolve color-grading session. 🆓 Free; creator download form required.
- **Cullen Kelly Color / [macOS Viewing Transform](https://cullenkellycolor.com/toolkit/macos-viewing-transform)**: Viewing LUT intended for Rec.709 monitoring on macOS. Review the creator workflow for the intended display setup; calibration accuracy was not tested. 🆓 Free; creator download form required.
- **Soundly / [Place it](https://getsoundly.com/news/place-it-as-a-standalone-plugin/)**: Free audio plugin for speaker simulation and convolution environments. Soundly documents Resolve stability improvements in its plugin update announcement. 🆓 Free.
- **Soundly / [Shape it](https://getsoundly.com/tools/)**: Free ten-band parametric EQ for audio shaping. Available alongside Place it; check the host and plugin-format requirements for your setup. 🆓 Free.
- **Clipizo / [Matchizo](https://clipizo.com/matchizo)**: Fusion Fuse for multi-image and newspaper-word match cuts, with timing, highlights, camera movement and timeline markers. Distributed through the creator Discord. 🆓 Free; Discord download.
- **Clipizo / [Exprizo](https://clipizo.com/exprizo)** — 1.1: Saves and reapplies Fusion expression presets across controls. Version 1.1 improves Text+ modifier support, search and responsiveness. Works in Fusion; includes license activation and updates within v1.x. 💰 Paid license.
- **Clipizo / [Animizo](https://clipizo.com/animizo)**: Procedural Fusion modifier Fuse for numeric and 2D point animation, using easing presets or custom curves. Uses a Lua installer. 💰 Paid license.
- **BroVFX / [BroVFX packs](https://brovfx.com/en)**: Creator collection of titles, transitions and effects, including Cinema Title Pack, Glitch Pack, Camera Move, Motion Toolkit and bundles. Lists Resolve 17+ on PC and Mac. The specific free title tool mentioned in the discussion was not identified. 💰 Paid packs and bundles.
- **MediaArea / [MediaInfo](https://mediaarea.net/en/MediaInfo)**: Standalone media inspector for codec, stream and technical metadata. Useful when diagnosing Resolve footage problems; it is a companion utility, not a Resolve plugin. 🆓 Free and open source.

Discovery credit: [community discussion](https://www.reddit.com/r/davinciresolve/comments/1w9r376/free_plugins_for_resolve/), followed by original creator pages. Unknown versions and compatibility remain unverified; no installation testing is claimed.

## [v1.14](https://github.com/subtlesayak/open-resolve-list/releases/tag/v1.14) — 2026-09-07

### 🏢 Official Blackmagic Design updates

- **DaVinci Resolve / Resolve Studio — 21 (advertised product family) → 21.0.4.** Replaces the broad family label with the verified August 5, 2026 patch release. Adds proxy relinking across formats, additional X-OCN formats, selected-timeline-clip scripting and improvements to cached-timeline playback. [Official download feed](https://www.blackmagicdesign.com/api/support/us/downloads.json).
- **Fusion Studio — 21 (advertised product family) → 21.0.4.** Records the August 5, 2026 patch release, which improves Windows long-path support, performance and stability. [Official download feed](https://www.blackmagicdesign.com/api/support/us/downloads.json).

### 🔄 Updated tools

- **WyattBlue / auto-editor — 31.5.0 → 31.6.0.** Adds generated audio tones and drawbox overlay layers, includes all source streams with the add operation, and skips audio streams without an available decoder. [Upstream release](https://github.com/WyattBlue/auto-editor/releases/tag/31.6.0).
- **Samuel Gursky / DaVinci Resolve MCP — v2.208.1 → v2.210.0.** Expands safe-mode coverage and consistently classifies destructive actions, including operations that delete source clips or rewrite camera sidecars. [Upstream release](https://github.com/samuelgursky/davinci-resolve-mcp/releases/tag/v2.210.0).
- **Chris Roy Films / PostSync — 2.4.1 → 2.5.** Completes the native Swift conversion, simplifies permissions onboarding, expands scheduled operation controls and improves settings synchronization. The live creator changelog establishes the version but provides no release date. [Creator version history](https://chrisroyfilms.com/postsync/version-history/).

## [v1.13](https://github.com/subtlesayak/open-resolve-list/releases/tag/v1.13) — 2026-09-07

### Added

**35 external additions** across 16 creators and providers, bringing the catalogue to **225 GitHub repositories + 157 external resources = 382 entries**. This includes 18 additional Akascape listings, media-workflow companions, training and creator resources. Compatibility is creator-documented, not installation-tested.

- [SoundQ](https://www.prosoundeffects.com/soundq/) — **2026.7.30** — Searches and organizes sound libraries with metadata editing and drag-and-drop into editors. Account required. Dedicated Spot to Timeline integration is listed for other hosts; do not assume that integration for Resolve. **🆓 App and starter library; 💰 Additional sound libraries.** 🪟 Windows · 🍎 macOS.
- [Resolve keyboard shortcuts and drills](https://hkeys.app/apps/davinci-resolve/macos) — Community shortcut reference with printable PDFs and practice drills. Includes links to Windows, macOS and Linux variants; custom keyboard mappings and Resolve versions can differ. **📖 Public shortcut reference.** 📖 Browser reference; lesson requirements vary.
- [CinePacks free samples](https://cinepacks.store/collections/free-packs) — Free sample collections of overlays, textures, LUTs and sound effects for editing. These are media assets rather than a shared Resolve plugin; check each pack’s format and usage terms. **🆓 Sample packs; 💰 Full collections.** ❔ Check individual asset formats.
- [BUTTERY LUTs collections](https://www.butteryluts.com/) — Camera-specific log-to-Rec.709 conversions and creative LUT collections. Choose the pack for the source camera and log profile; collections have no single plugin version. **💰 Paid LUT collections.** ❔ Check camera profile and host LUT support.
- [Red Giant tools for Resolve](https://www.maxon.net/en/red-giant) — **2026.5.1** — Effects and color tools, including supported Universe effects. The current host table lists Resolve 19 and 20; support is per effect, so After Effects-only tools in the wider suite are excluded from the Resolve claim. **💰 Paid subscription.** 🪟 Windows · 🍎 macOS.
- [Map Engine](https://davincikit.com/product/map-engine/) — Fusion map animation with location search, GeoJSON shapes, routes and custom tile styles. Requires Studio 18.6+; Free compatibility is limited to 18.6–19.0.3. Internet is required for tiles and licensing, and map-provider attribution is required. **💰 Perpetual license; external map-service terms apply.** 🪟 Windows · 🍎 macOS.
- [ARISDA Bridge](https://arisdabridge.com/) — **1.0** — Timecode display, work-time tracking and studio clock companion. Creator-tested scope is Resolve Studio 21 on Windows 11. NTSC frame rates are unsupported; optional LTC routing and PunchLight hardware have separate setup requirements. **💰 Business-only single-PC license.** 🪟 Windows 11.
- [Retouch4me video plugins](https://retouch4.me/videoretouching) — Video skin cleanup and dodge-and-burn tools with OFX editions. Requires Resolve 18+ downloaded from Blackmagic; the Mac App Store build is unsupported. Individual products and installers have separate versions. **💰 Paid plugins; demos available.** 🪟 Windows · 🍎 macOS.
- [PostSync](https://chrisroyfilms.com/postsync/) — **2.4.1** — Synchronizes workstation presets and settings and backs up or transfers Resolve preferences. Includes scheduling, share mounting and configurable cache cleanup; review selected folders before enabling cleanup. **💰 Paid; 30-day trial.** 🍎 macOS.
- [PostWatch](https://chrisroyfilms.com/postwatch/) — **4.10** — Sends export, application and system alerts to Pushover on a phone or tablet. Resolve is among the listed supported applications. Requires macOS permissions and Pushover setup; notification delivery is separate from rendering. **💰 Paid; Pushover terms apply.** 🍎 macOS.
- [EditReady](https://hedge.co/products/editready) — Standalone transcoding and proxy preparation for editing, including ProRes and DNxHD/DNxHR output, metadata controls and LUT previews. RAW capabilities vary by license tier. A companion media tool rather than a Resolve plugin. **💰 Paid; trial limited to first minute of clips.** 🍎 macOS.
- [OffShoot](https://hedge.co/products/offshoot) — Copies and verifies camera media for offload, ingest and backup workflows. Formerly called Hedge; a standalone media-management companion for Resolve and other editors. License tiers and storage workflows vary. **💰 Paid; 10-day trial.** 🪟 Windows · 🍎 macOS.
- [NeoFinder](https://www.cdfinder.de/) — **9.3** — Catalogs online and offline media volumes with thumbnails, metadata and search, helping locate assets for edit projects. Requires macOS 10.15+ on Intel or Apple Silicon. The separate iOS companion has its own requirements. **💰 Paid; trial available.** 🍎 macOS.
- [Resolve learning path](https://www.rippletraining.com/product-category/davinci-resolve-learning-path/) — Resolve learning pathway covering editing, color and media management. Reviewed listings include Resolve 20 color grading and Resolve 19 media management; lesson and exercise compatibility follows each course. **💰 Paid courses.** 📖 Browser reference; lesson requirements vary.
- [Mixing Light Resolve training](https://mixinglight.com/) — Color-grading and finishing tutorials, Resolve courses and practice projects. Tutorial-library membership and standalone course access are separate products; check each course’s host version and access period. **💰 Membership and standalone courses.** 📖 Browser reference; lesson requirements vary.
- [Lowepost training](https://lowepost.com/home/) — Post-production training with Resolve grading, film-look development, beauty retouching and Fusion lessons. The provider also teaches other applications; select the Resolve course and review its exercise requirements. **💰 Paid course access.** 📖 Browser reference; lesson requirements vary.
- [Warren Eagles Resolve 18 training](https://www.fxphd.com/resolve18/) — Resolve 18 fundamentals, advanced grading and look-development courses with 18.1/18.6 update lessons. This is an older course edition, not evidence of current Resolve software or newer-version coverage. **💰 Paid courses.** 📖 Browser reference; lesson requirements vary.
- [DatamoshFuse](https://akascape.gumroad.com/l/datamoshfuse) — **Classic 0.4 / Live 0.1** — Bundle of Datamosh Classic and Datamosh Live Fuses for video-corruption and frame-repetition effects. Requires FFmpeg; works with Resolve Free or Studio. **💰 Paid.** ❔ Not established.
- [DreamyFlare](https://akascape.gumroad.com/l/dreamyflare) — **0.1** — Creates horizontal and vertical anamorphic-style flares with color, intensity and spread controls. Requires Resolve 17+ Free or Studio. **💰 Paid.** ❔ Not established.
- [ExtremeGlitch](https://akascape.gumroad.com/l/extremeglitch) — **0.2** — Combines RGB splitting, noise, interlacing, pixel sorting, waves and block glitches. Requires Resolve 17+ Free or Studio. **💰 Paid.** ❔ Not established.
- [Pixel Dither](https://akascape.gumroad.com/l/pixeldither) — **0.1** — Produces pixelated, dithered imagery inspired by low-color handheld-game displays. Requires Resolve 17+ Free or Studio. **💰 Paid.** ❔ Not established.
- [RuttEtra](https://akascape.gumroad.com/l/ruttetra) — **0.1** — Creates image-derived line geometry displaced according to brightness for a Rutt-Etra-style effect. Requires Resolve 18+ Free or Studio. **💰 Paid.** ❔ Not established.
- [ShakeGlitch](https://akascape.gumroad.com/l/shakeglitch) — Creates animated RGB-split glitch effects inside Fusion. Requires Resolve 17+ Free or Studio. **💰 Paid.** ❔ Not established.
- [SuperASCII Fuse](https://akascape.gumroad.com/l/superascii) — **0.1** — Converts footage to ASCII-style imagery with configurable characters, size, spacing and custom bitmap symbols. Requires Resolve 17+ Free or Studio. **💰 Paid.** ❔ Not established.
- [SuperBokeh](https://akascape.gumroad.com/l/superbokeh) — **0.1** — Lens-blur Fusion Fuse with circular, disc, ring and polygonal bokeh modes and focus controls. Requires Resolve 17+ Free or Studio. **💰 Paid.** ❔ Not established.
- [SuperCRT](https://akascape.gumroad.com/l/supercrt) — **0.1** — Recreates CRT display effects inside Fusion. Requires Resolve 17+ Free or Studio. **💰 Paid.** ❔ Not established.
- [SuperDelusion](https://akascape.gumroad.com/l/superdelusion) — **0.2** — Four psychedelic visual-effect modes with color, pattern and distortion controls. Requires Resolve 17+ Free or Studio. **💰 Paid.** ❔ Not established.
- [SuperLCD](https://akascape.gumroad.com/l/superlcd) — **0.1** — Simulates LCD pixel layouts, including RGB stripes and Pentile-style screen patterns. Requires Resolve 17+ Free or Studio. **💰 Paid.** ❔ Not established.
- [SuperMatrixRain](https://akascape.gumroad.com/l/supermatrixrain) — **0.1** — Generates animated code-rain graphics with 2D layers and a simulated 3D camera mode. Requires Resolve 18+ Free or Studio. **💰 Paid.** ❔ Not established.
- [SuperMesh](https://akascape.gumroad.com/l/supermesh) — **0.1** — Generates grid, wireframe and topographic-style image effects inside Fusion. Requires Resolve 17+ Free or Studio. **💰 Paid.** ❔ Not established.
- [SuperNTSC](https://akascape.gumroad.com/l/superntsc) — **0.1** — Simulates analog television signal effects inside Fusion. Requires Resolve 17+ Free or Studio. **💰 Paid.** ❔ Not established.
- [SuperPaperTear](https://akascape.gumroad.com/l/superpapertear) — **0.1** — Procedural paper-tear and cutout effects with edge fibers, texture, fold marks and shadows. Requires Resolve 17+ Free or Studio. **💰 Paid.** ❔ Not established.
- [SuperPrintFX](https://akascape.gumroad.com/l/superprintfx) — **0.2** — Print-style Fusion effects including halftone, duotone, guilloche and newspaper dithering. Requires Resolve 17+ Free or Studio. **💰 Paid.** ❔ Not established.
- [Upscaler Fuse](https://akascape.gumroad.com/l/upscaler) — **1.0** — Texture upscaling and sharpening Fuse based on AMD FSR and CAS algorithms. A trial is available; GPU support is not limited to AMD. Requires Resolve 17+; edition requirements should be checked. **💰 Paid; trial available.** ❔ Not established.
- [WaterMemory](https://akascape.gumroad.com/l/watermemory) — **0.1** — Creates experimental dissolving and flowing motion effects inside Fusion. Requires Resolve 17+ Free or Studio. **💰 Paid.** ❔ Not established.

Discovery credits: [cutbypham/awesome-davinci-resolve](https://github.com/cutbypham/awesome-davinci-resolve/tree/c13ca4bd839d7487bc00e46fdc1e3d036dd1f95e), [Greenysmac/awesome-davinci-resolve](https://github.com/Greenysmac/awesome-davinci-resolve/tree/6cfd3d5d99d9603b6d6e77536225b461df7ea45c), [hassaancode/Fx-Library](https://github.com/hassaancode/Fx-Library/tree/b2d0beea675ecd4d92727d51284604ba567135c6), [Akascape/PluginLibrary-Resolve](https://github.com/Akascape/PluginLibrary-Resolve/tree/d591d6d958025c60d8e7e8b4d51bc04374476652), [CommandPost/ResolveCafe](https://github.com/CommandPost/ResolveCafe/tree/61e0f8d1d3564a6f9a6ebb1d93be7c2bb0f843ad). Each entry records the relevant source file. Unknown release dates remain unknown; course editions and host requirements are not plugin versions.

## [v1.12](https://github.com/subtlesayak/open-resolve-list/releases/tag/v1.12) — 2026-09-07

### Added

Ten verified external additions, bringing the directory to **122 external destinations** and the combined catalogue to **347 entries** (225 GitHub repositories). Creator-stated compatibility was reviewed; the tools were not installed or runtime-tested. Unknown current versions and update dates remain unverified.

- [framechart](https://framechart.com/) — Renders animated bar, line, table and race charts from CSV data inside Resolve. OFX plugin for Resolve Free or Studio; the free tier includes all chart features with a watermark. **🆓 Watermarked free tier; 💰 License removes watermark.** 🪟 Windows · 🍎 macOS · 🐧 Linux.
- [AutoCut](https://www.autocut.com/en/) — Automates silence removal, captions, zooms and other editing tasks. The download page lists Resolve 18.6, 19, 20 and 21; check feature and subscription requirements before use. **💰 Paid plans; 14-day free trial.** 🪟 Windows · 🍎 macOS.
- [FireCut](https://firecut.ai/pricing/davinci-resolve/) — Free tools cover silence removal, multichannel audio splitting and marker management. Paid plans add captions and AI editing features. Supports Resolve Free; online AI, transcription and asset services require internet access. **🆓 Basic tools; 💰 Paid plans with 7-day trial.** 🪟 Windows · 🍎 macOS · 🐧 Linux.
- [Tagger for Resolve](https://tagger.mov/) — Adds AI keywords, descriptions and shot metadata to the Media Pool, plus local audio transcription. Requires Resolve Studio. Selected low-resolution frames are sent to an AI service for visual analysis; audio transcription runs locally. **🆓 First 20 files; 💰 One-time Pro license.** 🪟 Windows · 🍎 macOS.
- [CutMatch](https://cutpointlabs.com/cutmatch/) — Matches flattened reference sections to source footage and exports a CMX3600 conform EDL. Requires a reference cut-list EDL and manual match review; unmatched events are omitted. Creator lists a free Mac App Store Preview. **🆓 Preview; 📦 Full-product access not established.** 🍎 macOS.
- [CutDetect](https://cutpointlabs.com/cutdetect/) — Standalone hard-cut detection with visual review, manual adjustment and CMX3600 EDL export for conform workflows. Processes media locally. A versioned demonstration does not establish the latest downloadable build. **📦 Public listing; price/download access not established.** 🍎 macOS.
- [LUT Tuner](https://cutpointlabs.com/lut-tuner/) — Edits, previews, compares and resizes .cube LUTs, with export of tunable DCTL approximations for Resolve. DCTL output approximates the LUT; review the fit measurements before using it in a color pipeline. **📦 Public listing; price/download access not established.** 🍎 macOS.
- [Puppet Pin Tool](https://tangenten.gumroad.com/l/PuppetPinTool) — **1.2.2** — Mesh deformation and pin-based character animation with IK/FK rigs in Fusion. Requires Resolve 20+ Free or Studio, or Fusion Studio 20+. Layered PSD input requires Resolve Studio; separate image layers support the Free edition. **💰 Paid individual-seat license.** 🪟 Windows · 🍎 macOS · 🐧 Linux.
- [Flow Looper](https://tangenten.gumroad.com/l/FlowLooper) — **1.1.0** — Animates still images with spline-defined flow corridors and cross-faded loops for moving textures and backgrounds. Requires Resolve 20+ Free or Studio, or Fusion Studio 20+. **💰 Paid individual-seat license.** 🪟 Windows · 🍎 macOS · 🐧 Linux.
- [Palette Pal](https://tangenten.gumroad.com/l/PalettePal) — **1.0.0** — Fusion color-palette generator with harmonies, image extraction, shade ladders and RGB controls for connected nodes. Requires Resolve 21+ Free or Studio, or Fusion Studio 21+. **💰 Paid individual-seat license.** 🪟 Windows · 🍎 macOS · 🐧 Linux.

Discovery credit: [Greenysmac’s list](https://github.com/Greenysmac/awesome-davinci-resolve/blob/6cfd3d5d99d9603b6d6e77536225b461df7ea45c/README.md), followed by primary-source checks and related Tangenten listings. Descriptions were written from the creator sources.

## [v1.11](https://github.com/subtlesayak/open-resolve-list/releases/tag/v1.11) — 2026-09-06

### Added

Eight Blackmagic-site resources; 112 external destinations and 225 GitHub repositories. Product-family versions are distinguished from exact installer releases.

- [DaVinci Resolve — official downloads](https://www.blackmagicdesign.com/products/davinciresolve) — Official host downloads and edition overview. The page advertises Resolve 21 and includes Krokodove tools in its new-feature overview; this is a product-family version, not a verified latest patch or release date. **🆓 Free edition; 💰 Studio license.** 🪟 Windows · 🍎 macOS · 🐧 Linux.
- [Fusion Studio — official product](https://www.blackmagicdesign.com/products/fusion) — Standalone node-based compositing application. Official page advertises Fusion 21 and activation using a DaVinci Resolve license. Check the Support Center for exact builds and installation requirements. **💰 Licensed software.** ❔ Confirm OS and hardware for the selected installer.
- [DaVinci Resolve training and lesson files](https://www.blackmagicdesign.com/products/davinciresolve/training) — Official editing, color, Fairlight and Fusion training with downloadable practice media. The reviewed book collection includes Resolve 20 editions; the collection has no single software version. **🆓 Public videos, PDFs and lesson downloads.** 📖 Reference; lesson requirements vary.
- [Resolve and Fusion Support Center](https://www.blackmagicdesign.com/support/family/davinci-resolve-and-fusion) — Official destination for installers, manuals, support notes and release information. Dynamic download records did not render in this review, so no latest patch number or release date is claimed. **📦 Public support; download conditions vary.** 📖 Reference; select the correct OS download.
- [Fusion Fuse SDK guide and reference](https://documents.blackmagicdesign.com/UserManuals/Fusion_Fuse_SDK.pdf) — Official Fuse API guide and reference, dated June 2023 on its cover. Covers Lua-based Fuse development; a document edition is not the current Fusion application version. **🆓 Public PDF; original terms apply.** 📖 Reference.
- [Fairlight Sound Library and audio guide](https://documents.blackmagicdesign.com/UserManuals/DaVinciResolveFairlightAudioPost.pdf) — Official Resolve 20 audio guide explains downloading the Fairlight Sound Library from the Sound Library panel. Includes over 500 Foley sounds; project-use permission does not establish permission to redistribute the library. **🆓 Library for use in projects; original terms apply.** 📖 Reference; library installation requirements vary.
- [Blackmagic developer resources](https://www.blackmagicdesign.com/developer/products/capture-and-playback/overview) — Desktop Video SDK, capture/playback integration resources and links to developer support. Relevant to DeckLink and UltraStudio workflows; this SDK is separate from the Resolve scripting API. **📦 Public SDK resources; hardware and license terms apply.** 📖 Reference.
- [Creating Scripts for DaVinci Resolve — examples thread](https://forum.blackmagicdesign.com/viewtopic.php?t=175315) — Community examples for timeline, Media Pool and marker automation. Individual posts can contain API limitations and destructive changes, such as losing marker keywords; review each script before running. Forum hosting is not BMD endorsement. **📦 Public examples; per-author terms apply.** 📖 Reference; snippet requirements vary.

## [v1.10](https://github.com/subtlesayak/open-resolve-list/releases/tag/v1.10) — 2026-09-06

### Added

- **32 external resources**, bringing the external directory to **104**. Includes 19 individual Reactor packages; the GitHub catalogue remains at 225 repositories.

- [DaVinci TTS](https://ko-fi.com/s/9e769243b5) — Generates speech from timeline text or subtitles and imports audio into the Media Pool. Supports Microsoft, MiniMax and OpenAI voices; external provider terms and costs apply. Store price and availability did not render reliably. **📦 Public listing; price/download access not established.** ❔ Not established.
- [DaVinci Image AI](https://ko-fi.com/s/b36e40dd54) — Integrates Google Nano Banana image generation and editing into Resolve. Requires an external AI service; store price, edition requirements and availability were not established. **📦 Public listing; price/download access not established.** ❔ Not established.
- [DaVinci Sub Translator](https://ko-fi.com/s/706feb3730) — Translates subtitle tracks through online translation or LLM services and imports translated subtitles into a timeline track. Provider costs may apply; store availability was not established. **📦 Public listing; price/download access not established.** ❔ Not established.
- [DaVinci Sub Tool (Edit & Translate)](https://ko-fi.com/s/5e9dcdeae5) — Batch subtitle editing, search/replace and online translation. Listed separately from Sub Translator by the creator; overlap or upgrade entitlement is not established. Provider costs may apply. **📦 Public listing; price/download access not established.** ❔ Not established.
- [Just Highlighter Plus](https://ko-fi.com/s/cb7b432737) — Animated highlighting for text and animated lines in Resolve. Indexed creator listing establishes its purpose; direct retrieval was blocked and current price is unknown. **📦 Public listing; price/download access not established.** ❔ Not established.
- [Outline plugin](https://ko-fi.com/s/6a120fb931) — Adds outlines to images, clips and transitions in Resolve. Indexed creator listing; current price, host requirements and update history are not established. **📦 Public listing; price/download access not established.** ❔ Not established.
- [Calver Glow V2 Lite](https://www.patreon.com/calverschool/posts/calver-glow-v2-123021297) — Glow effect with curve-controlled threshold and look, distributed as a DRFX for Resolve and Fusion. Public Lite download link is present; the full edition is separate. **🆓 Public Lite download; separate full edition.** ❔ Not established.
- [Free Analog Counter](https://www.patreon.com/ablackbirdcalledsue/posts/free-analog-for-98697066) — Animated analog-counter Fusion composition. Creator explicitly shares a free template; current host/edition compatibility is not specified. **🆓 Free template.** ❔ Not established.
- [Nintendo Direct Graphics Pack](https://www.patreon.com/CatharsisYT/posts/catharsis-direct-119187139) — Bumper, lower-third and transition assets with three editable Fusion compositions. Creator calls the pack free/public but has not confirmed Resolve Free compatibility. **🆓 Free public pack.** ❔ Not established.
- [Eric’s Keyframes](https://www.patreon.com/posts/mograph-tools-26571904) — Fusion motion-graphics macro supplied as a .setting attachment with tutorials. Legacy 2019 post; current host compatibility and download entitlement are not established. **📦 Public post; attachment access not tested.** ❔ Not established.
- [Cheetah Video Proxy Generator](https://fractale.itch.io/cheetah-video-proxy-generator) — Creates H.264/H.265, DNxHR and ProRes proxies for Resolve, including portrait-aware sizing. macOS requires a separate FFmpeg installation. Windows is also distributed through Microsoft Store. **📦 Public download; store terms may differ.** 🪟 Windows · 🍎 macOS.
- [YouTube Prep Tool](https://ravinmaddhatter.itch.io/youtube-prep-tool) — Prepares gameplay edits using audio-volume cuts, description templates and subtitle transcription. Marked in development; the download points to an external GitHub release and was not followed. **💰 Name your own price.** ❔ Not established.
- [spektrafilm OFX](https://spektrafilm.114c.de/) — Beta spectral film-emulation OFX with negative, print and scan stages. Official install instructions require Resolve Studio; possible macOS Free behavior is unconfirmed. Linux packaging information differs between the site and repository instructions. **🆓 Free beta.** 🪟 Windows · 🍎 macOS · 🐧 Linux.
- [ExponentialGlow](https://gitlab.com/WeSuckLess/Reactor/-/blob/master/Atoms/com.StefanIhringer.ExponentialGlow/com.StefanIhringer.ExponentialGlow.atom) — Exponential-falloff glow macro designed for linear-gamma floating-point imagery. Author recommends float32 to avoid banding in strong glows. **📦 Public Reactor package; check package license.** ❔ Not established.
- [XfChroma Fuse](https://gitlab.com/WeSuckLess/Reactor/-/blob/master/Atoms/com.StefanIhringer.XfChroma/com.StefanIhringer.XfChroma.atom) — Color-separated transformation Fuse for chromatic-aberration effects. **📦 Public Reactor package; check package license.** ❔ Not established.
- [Mug Advanced Halftone](https://gitlab.com/WeSuckLess/Reactor/-/blob/master/Atoms/com.muglalb.mug-advanced-halftone/com.muglalb.mug-advanced-halftone.atom) — Halftone generator for Resolve and Fusion with grid/dot controls, jitter and RGB offsets. Includes Edit-page effects and Fusion integration; manifest states MIT licensing. **📦 Public Reactor package; check package license.** ❔ Not established.
- [displace plus plus](https://gitlab.com/WeSuckLess/Reactor/-/blob/master/Atoms/com.pureandapplied.stibs_fuses.displaceplusplus/com.pureandapplied.stibs_fuses.displaceplusplus.atom) — GPU displacement Fuse with XY, angle/radius, rotation and image-gradient modes, plus edge-overflow controls. **📦 Public Reactor package; check package license.** ❔ Not established.
- [ColorLabels](https://gitlab.com/WeSuckLess/Reactor/-/blob/master/Atoms/com.AlbertoGZ.ColorLabels/com.AlbertoGZ.ColorLabels.atom) — Assigns node tile/text colors using palettes. Python script for Fusion; current Resolve edition requirements are unverified. **📦 Public Reactor package; check package license.** ❔ Not established.
- [ReloadLoaders](https://gitlab.com/WeSuckLess/Reactor/-/blob/master/Atoms/com.AlbertoGZ.ReloadLoaders/com.AlbertoGZ.ReloadLoaders.atom) — Refreshes all or selected Fusion Loader nodes by rereading their clip paths. Python and current host compatibility must be checked. **📦 Public Reactor package; check package license.** ❔ Not established.
- [Attribute Spreadsheet](https://gitlab.com/WeSuckLess/Reactor/-/blob/master/Atoms/com.AlexBogomolov.AttributeSpreadsheet/com.AlexBogomolov.AttributeSpreadsheet.atom) — Edits and links multiple Fusion node inputs in a spreadsheet. Requires Fusion/Resolve 18, Python 3.8+ and PySide6. Avoid circular expression links: the author documents a crash. **🆓 MIT.** ❔ Not established.
- [FrameTools CapCut Caption Pack](https://gitlab.com/WeSuckLess/Reactor/-/blob/master/Atoms/com.FrameTools.CapCutCaptions/com.FrameTools.CapCutCaptions.atom) — Eight animated Edit-page caption/title templates built from standard Fusion nodes. Manifest explicitly supports Resolve Free; bundled fonts have separate licenses. **🆓 Free templates.** ❔ Not established.
- [Flow Character Rigger](https://gitlab.com/WeSuckLess/Reactor/-/blob/master/Atoms/com.FusionPixelStudios.FlowCharacterRigger/com.FusionPixelStudios.FlowCharacterRigger.atom) — Rigging macro for separately layered 2D character parts, with joint positions and body-part angles. Requires prepared character layers. **📦 Public Reactor package; check package license.** ❔ Not established.
- [Gradient Match](https://gitlab.com/WeSuckLess/Reactor/-/blob/master/Atoms/com.GregoryChalenko.GradientMatch/com.GregoryChalenko.GradientMatch.atom) — Builds a procedural gradient from a reference image. Legacy Fusion macro; modern host compatibility has not been established. **📦 Public Reactor package; check package license.** ❔ Not established.
- [Despiller Plus](https://gitlab.com/WeSuckLess/Reactor/-/blob/master/Atoms/com.JacobDanell.DeSpillerPlus/com.JacobDanell.DeSpillerPlus.atom) — Removes color spill, restores luminance and recolors spill areas using a background image. Manifest states Resolve/Fusion 16 to 20+. **📦 Public Reactor package; check package license.** ❔ Not established.
- [Oidn Denoiser](https://gitlab.com/WeSuckLess/Reactor/-/blob/master/Atoms/com.JacobDanell.OidnDenoiser/com.JacobDanell.OidnDenoiser.atom) — Denoises ray-traced renders using beauty, albedo and normal passes. This legacy package embeds OIDN 1.2 and requires an SSE4.1-capable CPU; no Apple Silicon-native claim. **📦 Public Reactor package; check package license.** 🪟 Windows · 🍎 macOS (legacy packages).
- [FastExpoGlow](https://gitlab.com/WeSuckLess/Reactor/-/blob/master/Atoms/com.Millolab.FastExpoGlow/com.Millolab.FastExpoGlow.atom) — Fusion glow macro with Fibonacci mode, glow mask/output and highlight rolloff. Manifest discusses Fusion 16 optimization. **📦 Public Reactor package; check package license.** ❔ Not established.
- [SkinCorrector](https://gitlab.com/WeSuckLess/Reactor/-/blob/master/Atoms/com.Millolab.SkinCorrector/com.Millolab.SkinCorrector.atom) — Frequency-separation macro for skin retouching and beauty work in Fusion. **📦 Public Reactor package; check package license.** ❔ Not established.
- [VolumeHaze](https://gitlab.com/WeSuckLess/Reactor/-/blob/master/Atoms/com.Millolab.VolumeHaze/com.Millolab.VolumeHaze.atom) — Compositing macro that spills background light over foreground elements in atmospheric scenes. **📦 Public Reactor package; check package license.** ❔ Not established.
- [FastLightWrap](https://gitlab.com/WeSuckLess/Reactor/-/blob/master/Atoms/com.MuseVFX.FastLightWrap/com.MuseVFX.FastLightWrap.atom) — Legacy Fusion light-wrap macro. Current Resolve compatibility is not established. **📦 Public Reactor package; check package license.** ❔ Not established.
- [Fringe Fighter Turbo](https://gitlab.com/WeSuckLess/Reactor/-/blob/master/Atoms/com.MuseVFX.FringeFighterTurbo/com.MuseVFX.FringeFighterTurbo.atom) — Emulates a Disjoint Over composite to address edge artifacts when combining smoke and rendered holdout geometry. **📦 Public Reactor package; check package license.** ❔ Not established.
- [Suck Less Audio](https://gitlab.com/WeSuckLess/Reactor/-/blob/master/Atoms/com.PieterVanHoute.SuckLessAudio/com.PieterVanHoute.SuckLessAudio.atom) — Drives numeric and point parameters from WAV audio. Requires Microsoft WAV signed 16-bit PCM; other audio formats are not interchangeable. **📦 Public Reactor package; check package license.** ❔ Not established.
- [ReadEXR Ultra](https://gitlab.com/WeSuckLess/Reactor/-/blob/master/Atoms/com.wesuckless.ReadEXRUltra/com.wesuckless.ReadEXRUltra.atom) — EXR-reading Fuse with scriptable filename input and optional Vonk text input. The author explicitly describes it as pre-alpha. **📦 Public Reactor package; check package license.** ❔ Not established.

## [v1.8](https://github.com/subtlesayak/open-resolve-list/releases/tag/v1.8) — 2026-09-06

### Added

- **40 external resources**, bringing the external directory to **72**.
- Resolved earlier leads for SuperVHS, Dehancer, and Colourlab AI. The 225-repository GitHub catalogue is unchanged.

- [BlockGlitch](https://akascape.gumroad.com/l/blockglitch) — Block-glitch Fuse for Resolve 17+ Free or Studio. The creator explicitly offers a free download; the amount field can show a suggested donation. **🆓 Free; store download.** ❔ Not established.
- [SuperGlitch](https://akascape.gumroad.com/l/superglitch) — Glitch-effect Fuse for Resolve 17+ Free or Studio. The creator explicitly offers a free download; check the selected amount at checkout. **🆓 Free; store download.** ❔ Not established.
- [SuperModulation](https://akascape.gumroad.com/l/supermodulation) — Frequency-modulation Fuse. V1 is free; V2+ adds controls including colored modulation and direction. Supports Resolve Free and Studio. **💰 Free edition / paid full edition.** ❔ Not established.
- [SuperPixelSort](https://akascape.gumroad.com/l/superpixelsort) — Pixel-sorting Fuse with displacement and rank modes. Free edition has fewer features; Resolve 17+ Free or Studio. **💰 Free edition / paid full edition.** ❔ Not established.
- [SuperPolygons](https://akascape.gumroad.com/l/super-polygons-beta) — Low-poly, triangulation, Voronoi, and tile effects inside Fusion. Resolve 17+ Free or Studio; suggested donations are optional. **🆓 Free; store download.** ❔ Not established.
- [SuperSlitScanner](https://akascape.gumroad.com/l/superslitscanner) — Slit-scan Fuse with wave, stretch, time-warp, and modulation modes. Resolve 17+ Free or Studio. **💳 Paid.** ❔ Not established.
- [SuperTrails](https://akascape.gumroad.com/l/supertrails) — Ghost-trail mode is free; the full edition adds trail modes. Resolve 17+ Free or Studio. **💰 Free edition / paid full edition.** ❔ Not established.
- [SuperVHS](https://akascape.gumroad.com/l/supervhs) — VHS-style bloom, distortion, and color damage inside Fusion. Resolve 17+ Free or Studio. Previously unresolved wiki lead, now supported by its indexed creator listing. **💳 Paid.** ❔ Not established.
- [SupaScale](https://akascape.gumroad.com/l/supascale) — AI upscaling/restoration Fuse with multiple models. Resolve 19+ Free or Studio. Trial includes a limited model; test compatibility before purchase. **💳 Paid full edition; free trial.** 🪟 Windows · 🍎 macOS · 🐧 Linux.
- [BlobTrackingFuse](https://akascape.gumroad.com/l/blobtracker) — Motion-responsive lines, rectangles, and text effects. Resolve 17+ Free or Studio. Creator warns that AMD devices may not work properly. **💳 Paid.** ❔ Not established.
- [Easier Ease](https://stirlingsupply.co/products/easier-ease) — Applies easing to position, scale, and rotation keyframes. Requires Resolve 19.1+. A separate paid Pro edition exists. **🆓 Free; store download.** ❔ Not established.
- [Edit Page Masks](https://stirlingsupply.co/products/edit-page-masks) — Drag-and-drop Edit-page masks with outline and shape controls. Current listing does not establish a minimum version or OS matrix. **🆓 Free; store download.** ❔ Not established.
- [Proto V3](https://stirlingsupply.co/products/proto-v3) — Distortion and glow effects with presets. Current release requires Resolve 20. **💳 Paid.** ❔ Not established.
- [TextBox+](https://stirlingsupply.co/products/textbox) — Animated text-box preset for Resolve. Consult current installation requirements; no OS matrix was established. **💳 Paid.** ❔ Not established.
- [mTransition Movie DVR](https://www.motionvfx.com/store,mtransition-movie-dvr,p4005.html) — Cinema-inspired transition pack. Desktop requires Resolve 18.1.2+; vendor also labels the DVR edition iPad-compatible. Select the DVR product. **💳 Paid.** 🪟 Windows · 🍎 macOS · 📱 iPadOS.
- [mTitle Refined DVR](https://www.motionvfx.com/store,mtitle-refined-dvr,p4849.html) — Animated typography pack. Desktop requires Resolve 19.1, 16 GB RAM and 4 GB VRAM; vendor recommends 32/8 GB for 4K and lists iPad compatibility. **💳 Paid.** 🪟 Windows · 🍎 macOS · 📱 iPadOS.
- [Amalgam](https://aescripts.com/amalgam/) — Frequency-based image blending OFX; compatibility lists Resolve 16–21. Mac support is evidenced by the release notes. The separate Premiere transition feature is not a Resolve guarantee. **💳 Paid; trial available.** 🍎 macOS confirmed; other OS unverified.
- [AE Fusion 3D Bridge](https://aescripts.com/ae-fusion-3d-bridge/) — Transfers supported 3D layouts, cameras, and baked animation between After Effects and Fusion/Resolve. Does not embed media or reproduce the entire rendered appearance. **💳 Paid; trial available.** 🪟 Windows · 🍎 macOS.
- [Blender to Resolve Bridge](https://superhivemarket.com/products/blender-to-resolve-bridge) — Blender render handoff with bins, timeline settings, and color transforms. Windows 10/11, Blender 4.2+, Resolve 19. Studio auto-push needs Python 3.11/3.12; Free uses a browser workflow. **💳 Paid; time-limited updates/support.** 🪟 Windows.
- [BlenderEXR](https://superhivemarket.com/products/blenderexr) — Installs Blender OCIO configuration and a Fusion EXR/pass template. Windows 10/11 or Apple Silicon Mac; Resolve 19–21. Intel Mac support is not established. **💳 Paid.** 🪟 Windows · 🍎 macOS.
- [Pipeline Studio Manager](https://superhivemarket.com/products/pipeline-studio-manager) — Blender production-management add-on with structured Resolve handoff packages. A pipeline companion, not an in-Resolve plugin. Listing specifies Blender 4.0–5.2; live collaboration is beta. **💳 Paid.** ❔ Not established.
- [VideoRemap](https://valuef.itch.io/videoremap) — Remaps footage from Resolume Advanced Output XML inside Resolve Free or Studio. Windows 10+ x86_64 and NVIDIA CUDA required; ARM unsupported. Resolume need not be installed. **💳 Paid; patterned-output demo.** 🪟 Windows.
- [Jumper](https://getjumper.io/) — Local visual and spoken-content search for editors, with Resolve integration. Vendor states processing stays on device. Confirm current host/version requirements for the chosen installer. **💳 Commercial; free trial.** 🪟 Windows · 🍎 macOS.
- [Audio Visualiser Plugin](https://sh4rkk.com/visualiser-plugin) — Audio-reactive Fusion toolkit and Edit-page visualizers. Supports Resolve 19.1–21 Free and Studio. Uses the supplied audio-converter workflow; current creator site supersedes the Ko-fi listing. **💰 Free edition / paid full edition.** ❔ Not established.
- [Mixkit Resolve templates](https://mixkit.co/free-davinci-resolve-templates/) — Titles, callouts, lower thirds, transitions, and social templates. FAQ says designed for Resolve 16; newer-version compatibility needs checking per template. **🆓 Free under Mixkit License; no signup.** ❔ Not established.
- [Motion Array free Resolve templates](https://motionarray.com/davinci-resolve-templates/free/) — Resolve-filtered titles, logos, promos, and other templates. Use the software-version filter and inspect each item’s requirements and download/license conditions. **🆓 Free selection; broader catalogue has paid plans.** ❔ Not established.
- [Envato Resolve templates](https://elements.envato.com/video-templates/compatible-with-davinci-resolve) — Resolve-specific template marketplace. Check item-level version, plugin, font, and media requirements; preview footage/music may be excluded. **💳 Subscription catalogue.** ❔ Not established.
- [Editors Lab](https://editorslab.store/) — Community discovery hub for Resolve macros, Fuses, presets, and tutorials. Follow original creator listings for licenses and compatibility; its entries overlap other resources here. **📂 Public directory; verify creator terms.** ❔ Not established.
- [Sony S-Log3 Cine Film Emulation PowerGrade](https://toolandkits.gumroad.com/l/wfczb) — Node-based film-inspired starting point for Sony S-Log3 / S-Gamut3.Cine. Built for Resolve Free with its included film LUTs; not an exact film-stock reproduction. **🆓 Free; store download.** ❔ Not established.
- [C.R.A.F.T. PowerGrade](https://nightowlstories.gumroad.com/l/craft-powergrade) — Kodak/Fuji PowerGrade variants with a setup guide. Preconfigured for Sony S-Log3; input CST can be changed. Free/Studio compatible; texture is a placeholder. **🆓 Free early access; mailing-list enrollment.** ❔ Not established.
- [PowerGrade Library](https://yesjmo.gumroad.com/l/powergradelibrary) — Modular grading library, signature looks, and guides. Resolve 19+ Free or Studio; designed for DaVinci Wide Gamut with Rec.709 output. **💳 Paid.** ❔ Not established.
- [Cine16](https://openiso.sellfy.store/p/film-emulation-powergrade/) — 16 mm-inspired color PowerGrade with tutorial and test clips. All features require Resolve Studio. **💳 Paid.** ❔ Not established.
- [Timeless](https://openiso.sellfy.store/p/timeless-film-emulation-powergrade/) — Black-and-white PowerGrade with tutorial and test clips. All features require Resolve Studio. Distinct from similarly named products by other creators. **💳 Paid.** ❔ Not established.
- [TJF PowerGrade](https://thejakefisher.sellfy.store/p/tjf-powergrade/) — Modular film-inspired grade with tutorial. Free Resolve is supported with noise reduction and grain disabled; Studio enables those features. **💳 Paid.** ❔ Not established.
- [MB+NP PowerGrade](https://mark-bone.sellfy.store/p/power-grade-mbnp/) — Resolve PowerGrade, LUT suite, and grading masterclass with multiple camera color-space workflows. Current listing does not establish Free/Studio or OS requirements. **💳 Paid.** ❔ Not established.
- [DELUTS Universe DCTLs](https://jamesmiller.sellfy.store/p/davinci-resolve-studio-dctl/) — Studio DCTL collection for color, lens effects, film texture, and utilities. Installation paths cover three OSes; test the demo for GPU compatibility. The listed minimum-version text is ambiguous. **💳 Paid; demo sets available.** 🪟 Windows · 🍎 macOS · 🐧 Linux.
- [Dehancer Pro](https://www.dehancer.com/shop/davinci_resolve/pro) — Film-emulation OFX with grain, halation, bloom, and color-pipeline controls. Current page lists all three OSes; displayed Mac requirements are macOS 13+, Metal GPU, Resolve 19+. **💳 Commercial; trial offered.** 🪟 Windows · 🍎 macOS · 🐧 Linux.
- [Colourlab AI for Resolve](https://colourlab.ai/colourlab-ai-for-davinci-resolve/) — Reference matching through a Resolve plugin and desktop app. Official page specifies Resolve 18–20, including Free. Pro adds LookDesigner and GrainLab; newer-host support needs confirmation. **💳 Subscription plans.** 🪟 Windows · 🍎 macOS.
- [Nx LiquidGlass](https://ko-fi.com/s/8d429085e2) — Refraction and magnification DCTL. Requires Resolve Studio 19+; creator lists Metal, CUDA, and OpenCL support. Ko-fi listing points to the creator’s website download. **🆓 Free; store download.** 🪟 Windows · 🍎 macOS · 🐧 Linux.
- [Ravengrade tools](https://ravengrade.com/) — Collection of Resolve film-look, contrast, subtractive-color tools, and LUTs. Check each product’s Studio, GPU, and version requirements; collection membership does not establish shared compatibility. **💳 Paid perpetual licenses or subscription.** ❔ Not established.

## [v1.5](https://github.com/subtlesayak/open-resolve-list/releases/tag/v1.5) — 2026-09-06

### Added

- **21 external resources**, bringing the external directory to **32**; GitHub catalogue stays at **225 repositories**.

- [MONONODES](https://mononodes.com/dctl-and-more/) — DCTL collection and technical reference; free examples include Middle Gray, Border, and Color Gradient Test Ramps. Confirm each tool's edition and GPU requirements. **Mixed; free tools and demos alongside commercial tools.** ❔ Per tool.
- [CinePrint35](https://www.tombolles.net/cineprint35) — Film-emulation PowerGrades with native Resolve nodes. Free Resolve can use the grades with the Studio-only Grain node disabled. The supplied CinePrint16 URL redirects here. **Paid PowerGrades; separate LUT offering.** 🪟 Windows · 🍎 macOS.
- [Basic Node Tree](https://www.veresdenialex.com/product-page/davinci-resolve-basic-node-tree) — Reusable fixed grading node tree imported through the PowerGrades gallery. The product page does not establish an OS support matrix. **Free; store download.** ❔ Unverified.
- [CineMatch](https://www.filmconvert.com/plugin/cinematch) — Camera-profile matching with exposure, white balance, and LUT generation. FilmConvert lists Resolve support; select its Resolve download rather than another host's package. **Paid; watermarked trial.** ❔ Confirm current installer.
- [FilmConvert tools](https://www.filmconvert.com/) — Nitrate film emulation, Hazy diffusion, and Halation, with Resolve integrations. Product and host licenses differ; this collection does not establish every product's OS support. **Commercial products; trials available.** ❔ Per product.
- [Filmbox Pro](https://videovillage.com/filmbox/) — Film-emulation plugin for Resolve and other hosts. Current vendor documentation lists all three desktop OSes, superseding the wiki's older macOS-only description. Edition and activation terms differ. **Paid; 14-day trial listed.** 🪟 Windows · 🍎 macOS · 🐧 Linux.
- [Gaussian Splatting for DaVinci Resolve](https://aescripts.com/gaussian-splatting-for-davinci-resolve/) — Import, manipulate, and GPU-render Gaussian-splat PLY scenes, including depth output. Product compatibility lists Resolve 18–21; OS requirements were not established in the retrieved page. **Commercial licensed plugin; check current offer.** ❔ Unverified.
- [WippTemplates EditorCollection](https://wipptemplates.com/products/editorcollection) — Editing and animation toolkit for Resolve Free and Studio; current product page lists Resolve 20 and 21. Individual effects can carry a rendering-performance cost. **Paid collection.** ❔ Unverified.
- [Boris FX Sapphire](https://borisfx.com/products/sapphire/) — VFX and transition suite with documented Resolve and Fusion Studio OFX support. Check host, GPU, and Linux-distribution requirements for the selected release. **Paid; trial available.** 🪟 Windows · 🍎 macOS · 🐧 Linux.
- [Boris FX SynthEyes](https://borisfx.com/products/syntheyes/) — Camera/object tracking and matchmoving with Fusion/Resolve scene export. This is a standalone pipeline companion. Linux documentation specifies RHEL 8+ or compatible x86_64 distributions. **Commercial standalone tool.** 🪟 Windows · 🍎 macOS · 🐧 Linux.
- [Neat Video](https://www.neatvideo.com/) — Noise and flicker reduction with documented Resolve support. Select the matching host/version package and verify its OS/GPU requirements. **Commercial plugin.** ❔ Confirm Resolve edition.
- [RE:Vision Effects for Resolve](https://revisionfx.com/products/for/resolve/) — Resolve-specific product directory covering Twixtor retiming, ReelSmart Motion Blur, DEFlicker, DE:Noise, and other effects. Compatibility and licensing vary by product. **Commercial products and bundles.** ❔ Per product.
- [Digital Anarchy Resolve tools](https://digitalanarchy.com/) — Resolve/OFX downloads are listed for Beauty Box Video, Flicker Free, Samurai Sharpen, and Data Storyteller. Do not assume the vendor's AE/FCP-only or free products also support Resolve. **Commercial products; separate free products exist.** ❔ Per product.
- [Filmworkz OFX DVO](https://filmworkz.com/ofx/) — Restoration and correction plugin pack for Resolve, Mistika, and Scratch. Current vendor page documents desktop OS support and the updated Performance Pack with DVO Despeckle. **Commercial; subscription options.** 🪟 Windows · 🍎 macOS · 🐧 Linux.
- [End Boost](https://alexaudiobutler.com/) — Automatic audio mixing, denoising, and loudness mastering. The Alex Audio Butler website now presents End Boost as a standalone application usable with Resolve workflows. **Paid standalone app.** 🪟 Windows · 🍎 macOS.
- [Auburn Sounds Renegate](https://www.auburnsounds.com/products/Renegate.html) — Audio gate with VST/AU and other builds. Icons describe available plugin builds; Linux availability does not establish native Fairlight Linux hosting compatibility. **Free edition; paid full edition.** 🪟 Windows · 🍎 macOS · 🐧 Linux.
- [TBProAudio dpMeter](https://www.tbproaudio.de/products/dpmeter) — Multichannel audio metering with VST/VST3/AU builds; macOS Intel and ARM downloads are listed. Choose a 64-bit format supported by the installed Resolve host. **Free.** 🪟 Windows · 🍎 macOS.
- [Valhalla Supermassive](https://valhalladsp.com/shop/reverb/valhalla-supermassive/) — Reverb and delay effect with official Windows and native Intel/Apple Silicon Mac builds. Resolve host compatibility still depends on plugin format and host version. **Free.** 🪟 Windows · 🍎 macOS.
- [Simon Says for Resolve](https://www.simonsaysai.com/blackmagic-davinci-resolve-extension) — Transcription, speaker-colored markers, captions, and translated subtitles. Retrieved download instructions name Resolve 16–18 on Mac and Studio 17–18 on Windows; newer-version support needs confirmation. **Service pricing; introductory credit listed.** 🪟 Windows · 🍎 macOS.
- [SNS ShareBrowser integration](https://www.studionetworksolutions.com/sns-unveils-sharebrowser-workflow-integration-plugin-for-davinci-resolve/) — Media search, preview, tagging, and import through ShareBrowser. Vendor announcement specifies EVO users and Resolve Studio 17+; the integration is not a standalone free MAM service. **Included with paid EVO infrastructure.** ❔ Confirm deployment.
- [EditShare FLOW panel](https://editshare.com/editshares-flow-panel-for-davinci-resolve-studio-creates-gateway-to-wider-media-ecosystem-and-remote-proxy-editing/) — FLOW asset/metadata access, proxy switching, and review workflows inside Resolve Studio. The checked announcement targets FLOW 2021 and Resolve 17; current deployment compatibility remains unverified. **Enterprise product; confirm current licensing.** ❔ Confirm deployment.


## [v1.4](https://github.com/subtlesayak/open-resolve-list/releases/tag/v1.4) — 2026-09-06

### Added

- **95 repositories**, bringing the catalogue to **225**, following broad GitHub, web, developer-site, and community-link discovery.

#### 🎨 Color / DCTL

- [50asa/shitsukan-diffusion-kit](https://github.com/50asa/shitsukan-diffusion-kit) — Shitsukan multi-tap optical diffusion DCTL kit. Requires Resolve Studio and a scene-linear, four-tap blur node setup. **Free; MIT stated upstream.** Windows, macOS, Linux. [Source](https://github.com/50asa/shitsukan-diffusion-kit#readme).
- [bobtronic73/free-DCTL](https://github.com/bobtronic73/free-DCTL) — 3x3 color-matrix and inverse-matrix DCTLs with a reusable color-math header. **Free.** Unverified: OS support not established by the reviewed documentation. [Source](https://github.com/bobtronic73/free-DCTL#readme).
- [ciqueira/ColorEqualizer](https://github.com/ciqueira/ColorEqualizer) — Ten-band hue, saturation, and brightness OpenFX equalizer inspired by darktable. Requires a free GitHub-linked activation key through MCNexus. **Free; source-available, activation required.** Windows, macOS: Windows x64 and macOS Intel/Apple Silicon documented. [Source](https://github.com/ciqueira/ColorEqualizer#readme).
- [geoffsmithBK/primera-suite](https://github.com/geoffsmithBK/primera-suite) — Primera grading suite for exposure, contrast, hue, split toning, and skin adjustments. Resolve Studio; follow the color-managed input requirements. **Free.** Unverified: OS support not established by the reviewed documentation. [Source](https://github.com/geoffsmithBK/primera-suite#readme).
- [helios1138/filmeon](https://github.com/helios1138/filmeon) — Filmeon color-negative inversion DCTL for linear scans. Original DCTL workflow has been superseded by the developer's standalone web application. **Public.** Windows, macOS: DCTL installation documented; use non-color-managed linear scan input. [Source](https://github.com/helios1138/filmeon#readme).
- [JuanPabloZambrano/DCTL](https://github.com/JuanPabloZambrano/DCTL) — Creative and technical DCTLs and Fusion Fuses, including the 2499 display rendering transform. **Public.** Windows, macOS: Installation paths documented; individual tools have separate requirements. [Source](https://github.com/JuanPabloZambrano/DCTL#readme).
- [KaurHendrikson/DaVinci-Resolve-DCTLs](https://github.com/KaurHendrikson/DaVinci-Resolve-DCTLs) — DCTL boilerplates, reusable code snippets, example effects, and camera/intermediate transfer functions. **Free.** Windows, macOS, Linux. [Source](https://github.com/KaurHendrikson/DaVinci-Resolve-DCTLs#readme).
- [LCS-VSP/LCS-DCTLs](https://github.com/LCS-VSP/LCS-DCTLs) — Creative color-science DCTL collection shared by LCS-VSP. Consult individual tools for working-space requirements. **Public.** Unverified: OS support not established by the reviewed documentation. [Source](https://github.com/LCS-VSP/LCS-DCTLs#readme).
- [Lo1s-pgn/Simple-LUT-Generator](https://github.com/Lo1s-pgn/Simple-LUT-Generator) — OpenFX pair for generating a color grid and exporting sampled LUTs. LUTs cannot faithfully capture spatial or temporal effects. **Free.** Windows, macOS: Windows and macOS 11+ universal builds. [Source](https://github.com/Lo1s-pgn/Simple-LUT-Generator#readme).
- [MoazElgabry/ME_OpenDRT-OFX](https://github.com/MoazElgabry/ME_OpenDRT-OFX) — OpenDRT 1.1 port to OpenFX with UI controls and presets. **Free.** Windows, macOS, Linux: GPU backend varies by OS; macOS Intel and Apple Silicon documented. [Source](https://github.com/MoazElgabry/ME_OpenDRT-OFX#readme).
- [nikita-petrovich/np-public-dctl](https://github.com/nikita-petrovich/np-public-dctl) — Experimental Lazy Bleach, Lazy Grain, and saturation DCTLs. Resolve Studio 19.1+; proof-of-concept tools. **Free.** Windows, macOS, Linux: NVIDIA and Apple Silicon documented; other GPUs are untested. [Source](https://github.com/nikita-petrovich/np-public-dctl#readme).
- [OwenYou/DavinciResolveDCTL_ChromaticAdaptation](https://github.com/OwenYou/DavinciResolveDCTL_ChromaticAdaptation) — Chromatic-adaptation DCTL. Upstream testing covers Resolve 15; current-version compatibility unverified. **Free.** Unverified: OS support not established by the reviewed documentation. [Source](https://github.com/OwenYou/DavinciResolveDCTL_ChromaticAdaptation#readme).
- [OwenYou/DavinciResolveDCTL_HKEstimation](https://github.com/OwenYou/DavinciResolveDCTL_HKEstimation) — Helmholtz-Kohlrausch effect estimation and compensation using four methods. Requires ACES2065-1 AP0/linear input; documented for Resolve 17. **Free.** Unverified: OS support not established by the reviewed documentation. [Source](https://github.com/OwenYou/DavinciResolveDCTL_HKEstimation#readme).
- [OwenYou/DavinciResolveDCTL_RemoveColorMask](https://github.com/OwenYou/DavinciResolveDCTL_RemoveColorMask) — Interactive film color-mask removal DCTL. Upstream testing covers Resolve 15; current-version compatibility unverified. **Free.** Unverified: OS support not established by the reviewed documentation. [Source](https://github.com/OwenYou/DavinciResolveDCTL_RemoveColorMask#readme).
- [ra100/dctl-utils](https://github.com/ra100/dctl-utils) — Skin-tone indicator DCTL with hue, saturation, and luminance tolerances. **Free.** Unverified: OS support not established by the reviewed documentation. [Source](https://github.com/ra100/dctl-utils#readme).

#### ✨ Fusion / VFX

- [andrewbry/DasGrainFusion](https://github.com/andrewbry/DasGrainFusion) — Experimental Fusion port of DasGrain. Incomplete features and known analysis/Lua issues remain. **Free.** Unverified: OS support not established by the reviewed documentation. [Source](https://github.com/andrewbry/DasGrainFusion#readme).
- [brunocbreis/SplitScreener](https://github.com/brunocbreis/SplitScreener) — SplitScreener layout generator producing Fusion compositions for split-screen grids; distinct from its in-composition script version. **Public.** Unverified: OS support not established by the reviewed documentation. [Source](https://github.com/brunocbreis/SplitScreener#readme).
- [brunocbreis/SS-CompScript](https://github.com/brunocbreis/SS-CompScript) — In-composition SplitScreener interface for arranging Fusion split-screen layouts. Beta documentation targets Resolve/Fusion 18. **Public.** Windows, macOS. [Source](https://github.com/brunocbreis/SS-CompScript#readme).
- [bryab/fusion-for-cartoons](https://github.com/bryab/fusion-for-cartoons) — Fusion macros for cartoon and animation compositing, including procedural rim-light masks. **Public.** Unverified: OS support not established by the reviewed documentation. [Source](https://github.com/bryab/fusion-for-cartoons#readme).
- [Dec18studios/Dec18-Plugin-Manager](https://github.com/Dec18studios/Dec18-Plugin-Manager) — Plugin download/update manager with hash checks and backups. Individual plugins have separate licenses and may be paid. **Mixed; plugin licenses separate.** Windows, macOS, Linux. [Source](https://github.com/Dec18studios/Dec18-Plugin-Manager#readme).
- [Demystify-Color/DMC-BaldavengerOFX-MacOSarm64](https://github.com/Demystify-Color/DMC-BaldavengerOFX-MacOSarm64) — Baldavenger OpenFX collection rebuilt as macOS universal binaries. A distinct distribution port of the original plugins. **Free.** macOS: Intel and Apple Silicon universal builds. [Source](https://github.com/Demystify-Color/DMC-BaldavengerOFX-MacOSarm64#readme).
- [fabiof17/Fusion-tools](https://github.com/fabiof17/Fusion-tools) — Fusion macros including color compression and expansion helpers. **Public.** Unverified: OS support not established by the reviewed documentation. [Source](https://github.com/fabiof17/Fusion-tools#readme).
- [hiroshisaito/HS_fusionTools](https://github.com/hiroshisaito/HS_fusionTools) — Environment relighting and latlong/angular image-mapping macros. **Free.** Windows, macOS, Linux: Tested in Fusion 16; upstream describes Resolve compatibility as probable, not verified. [Source](https://github.com/hiroshisaito/HS_fusionTools#readme).
- [Kartopod/BMD-FusionExtras](https://github.com/Kartopod/BMD-FusionExtras) — Fusion quality-of-life scripts including Blender-style viewer transform shortcuts and node workflow helpers. **Free.** Unverified: OS support not established by the reviewed documentation. [Source](https://github.com/Kartopod/BMD-FusionExtras#readme).
- [LudwigKienle/buckswood-post-plugins](https://github.com/LudwigKienle/buckswood-post-plugins) — Buckswood OpenFX/DCTL collection for lens effects, film emulation, cinematic effects, and debanding. Check current public release assets. **Free; original code MIT, third-party terms separate.** Windows, macOS: Resolve build targets documented; Linux references apply to Baselight, not confirmed Resolve support. [Source](https://github.com/LudwigKienle/buckswood-post-plugins#readme).
- [Microck/boilify](https://github.com/Microck/boilify) — Line-boil OpenFX effect for hand-drawn jitter. Resolve Studio 20+ documented. **Free.** Windows, macOS, Linux. [Source](https://github.com/Microck/boilify#readme).
- [murtazatunio/lenscorrect-ofx](https://github.com/murtazatunio/lenscorrect-ofx) — Lensfun/DNG-based lens distortion, vignetting, and lateral chromatic-aberration correction OpenFX. **Free.** macOS: macOS 12+ on Apple Silicon only; Windows is planned. [Source](https://github.com/murtazatunio/lenscorrect-ofx#readme).
- [neezr/Anchor-Point-Corners-for-DaVinci-Resolve](https://github.com/neezr/Anchor-Point-Corners-for-DaVinci-Resolve) — Set Fusion anchor points to corners and edges. Studio instructions; timeline keyframes are unsupported. **Public.** Windows, macOS, Linux. [Source](https://github.com/neezr/Anchor-Point-Corners-for-DaVinci-Resolve#readme).
- [neezr/Auto-Rename-for-DaVinci-Resolve](https://github.com/neezr/Auto-Rename-for-DaVinci-Resolve) — Auto-rename Fusion MediaIn, Background, Text, and MultiMerge nodes based on their contents. **Public.** Windows, macOS, Linux. [Source](https://github.com/neezr/Auto-Rename-for-DaVinci-Resolve#readme).
- [purzbeats/purzos-ofx](https://github.com/purzbeats/purzos-ofx) — Purzos collection of retro, analog, glitch, CRT, and VHS OpenFX effects. **Free; MIT stated upstream.** Windows, macOS, Linux: Windows/Linux x64 and macOS ARM64 packages; macOS builds are unsigned. [Source](https://github.com/purzbeats/purzos-ofx#readme).
- [silverqsy/cine-immersive-stabilizer](https://github.com/silverqsy/cine-immersive-stabilizer) — Convert URSA Cine Immersive BRAW gyro/IMU data into Fusion PanoMap rotation keyframes. **Public.** macOS: macOS 13+ on Apple Silicon documented. [Source](https://github.com/silverqsy/cine-immersive-stabilizer#readme).
- [Spicy-Acorn/fusionjson](https://github.com/Spicy-Acorn/fusionjson) — Fusion nodes for JSON file reading, writing, and value manipulation. **Free.** Unverified: OS support not established by the reviewed documentation. [Source](https://github.com/Spicy-Acorn/fusionjson#readme).
- [Spicy-Acorn/fusionmatrix](https://github.com/Spicy-Acorn/fusionmatrix) — Fusion matrix-math Fuse library; requires the separate lua-matrix dependency. **Free.** Unverified: OS support not established by the reviewed documentation. [Source](https://github.com/Spicy-Acorn/fusionmatrix#readme).
- [Spicy-Acorn/fusionnumber](https://github.com/Spicy-Acorn/fusionnumber) — Fusion numeric arithmetic nodes exposed as a Fuse library. **Free.** Unverified: OS support not established by the reviewed documentation. [Source](https://github.com/Spicy-Acorn/fusionnumber#readme).
- [Spicy-Acorn/fusiontext](https://github.com/Spicy-Acorn/fusiontext) — Fusion Fuse nodes for string creation, joining, formatting, and length operations. **Free.** Unverified: OS support not established by the reviewed documentation. [Source](https://github.com/Spicy-Acorn/fusiontext#readme).
- [Spicy-Acorn/fusionvector](https://github.com/Spicy-Acorn/fusionvector) — Fusion vector-math nodes; requires the FusionMatrix dependency. **Free.** Unverified: OS support not established by the reviewed documentation. [Source](https://github.com/Spicy-Acorn/fusionvector#readme).
- [VladasTamosiunas/GPX-Visualization-Davinci](https://github.com/VladasTamosiunas/GPX-Visualization-Davinci) — Generate Fusion map and GPS-track overlays from GPX data synchronized to video. **Free.** Windows, macOS, Linux. [Source](https://github.com/VladasTamosiunas/GPX-Visualization-Davinci#readme).

#### 💬 Captions / Editing

- [acrilique/automarker-clay](https://github.com/acrilique/automarker-clay) — Music-tempo beat detection and timeline markers for Resolve Studio, Premiere Pro, and After Effects. Successor to the archived AutoMarker. **Free.** Windows, macOS, Linux: Linux AppImage exists, but upstream discourages Linux use because testing is limited. [Source](https://github.com/acrilique/automarker-clay#readme).
- [atmosfar/srt_to_textplus](https://github.com/atmosfar/srt_to_textplus) — Generate animated Fusion TextPlus titles from SRT subtitles. Legacy external Python 2.7 workflow. **Public.** Unverified: OS support not established by the reviewed documentation. [Source](https://github.com/atmosfar/srt_to_textplus#readme).
- [in03/squawk](https://github.com/in03/squawk) — Archived Whisper subtitle integration that renders timeline audio, transcribes it, and imports subtitles. Resolve 18 only; no longer maintained. **Free; archived.** Unverified: OS support not established by the reviewed documentation. [Source](https://github.com/in03/squawk#readme).
- [postflows/resolve-text-index](https://github.com/postflows/resolve-text-index) — Search, edit, and CSV-round-trip Text+, MultiText, and subtitle text. Studio 20+, Python/PySide6; optional LanguageTool spell-check uses a local server or public API. **Free.** Windows, macOS. [Source](https://github.com/postflows/resolve-text-index#readme).
- [randyrektor/DaVinci-Gate](https://github.com/randyrektor/DaVinci-Gate) — Analyze per-speaker podcast silence and rebuild gated audio tracks after preview. Requires Resolve 20+ and FFmpeg. **Public.** Windows, macOS, Linux. [Source](https://github.com/randyrektor/DaVinci-Gate#readme).

#### 🤖 AI / MCP

- [wassermanproductions/unofficial-davinci-mcp](https://github.com/wassermanproductions/unofficial-davinci-mcp) — MCP integration with live Studio control and a Free-edition interchange workflow using FCPXML/LUTs. Studio 21 verified upstream. **Free.** macOS, Linux. [Source](https://github.com/wassermanproductions/unofficial-davinci-mcp#readme).
- [WDegan/metafootage-davinci-resolve](https://github.com/WDegan/metafootage-davinci-resolve) — Generate footage keywords and descriptions using Gemini or OpenAI. Selected frames are sent to the provider; API usage may cost extra. **Free; external API fees may apply.** Windows, macOS, Linux. [Source](https://github.com/WDegan/metafootage-davinci-resolve#readme).

#### 🛠️ Workflow / Scripts

- [ambustion/BSafe_Resolve](https://github.com/ambustion/BSafe_Resolve) — Scan rendered video for broadcast-safe exceptions and generate reports, markers, and previews. **Free.** Unverified: OS support not established by the reviewed documentation. [Source](https://github.com/ambustion/BSafe_Resolve#readme).
- [ambustion/CDL2Resolve](https://github.com/ambustion/CDL2Resolve) — Import folders of CDL color decisions into a Resolve timeline. **Free.** Unverified: OS support not established by the reviewed documentation. [Source](https://github.com/ambustion/CDL2Resolve#readme).
- [ambustion/Useful.Resolve](https://github.com/ambustion/Useful.Resolve) — Colorist workflow helpers including gallery still capture at markers. Legacy Python 3.6-era setup. **Free.** Unverified: OS support not established by the reviewed documentation. [Source](https://github.com/ambustion/Useful.Resolve#readme).
- [bryanrandell/DaVinci-Resolve-LUT-Explorer](https://github.com/bryanrandell/DaVinci-Resolve-LUT-Explorer) — Preview LUTs on current footage through a dedicated explorer. Upstream specifies Resolve 17.x only. **Free.** Windows, macOS. [Source](https://github.com/bryanrandell/DaVinci-Resolve-LUT-Explorer#readme).
- [bryanrandell/DaVinci-Resolve-Timeline-Utility](https://github.com/bryanrandell/DaVinci-Resolve-Timeline-Utility) — List, filter, and switch Resolve timelines. Documentation targets Resolve 17 and FFmpeg 5.0. **Free.** Windows, macOS. [Source](https://github.com/bryanrandell/DaVinci-Resolve-Timeline-Utility#readme).
- [ChristyKail/resolve_auto_import](https://github.com/ChristyKail/resolve_auto_import) — Finder Quick Action that imports camera rolls into bins and creates per-card timelines. Studio external scripting; tested 19.0.3–20.2.2. **Public.** macOS. [Source](https://github.com/ChristyKail/resolve_auto_import#readme).
- [deric/DaVinciResolve-metadata](https://github.com/deric/DaVinciResolve-metadata) — Synchronize camera EXIF metadata into the Resolve Media Pool using ExifTool. **Free.** Windows, macOS, Linux. [Source](https://github.com/deric/DaVinciResolve-metadata#readme).
- [h9d6hrbzyn-debug/Marker-Madness-Suite-for-Davinci-Resolve](https://github.com/h9d6hrbzyn-debug/Marker-Madness-Suite-for-Davinci-Resolve) — Five-tool suite for marker management, clip renaming, tracks, running-time planning, and clip collection. Upstream claims Resolve 18+ Free/Studio; Python 3 required for scripts. **Free; upstream download terms.** Windows, macOS. [Source](https://github.com/h9d6hrbzyn-debug/Marker-Madness-Suite-for-Davinci-Resolve#readme).
- [heyJordanParker/resolve-advanced-importer](https://github.com/heyJordanParker/resolve-advanced-importer) — Watch a folder and import new media into a selected Resolve bin. Requires external scripting enabled locally. **Free.** Unverified: OS support not established by the reviewed documentation. [Source](https://github.com/heyJordanParker/resolve-advanced-importer#readme).
- [horshack-dpreview/RefreshResolveMedia](https://github.com/horshack-dpreview/RefreshResolveMedia) — Force Resolve to refresh stale media after files are edited outside Resolve. **Free.** Windows, macOS. [Source](https://github.com/horshack-dpreview/RefreshResolveMedia#readme).
- [IgorRidanovic/ChangeClipTimecode](https://github.com/IgorRidanovic/ChangeClipTimecode) — Batch-change source clip start timecodes in the current bin. Requires Resolve Studio. **Free.** Unverified: OS support not established by the reviewed documentation. [Source](https://github.com/IgorRidanovic/ChangeClipTimecode#readme).
- [IgorRidanovic/DaVinciResolve-ClipLister](https://github.com/IgorRidanovic/DaVinciResolve-ClipLister) — Export bin clip metadata as CSV or HTML. Legacy example of the Resolve 15 scripting API. **Free.** Unverified: OS support not established by the reviewed documentation. [Source](https://github.com/IgorRidanovic/DaVinciResolve-ClipLister#readme).
- [in03/snapper](https://github.com/in03/snapper) — Timeline snapshot utility using the Resolve scripting API. Studio with local scripting; current documentation targets Resolve 18. **Free.** Unverified: OS support not established by the reviewed documentation. [Source](https://github.com/in03/snapper#readme).
- [oliwiergesla/editorscripts](https://github.com/oliwiergesla/editorscripts) — Lua workflow suite for marker reports, stills, renaming, reframing, nodes, settings, and script launching. Resolve Studio 20+. **Free.** Windows, macOS: Linux is explicitly untested. [Source](https://github.com/oliwiergesla/editorscripts#readme).
- [Poechant/davinci-resolve-cli](https://github.com/Poechant/davinci-resolve-cli) — Command-line control of Resolve projects, media, timelines, and rendering. Resolve 18+; Studio recommended. **Free.** Windows, macOS, Linux: macOS is the primary verified environment; Windows/Linux real-Resolve smoke tests remain pending; Linux needs Studio. [Source](https://github.com/Poechant/davinci-resolve-cli#readme).
- [postflows/Fusion-MediaIn-ID-Update-](https://github.com/postflows/Fusion-MediaIn-ID-Update-) — Repair Fusion MediaIn IDs after transferring projects by matching files in the current Media Pool. Filename collisions can choose the wrong source. **Free; MIT stated upstream.** Windows, macOS, Linux. [Source](https://github.com/postflows/Fusion-MediaIn-ID-Update-#readme).
- [postflows/resolve-batch-rename](https://github.com/postflows/resolve-batch-rename) — Batch-rename Media Pool clips and timelines with previews, counters, and filename restoration. Resolve Studio 20+. **Free.** Windows, macOS. [Source](https://github.com/postflows/resolve-batch-rename#readme).
- [postflows/resolve-clip-marker-tool](https://github.com/postflows/resolve-clip-marker-tool) — Create and modify clip/duration markers by clip type, track, and color. Resolve Studio 20+. **Free.** Windows, macOS. [Source](https://github.com/postflows/resolve-clip-marker-tool#readme).
- [postflows/resolve-find-clip-on-timelines](https://github.com/postflows/resolve-find-clip-on-timelines) — Find a Media Pool clip across all project timelines and highlight matching instances. Resolve Studio 20+. **Free.** Windows, macOS. [Source](https://github.com/postflows/resolve-find-clip-on-timelines#readme).
- [postflows/resolve-font-fallback](https://github.com/postflows/resolve-font-fallback) — Detect and replace missing Text+/MultiText fonts with restoration tags. Resolve Studio 20+; optional pyperclip for clipboard export. **Free.** Windows, macOS. [Source](https://github.com/postflows/resolve-font-fallback#readme).
- [postflows/resolve-marker-metadata-workflow](https://github.com/postflows/resolve-marker-metadata-workflow) — Export markers, clip metadata, and optional stills for CSV/HTML review; import feedback into marker notes/colors. Studio 20+. **Free.** Windows, macOS: Linux is untested; still capture requires upstream gallery-label settings. [Source](https://github.com/postflows/resolve-marker-metadata-workflow#readme).
- [postflows/resolve-media-organizer](https://github.com/postflows/resolve-media-organizer) — Organize Media Pool clips into bins by type and keyword, with optional empty-bin cleanup. Resolve Studio 20+. **Free.** Windows, macOS. [Source](https://github.com/postflows/resolve-media-organizer#readme).
- [postflows/resolve-multicam-angle-colorizer](https://github.com/postflows/resolve-multicam-angle-colorizer) — Color-code multicam clips by camera-angle names on audio/video tracks. Resolve Studio 20+. **Free.** Windows, macOS. [Source](https://github.com/postflows/resolve-multicam-angle-colorizer#readme).
- [postflows/resolve-timeline-creator](https://github.com/postflows/resolve-timeline-creator) — Create timelines from track-count, track-name, and start-timecode presets. Requires Resolve Studio. **Free.** Windows, macOS. [Source](https://github.com/postflows/resolve-timeline-creator#readme).
- [postflows/resolve-title-manager](https://github.com/postflows/resolve-title-manager) — Copy selected Text+ styles and Fusion macro parameters across clips. Studio required; selected-clip sourcing needs 21.0.4+, with playhead fallback on older versions. **Free.** Windows, macOS. [Source](https://github.com/postflows/resolve-title-manager#readme).
- [postflows/resolve-vfx-marker-tool](https://github.com/postflows/resolve-vfx-marker-tool) — Create VFX shot markers with naming templates and sequential/intermediate numbering. Resolve Studio 20+. **Free.** Windows, macOS. [Source](https://github.com/postflows/resolve-vfx-marker-tool#readme).
- [tonyflo/videoflo](https://github.com/tonyflo/videoflo) — Python helpers for organizing and automating YouTube video production in Resolve. **Public.** Unverified: OS support not established by the reviewed documentation. [Source](https://github.com/tonyflo/videoflo#readme).
- [ynput/ayon-resolve](https://github.com/ynput/ayon-resolve) — Resolve integration addon for the AYON production pipeline. Requires an AYON deployment; infrastructure terms are separate. **Free; AYON infrastructure separate.** Unverified: OS support not established by the reviewed documentation. [Source](https://github.com/ynput/ayon-resolve#readme).

#### 🎞️ Encoding / Servers

- [austinwitherspoon/resolve-bulk-exporter](https://github.com/austinwitherspoon/resolve-bulk-exporter) — Queue multiple timelines for bulk export using the Resolve Python API. **Free.** Windows: Tested only on Windows 10 with Resolve 17 Studio. [Source](https://github.com/austinwitherspoon/resolve-bulk-exporter#readme).
- [ctsrc/ffmpeg-extract-clips-davinci-resolve-edl](https://github.com/ctsrc/ffmpeg-extract-clips-davinci-resolve-edl) — Rust/FFmpeg utility that extracts source clip ranges from a Resolve EDL. Documentation targets Resolve 16. **Free.** Unverified: OS support not established by the reviewed documentation. [Source](https://github.com/ctsrc/ffmpeg-extract-clips-davinci-resolve-edl#readme).
- [IgorRidanovic/DaVinciResolve-ExportProjects](https://github.com/IgorRidanovic/DaVinciResolve-ExportProjects) — Export projects as DRP files and then DELETE the source projects from the project manager. Resolve Studio 16+; this is a destructive archive/move workflow. **Free.** Unverified: OS support not established by the reviewed documentation. [Source](https://github.com/IgorRidanovic/DaVinciResolve-ExportProjects#readme).
- [IgorRidanovic/Resolve-backup-Postgres](https://github.com/IgorRidanovic/Resolve-backup-Postgres) — PostgreSQL backup scripts for Resolve project databases. Legacy documentation warns about cross-OS restoration limitations. **Free.** Windows, macOS, Linux. [Source](https://github.com/IgorRidanovic/Resolve-backup-Postgres#readme).
- [in03/patchwork](https://github.com/in03/patchwork) — Early prototype for patching changed render segments with Resolve and FFmpeg. Roadmap still lists codec patching and automatic change detection as unfinished. **Free; prototype.** Unverified: OS support not established by the reviewed documentation. [Source](https://github.com/in03/patchwork#readme).
- [lightsailvr/ResolveOFX_NDIOutput](https://github.com/lightsailvr/ResolveOFX_NDIOutput) — NDI HDR network-video output through OpenFX. Resolve 17+; building from source requires the NDI Advanced SDK. **Free; SDK terms separate.** Windows, macOS: Windows 10/11 x64; macOS 13+ Intel/Apple Silicon. [Source](https://github.com/lightsailvr/ResolveOFX_NDIOutput#readme).
- [postflows/resolve-markers-to-render-queue](https://github.com/postflows/resolve-markers-to-render-queue) — Queue renders from single or duration markers, with naming presets and per-render folders. Requires Studio and a configured render preset. **Free.** Windows, macOS. [Source](https://github.com/postflows/resolve-markers-to-render-queue#readme).
- [veryqiang/footbrake](https://github.com/veryqiang/footbrake) — Archived GUI for media/timeline automation, rendering, transcoding, and XML/AAF workflows. **Free; archived.** macOS: Legacy testing covers macOS 10.15 and Resolve 16.1.2/16.2 only. [Source](https://github.com/veryqiang/footbrake#readme).
- [walter-arrighetti/ResolveDB_backup](https://github.com/walter-arrighetti/ResolveDB_backup) — Scheduled PostgreSQL project-server backups. Requires server administration and matching PostgreSQL configuration. **Free.** Windows, macOS, Linux. [Source](https://github.com/walter-arrighetti/ResolveDB_backup#readme).

#### 🐧 Linux

- [fedsfarm/drwrap](https://github.com/fedsfarm/drwrap) — Resolve wrapper for codec conversion, clipboard, and drag-and-drop workarounds. **Free.** Linux: Tested on Arch/Hyprland with Studio 21; feature support varies by desktop. [Source](https://github.com/fedsfarm/drwrap#readme).
- [gohny/davinconv](https://github.com/gohny/davinconv) — FFmpeg Bash conversion helper for preparing footage for Resolve on Linux. **Free.** Linux. [Source](https://github.com/gohny/davinconv#readme).

#### 📚 Development

- [brunocbreis/pysion](https://github.com/brunocbreis/pysion) — Python framework for generating Fusion compositions from dictionaries and reusable constructs. **Free.** Unverified: OS support not established by the reviewed documentation. [Source](https://github.com/brunocbreis/pysion#readme).
- [ctcwired/dctl-matrix-maker](https://github.com/ctcwired/dctl-matrix-maker) — Python color-matrix solver using paired ColorChecker images; generates a DCTL. Requires colour-science; linear image data is preferred. **Free.** Unverified: OS support not established by the reviewed documentation. [Source](https://github.com/ctcwired/dctl-matrix-maker#readme).
- [czukowski/fusionscript-stubs](https://github.com/czukowski/fusionscript-stubs) — Python type stubs providing IDE completion for the Fusion scripting API. **Free.** Reference. [Source](https://github.com/czukowski/fusionscript-stubs#readme).
- [FusionPixelStudio/Davinci-Resolve-Functions-Toolkit](https://github.com/FusionPixelStudio/Davinci-Resolve-Functions-Toolkit) — VS Code toolkit with Resolve API snippets and scripting templates for Lua, Python, and JavaScript. **Free.** Unverified: OS support not established by the reviewed documentation. [Source](https://github.com/FusionPixelStudio/Davinci-Resolve-Functions-Toolkit#readme).
- [gingray/openfx-template](https://github.com/gingray/openfx-template) — C++ OpenFX starter template for plugin developers. **Public.** macOS: Only macOS builds documented; Windows support is future work. [Source](https://github.com/gingray/openfx-template#readme).
- [thatcherfreeman/dctl-text-rendering](https://github.com/thatcherfreeman/dctl-text-rendering) — DCTL text-rendering example and Python font-header generator for tool developers. **Public.** Unverified: OS support not established by the reviewed documentation. [Source](https://github.com/thatcherfreeman/dctl-text-rendering#readme).
- [thatcherfreeman/dctl-tutorial](https://github.com/thatcherfreeman/dctl-tutorial) — DCTL programming tutorial notes and supporting code. **Public.** Reference. [Source](https://github.com/thatcherfreeman/dctl-tutorial#readme).

#### 🎛️ Hardware / MIDI

- [FoxDanger/Control-Booster-OpenSourceCode](https://github.com/FoxDanger/Control-Booster-OpenSourceCode) — Source release of the Control Booster OSC/Tangent mapping utility built with AutoHotkey. **Public.** Windows: Windows implementation; macOS code is an early prototype. [Source](https://github.com/FoxDanger/Control-Booster-OpenSourceCode#readme).
- [JamesBalazs/speed-editor-client](https://github.com/JamesBalazs/speed-editor-client) — Go HID client for using the Speed Editor outside Resolve, with a volume-control example. Requires the physical controller. **Free; hardware separate.** Windows, macOS, Linux. [Source](https://github.com/JamesBalazs/speed-editor-client#readme).
- [KipJM/blackmacro-lib](https://github.com/KipJM/blackmacro-lib) — USB Speed Editor emulation firmware for custom microcontroller/macropad projects. Hardware required; Bluetooth and iPad support are absent. **Free; AGPLv3 stated upstream, hardware separate.** Unverified: OS support not established by the reviewed documentation. [Source](https://github.com/KipJM/blackmacro-lib#readme).
- [OlliV/resolve-hui-tc-updater](https://github.com/OlliV/resolve-hui-tc-updater) — Update a HUI/MCU controller's timecode display from Resolve using sendmidi. Tested with X-Touch One; updates can occasionally fail. **Public.** Unverified: OS support not established by the reviewed documentation. [Source](https://github.com/OlliV/resolve-hui-tc-updater#readme).
- [ra100/micro-color-panel-controller](https://github.com/ra100/micro-color-panel-controller) — Prototype controller support for using the Blackmagic Micro Color Panel outside Resolve. Requires the physical panel. **Free; MIT stated upstream, hardware separate.** Windows, macOS, Linux. [Source](https://github.com/ra100/micro-color-panel-controller#readme).

#### 🌐 External destinations

- [PixelTools free tools](https://pixeltoolspost.com/collections/free-tools) — four free DCTL tools; email download; Windows/macOS installer, loading-path requirements vary.
- [709 Media Room](https://709mediaroom.com/en/new-davinci-dctls-available-for-free-download/) — free registered-user DCTL downloads; tested Resolve 19 on Windows/macOS, support not promised.
- [Krokodove](https://www.komkomdoorn.com/krokodove/) — public Fusion/Resolve plugin collection; Studio and version-specific OS builds required.
- [Meta Fide Computer Vision](https://www.metafide.com/?product=computer-vision) — free ASCII-art effect/Fuse; Windows/macOS, Linux by custom order.
- [MrAlexTech](https://www.mralextech.com/) — mixed commercial and legacy product collection; access and platforms vary by product.
- [Reactor](https://gitlab.com/WeSuckLess/Reactor) — canonical Atom ecosystem; individual package terms and compatibility require checking.
- [Resolve Tools](https://resolve-tools.com/) — free five-tool script suite; Windows/macOS; overlaps the newly listed source repository.
- [Retrograde Tools](https://retrograde.tools/tools) — free DCTL/Fusion/workflow collection; installation paths for Windows/macOS/Linux; public source was already listed.
- [PostFlows](https://postflows.github.io/) — MIT script directory, primarily Windows/macOS Studio workflows; current repositories supersede older website statements.
- [Shutter Encoder](https://www.shutterencoder.com/) — free Windows/macOS/Linux media-conversion companion, optional donations.
- [Voukoder Pro](https://www.voukoder.org/) — paid encoding service/trial; Resolve Studio connector on Windows x64 and macOS Apple Silicon beta; Linux/Windows ARM64 connectors in development.

## [v1.1](https://github.com/subtlesayak/open-resolve-list/releases/tag/v1.1) — 2026-09-06

### Added

16 repositories added, expanding the catalogue from 114 to 130.

- **[vulture-s/arkiv](https://github.com/vulture-s/arkiv)** — Local-first footage indexing, semantic search, metadata, and Resolve import/marker workflows. PolyForm Perimeter source-available licence; not MIT. Requires external local AI/media dependencies. Access: Free; source-available, restricted competing-product use. [Discovery source](https://www.reddit.com/r/davinciresolve/comments/1t0uqd3/may_devtools_monthly_megathread_for_tool_builders/).
- **[abhirup780/fast-autocut](https://github.com/abhirup780/fast-autocut)** — Silence removal that builds a new timeline while retaining externally recorded audio sync. Windows, Resolve Studio 18.5+, Python, and FFmpeg required. Access: Free. [Discovery source](https://www.reddit.com/r/davinciresolve/comments/1t0uqd3/may_devtools_monthly_megathread_for_tool_builders/).
- **[Creative-Crafter/davinci-shortform-overlays](https://github.com/Creative-Crafter/davinci-shortform-overlays)** — Fusion generator with switchable TikTok, Shorts, and Reels safe-zone overlays; distributed as a .drfx template. Check guides against current platform layouts. Access: Free. [Discovery source](https://www.reddit.com/r/davinciresolve/comments/1t0uqd3/may_devtools_monthly_megathread_for_tool_builders/).
- **[JaySNL/VSTForResolveLinux](https://github.com/JaySNL/VSTForResolveLinux)** — Experimental VST2/VST3/CLAP bridge for Resolve Studio 21 on Linux. Patches process memory and may crash Resolve; Windows plugins need patched yabridge. See current latency limitations. Access: Free. [Discovery source](https://www.reddit.com/r/davinciresolve/comments/1vywcqr/vst_plugins_now_work_in_fairlight_on_linux_i/).
- **[roukou3/DCTL](https://github.com/roukou3/DCTL)** — Fisheye correction and projection conversion DCTL for Resolve Studio. Older documented Resolve versions and macOS GPU compatibility caveats. Access: Free. [Discovery source](https://www.reddit.com/r/davinciresolve/comments/1pnrx5w/list_of_current_dctls_for_davinci_resolve/).
- **[Xaryen/DCTLs](https://github.com/Xaryen/DCTLs)** — Minimax-style DCTL for comparing effects with After Effects. Slow at larger values; author recommends Alpha Matte Shrink and Grow OFX for production. Access: Public. [Discovery source](https://www.reddit.com/r/davinciresolve/comments/1pnrx5w/list_of_current_dctls_for_davinci_resolve/).
- **[mitkunz/resolve_DCTLs](https://github.com/mitkunz/resolve_DCTLs)** — Grading DCTLs including Technicolor-style RGB mixing, film saturation, adjustable grey cards, and letterboxing. GPL-3.0. Access: Free. [Discovery source](https://www.reddit.com/r/davinciresolve/comments/1pnrx5w/list_of_current_dctls_for_davinci_resolve/).
- **[xavijulez/Tetrahedral-Interpolation-DCTL](https://github.com/xavijulez/Tetrahedral-Interpolation-DCTL)** — CIE XYZ tetrahedral color transformation ported to DCTL, with credits to the earlier Nuke and Fusion implementations. Access: Free. [Discovery source](https://www.reddit.com/r/davinciresolve/comments/1pnrx5w/list_of_current_dctls_for_davinci_resolve/).
- **[hotgluebanjo/halation-dctl](https://github.com/hotgluebanjo/halation-dctl)** — Adjustable halation with exponential falloff. Requires scene-linear input and the DCTL OFX effect; licensing not established. Access: Public. [Discovery source](https://www.reddit.com/r/davinciresolve/comments/1pnrx5w/list_of_current_dctls_for_davinci_resolve/).
- **[EaryChow/Blender-AgX-Resolve](https://github.com/EaryChow/Blender-AgX-Resolve)** — Experimental AgX fork with defaults aimed at Blender matching, separate working primaries, and added controls. Distinct from sobotka/AgX-Resolve; not installation-tested. Access: Public. [Discovery source](https://www.reddit.com/r/davinciresolve/comments/1vo2zmd/dctl_causes_crash_upon_usage_need_help_with/).
- **[thatcherfreeman/dwg-transforms](https://github.com/thatcherfreeman/dwg-transforms)** — DCTL input transforms from camera and other color spaces into DaVinci Wide Gamut/Intermediate, including a GoPro GP-Log transform. Access: Public. [Discovery source](https://www.reddit.com/r/davinciresolve/comments/1vq3pk5/studio_version_for_ipad_mini_and_gptune_transform/).
- **[DMiradakis/resolver](https://github.com/DMiradakis/resolver)** — CLI for self-contained Resolve project workflows: scaffold project folders, export render artifacts, and archive projects. Access: Free. [Discovery source](https://www.reddit.com/r/davinciresolve/comments/1qbdbdf/introducing_resolver_a_small_open_source_cli_for/).
- **[adrian-goe/resolve-immich-export](https://github.com/adrian-goe/resolve-immich-export)** — Uploads completed Resolve renders to an Immich server and selected album. Beta; Studio 21+, an Immich instance, and API key required. README release links contain placeholders. Access: Public; Immich hosting separate. [Discovery source](https://www.reddit.com/r/davinciresolve/comments/1se5hyi/april_developertool_creator_thread_building_or/).
- **[Googleholic/Media_Relinker_for_Davinci_Resolve](https://github.com/Googleholic/Media_Relinker_for_Davinci_Resolve)** — Matches renamed or moved offline media using metadata, with match review and relink history. Studio 19.1+ and ExifTool required; Windows/macOS/Linux documented. Access: Free. [Discovery source](https://www.reddit.com/r/davinciresolve/comments/1se5hyi/april_developertool_creator_thread_building_or/).
- **[Pinionist/Resolve-Conform-tools](https://github.com/Pinionist/Resolve-Conform-tools)** — Resolve Studio Lua tools for VFX conforming, plate publishing, clip renaming, and version switching. Timeline renamer requires 20.2; see upstream retime/keyframe caveat. Access: Public. [Discovery source](https://www.reddit.com/r/davinciresolve/comments/1qv4i68/davinci_resolve_bulk_rename_script/).
- **[nikita-petrovich/OFX-QRCoder](https://github.com/nikita-petrovich/OFX-QRCoder)** — Proof-of-concept QR-code generator for Resolve and other OpenFX hosts. macOS distribution; Windows support and performance optimization remain on the upstream to-do list. Access: Free. [Discovery source](https://www.reddit.com/r/davinciresolve/comments/1tlfbqa/do_you_know_this_open_source_ofx_qr_code_generator/).

### Additional resources

- **[Resolve Directory](https://resolve.directory/)** — Official page checked. Directory for free PowerGrades, LUTs, and camera log LUTs; individual downloads and licences not audited.
- **[DCTLs.info / Colorist Resources](https://dctls.info/)** — Page title reachable; content unavailable. DCTL discovery lead; current catalogue contents and pricing need manual review.
- **[FrameSeek](https://frameseek.app/)** — Official page checked. Apple Silicon/macOS 15+ footage search with FCPXML/EDL export. Current page lists $59 one-time, superseding Reddit's $39. Local processing plus optional Gemini API; not unconditionally offline.
- **[SafeFrame](https://creovanta.com/plugins/safeframe-davinci-resolve)** — Reddit lead; upstream fetch failed. Creator describes free platform safe-zone guides for Resolve Free and Studio; current availability and terms unverified.
- **[Tagger for Resolve](https://www.tagger.mov/)** — Reddit lead; upstream fetch failed. Creator describes AI metadata tagging for Resolve Studio on macOS with a limited demo; current price and data handling unverified.
- **[SyncPass](https://jklediting.com/syncpass)** — Reddit lead only. Windows/Studio text-based editing beta with a time-limited trial in the post. Current availability and terms unverified; separate from Fast AutoCut.
- **[Subreddit wiki](https://www.reddit.com/r/davinciresolve/wiki/index/)** — Index checked; plugin/resource subpages unavailable. Starting points for training, Free versus Studio, media import, offline media, playback issues, and plugins.

## [v1.0](https://github.com/subtlesayak/open-resolve-list/releases/tag/v1.0) — 2026-09-06

### Added

The initial catalogue contains **114 public GitHub repositories**, covering all additions before the 16 Reddit discoveries.

#### Color grading, DCTLs, film looks, and color science (27)

- **[thatcherfreeman/utility-dctls](https://github.com/thatcherfreeman/utility-dctls)** — Extensive creative and technical tools for exposure, contrast, saturation, diagnostics, and image effects. Access: Free.
- **[baldavenger/DCTLs](https://github.com/baldavenger/DCTLs)** — Technical transforms, charts, noise, convolution, and grading utilities. Access: Free.
- **[baldavenger/ACES_DCTL](https://github.com/baldavenger/ACES_DCTL)** — ACES color transforms implemented as DCTLs for Resolve Studio. Access: Free.
- **[Demystify-Color/DCTLs](https://github.com/Demystify-Color/DCTLs)** — DCTL tools and examples accompanying color-science tutorials; useful for learning and customization. Access: Free.
- **[xtremestuff/resolve-dctl](https://github.com/xtremestuff/resolve-dctl)** — Technical and utility DCTL library. Access: Public.
- **[xtremestuff/protune-transforms](https://github.com/xtremestuff/protune-transforms)** — GoPro Protune and GP-Log transforms for managed color workflows. Access: Public.
- **[xtremestuff/resolve-aces](https://github.com/xtremestuff/resolve-aces)** — Custom ACES input and output transforms. Access: Public.
- **[MoazElgabry/DCTLs](https://github.com/MoazElgabry/DCTLs)** — Look-development tools including filmic contrast, ratio shaping, localized contrast, and hue controls. Access: Free.
- **[hotgluebanjo/TetraInterp-DCTL](https://github.com/hotgluebanjo/TetraInterp-DCTL)** — Tetrahedral-interpolation-based color manipulation. Access: Public.
- **[npeason/Tetra-DCTLOFX](https://github.com/npeason/Tetra-DCTLOFX)** — Tetrahedral color manipulation through Resolve’s DCTL effect interface. Access: Free.
- **[sobotka/AgX-Resolve](https://github.com/sobotka/AgX-Resolve)** — AgX picture-formation/display transform for Resolve—not simply a film-look LUT. Access: Public.
- **[jedypod/open-display-transform](https://github.com/jedypod/open-display-transform)** — Scene-linear, wide-gamut image rendering for SDR/HDR; includes Resolve Studio DCTLs. Access: Free.
- **[jedypod/gamut-compress](https://github.com/jedypod/gamut-compress)** — Out-of-gamut color handling; includes DCTL and Fusion implementations. Access: Public.
- **[mikaelsundell/photographic-dctls](https://github.com/mikaelsundell/photographic-dctls)** — Photographic color-science experiments involving LogC, Cineon, negative inversion, and tone/color transforms. Access: Public.
- **[Wavechaser/NamiColor](https://github.com/Wavechaser/NamiColor)** — Linearizes film scans and aligns channels for scene-referred grading. Studio required. Access: Free.
- **[fabiocolor/Faded-Balancer-DCTL](https://github.com/fabiocolor/Faded-Balancer-DCTL)** — Rebalances faded film scans. Access: Public.
- **[caryknoop/DCTL](https://github.com/caryknoop/DCTL)** — Diagnostic tools for marking and analyzing image changes through nodes. Access: Free.
- **[jai-panjwani/DCTLS](https://github.com/jai-panjwani/DCTLS)** — Additional Resolve DCTL scripts. Access: Public.
- **[Senthil360/RenderHub-DCTLs](https://github.com/Senthil360/RenderHub-DCTLs)** — Creative and film-look DCTL collection for Resolve Studio. Access: Public.
- **[thatcherfreeman/aces-transforms](https://github.com/thatcherfreeman/aces-transforms)** — Custom ACES input and output transforms. Access: Public.
- **[exones/davinci](https://github.com/exones/davinci)** — Custom Resolve DCTL effects. Access: Free.
- **[Georj01/davinci-dctl](https://github.com/Georj01/davinci-dctl)** — Minimalist DCTL visual tools and effects. Access: Public.
- **[kubabar/DCTLs](https://github.com/kubabar/DCTLs)** — Technical color-space conversion tools, including XYZ conversion. Access: Free.
- **[olduvai-jp/DCTL-MLAA](https://github.com/olduvai-jp/DCTL-MLAA)** — Morphological anti-aliasing in DCTL and Fuse forms. Access: Public.
- **[RichardUffy/Uffy-PhotoChemical-Look-Process-for-DaVinci-Resolve-Studio](https://github.com/RichardUffy/Uffy-PhotoChemical-Look-Process-for-DaVinci-Resolve-Studio)** — Film-look system combining DCTLs, LUTs, and PowerGrades in a Studio/DWG workflow. Access: Public.
- **[lakravana/Martis-Bleach-Bypass](https://github.com/lakravana/Martis-Bleach-Bypass)** — Bleach-bypass-style DCTL look. Access: Public.
- **[shenmintao/V-Log-Alchemy](https://github.com/shenmintao/V-Log-Alchemy)** — Film-look/color tools aimed at V-Log footage. Access: Public.

#### Fusion, motion graphics, visual effects, and package management (22)

- **[Kartaverse/Reactor-Standalone](https://github.com/Kartaverse/Reactor-Standalone)** — Standalone desktop package manager for community Fusion/Resolve tools. Beta; package compatibility varies. Access: Free.
- **[Kartaverse/VonkUltra](https://github.com/Kartaverse/VonkUltra)** — Data-driven and generative node tools for Fusion. Access: Public.
- **[Kartaverse/Kartaverse-Docs](https://github.com/Kartaverse/Kartaverse-Docs)** — KartaVR and immersive-workflow documentation. KartaVR active support ended in January 2026, although packages remain available through Reactor. Access: Free reference.
- **[nmbr73/Shaderfuse](https://github.com/nmbr73/Shaderfuse)** — Shadertoy-style GPU shaders converted into Fusion Fuses. Access: Public.
- **[J-i-P-i/Shadertoys](https://github.com/J-i-P-i/Shadertoys)** — Experimental Shadertoy-to-Fusion shader collection/incubator. Access: Public.
- **[baldavenger/BaldavengerPlugins](https://github.com/baldavenger/BaldavengerPlugins)** — OpenFX image-processing and grading plugins; check older binaries against your system. Access: Public.
- **[ntsc-rs/ntsc-rs](https://github.com/ntsc-rs/ntsc-rs)** — VHS, NTSC, and analog-video effects, including an OpenFX plugin. Access: Free.
- **[gyroflow/gyroflow-plugins](https://github.com/gyroflow/gyroflow-plugins)** — Gyro-data-driven stabilization through OpenFX and other plugin formats. Access: Free.
- **[alexandremendoncaalvaro/CorridorKey-Runtime](https://github.com/alexandremendoncaalvaro/CorridorKey-Runtime)** — Local AI keying with OpenFX, command-line, and desktop interfaces. Check its GPU support matrix. Access: Free.
- **[Akascape/Rembg-Fuse](https://github.com/Akascape/Rembg-Fuse)** — AI background removal inside Fusion using external Python/model dependencies. Access: Free.
- **[Akascape/Super-Style-Transfer-Fuse](https://github.com/Akascape/Super-Style-Transfer-Fuse)** — Neural artistic style transfer inside Fusion. Access: Free.
- **[Akascape/RemObj-Fuse](https://github.com/Akascape/RemObj-Fuse)** — Masked object removal/inpainting using LaMa; README supports Free and Studio. Access: Free.
- **[brunocbreis/FuAlign](https://github.com/brunocbreis/FuAlign)** — Align and distribute visual elements in Fusion compositions. Access: Public.
- **[EmberLightVFX/Tetrahedral-Interpolation-for-Fusion](https://github.com/EmberLightVFX/Tetrahedral-Interpolation-for-Fusion)** — Fusion implementation of tetrahedral color manipulation. Access: Free.
- **[AntonChernov86/Fuses](https://github.com/AntonChernov86/Fuses)** — Custom Fusion Fuse collection. Access: Public.
- **[ChrisRidings/GifSaverFuse](https://github.com/ChrisRidings/GifSaverFuse)** — GIF saving/export from Fusion. Access: Public.
- **[rne1223/DaFusion](https://github.com/rne1223/DaFusion)** — Learning-oriented/sample Fusion Fuses. Access: Free.
- **[Mr-Robby/chat-generator-fuse](https://github.com/Mr-Robby/chat-generator-fuse)** — Animated chat/message overlays. Access: Public.
- **[BasketOfNekos/Midi-based-Animation-Iterator-For-DaVinci-Resolve](https://github.com/BasketOfNekos/Midi-based-Animation-Iterator-For-DaVinci-Resolve)** — Drives Fusion animation from MIDI data. Access: Public.
- **[mrJohnHolt/davinci-resolve-fusion-expressions](https://github.com/mrJohnHolt/davinci-resolve-fusion-expressions)** — Expressions, macros, and reusable visual templates. Access: Public.
- **[EmberLightVFX/Gyroflow-to-CSV](https://github.com/EmberLightVFX/Gyroflow-to-CSV)** — Gyro telemetry export for Fusion camera/data-driven workflows. Access: Public.
- **[raghavdhin/CapitalEase](https://github.com/raghavdhin/CapitalEase)** — Easing presets and live curve editing. Its UI requires Studio on Resolve 19.1+. Access: Free.

#### Subtitles, transcription, dialogue cleanup, and automatic editing (13)

- **[tmoroney/auto-subs](https://github.com/tmoroney/auto-subs)** — Local transcription and styled/animated subtitle workflows, with standalone and Resolve integration. Access: Free.
- **[octimot/StoryToolkitAI](https://github.com/octimot/StoryToolkitAI)** — Transcription, translation, search, and story-oriented editing. Local features are free; direct Resolve integration requires Studio. Access: Free; optional paid services.
- **[david-ca6/Resolve-OpenCaptions](https://github.com/david-ca6/Resolve-OpenCaptions)** — Converts subtitles into editable Text+ clips; explicitly supports Free and Studio. Access: Free.
- **[cutbypham/snap-captions](https://github.com/cutbypham/snap-captions)** — Community Snap Captions distribution and additional caption styles. The older licitfree link redirects here. Access: Public.
- **[veritus-git/BadWords](https://github.com/veritus-git/BadWords)** — Local transcript-based rough cutting, including silence, filler-word, and retake handling. Access: Free.
- **[oliwoli/HushCut](https://github.com/oliwoli/HushCut)** — Silence-based editing helper for Resolve workflows. Access: Public.
- **[YourAverageMo/auto-silence-cut](https://github.com/YourAverageMo/auto-silence-cut)** — Automatic silence cutting with an editable Resolve workflow. Access: Public.
- **[2445868686/DaVinci-Resolve-TTS](https://github.com/2445868686/DaVinci-Resolve-TTS)** — Text-to-speech integrations with external voice providers; provider usage can cost money. Access: Mixed.
- **[2445868686/DaVinci-Resolve-Whisper](https://github.com/2445868686/DaVinci-Resolve-Whisper)** — Whisper transcription through local or cloud-backed workflows. Access: Public; optional service costs.
- **[Nusscookie/clautter](https://github.com/Nusscookie/clautter)** — AI-assisted talking-head cleanup. Beta. A paid installer is planned, while the plugin remains free. Access: Free.
- **[ikm-san/autotitles-community](https://github.com/ikm-san/autotitles-community)** — CLI/API subtitle-to-Fusion-title workflow for Studio. Free for commercial video work, but not open source; separate GUI editions exist. Access: Mixed.
- **[WyattBlue/auto-editor](https://github.com/WyattBlue/auto-editor)** — Standalone automatic editing with NLE timeline-export workflows; not a native Resolve plugin. Access: Public.
- **[JiginJayaprakash/resolve-textplus-srt-importer](https://github.com/JiginJayaprakash/resolve-textplus-srt-importer)** — Imports SRT subtitles as styled Fusion Text+ clips. Access: Free.

#### AI assistants, MCP servers, and ComfyUI integrations (6)

- **[samuelgursky/davinci-resolve-mcp](https://github.com/samuelgursky/davinci-resolve-mcp)** — AI-client access to media, timeline, rendering, and other Resolve operations through MCP. Studio workflow. Access: Public; AI costs separate.
- **[barckley75/resolve-claude-mcp](https://github.com/barckley75/resolve-claude-mcp)** — Claude/MCP integration for Resolve automation. Access: Public; AI costs separate.
- **[apvlv/davinci-resolve-mcp](https://github.com/apvlv/davinci-resolve-mcp)** — Another Resolve/Fusion MCP implementation; capabilities differ from the other servers. Access: Public; AI costs separate.
- **[hoyt-harness/davinci-mcp-professional](https://github.com/hoyt-harness/davinci-mcp-professional)** — MCP automation organized around Resolve workflows/domains. “Professional” is the project name, not proof of a paid license. Access: Public.
- **[barckley75/comfyUI_DaVinciResolve](https://github.com/barckley75/comfyUI_DaVinciResolve)** — ComfyUI nodes connecting generative workflows to Resolve. Access: Public.
- **[CelaviiHQ/cutmaster-ai](https://github.com/CelaviiHQ/cutmaster-ai)** — MCP toolkit and Resolve workflow panel. The public toolkit is separate from the paid CutMaster Studio macOS app. Access: Mixed.

#### Productivity scripts, workflow bridges, and integrations (13)

- **[thatcherfreeman/resolve-scripts](https://github.com/thatcherfreeman/resolve-scripts)** — Everyday Resolve/Fusion automation: timeline, metadata, render, relinking, and other helpers. Access: Public.
- **[X-Raym/DaVinci-Resolve-Scripts](https://github.com/X-Raym/DaVinci-Resolve-Scripts)** — Free scripts for editing, markers, properties, and project workflows. Access: Free.
- **[jjsawdon/DaVinci-Resolve-Utilities](https://github.com/jjsawdon/DaVinci-Resolve-Utilities)** — Proxy/cache utilities, YouTube chapter export, and project-template helpers. Access: Free.
- **[fukco/DaVinciResolveScript](https://github.com/fukco/DaVinciResolveScript)** — Metadata and workflow scripting tools; check separately advertised products independently. Access: Public.
- **[VilleOlof/Toolbox](https://github.com/VilleOlof/Toolbox)** — Modular Resolve productivity toolbox. Archived—treat as legacy. Access: Public.
- **[jdanna/Resolve_Tools_Public](https://github.com/jdanna/Resolve_Tools_Public)** — Free scripts, DCTLs, and Fusion resources. Access: Free.
- **[IgorRidanovic/AfterEffects_to_DaVinci_Resolve](https://github.com/IgorRidanovic/AfterEffects_to_DaVinci_Resolve)** — Brings After Effects renders into Resolve workflows. Access: Public.
- **[IgorRidanovic/DaVinciResolve-DynamicText](https://github.com/IgorRidanovic/DaVinciResolve-DynamicText)** — Dynamic title/text scripting. Access: Public.
- **[FranzWegner/multicam-logger](https://github.com/FranzWegner/multicam-logger)** — Logs camera switching into edit lists for post-production workflows. Access: Public.
- **[eric-with-a-c/resolve-otio](https://github.com/eric-with-a-c/resolve-otio)** — OpenTimelineIO interoperability with Resolve. Access: Public.
- **[tin2tin/VSE_OTIO_Export](https://github.com/tin2tin/VSE_OTIO_Export)** — Blender Video Sequence Editor timeline export through OpenTimelineIO. Access: Public.
- **[MansiVisuals/Font-Scanner-and-Installer-for-DaVinci-Resolve](https://github.com/MansiVisuals/Font-Scanner-and-Installer-for-DaVinci-Resolve)** — Helps locate/install fonts for Resolve workflows. Font licenses remain separate. Access: Free.
- **[LucasHT22/davinci-resolve-wakatime](https://github.com/LucasHT22/davinci-resolve-wakatime)** — WakaTime activity-tracking integration. External service terms are separate. Access: Public + service.

#### Encoding, codecs, proxy generation, rendering, and project servers (9)

- **[EdvinNilsson/ffmpeg_encoder_plugin](https://github.com/EdvinNilsson/ffmpeg_encoder_plugin)** — FFmpeg-powered export/encoding plugin for Resolve Studio. Access: Free.
- **[Toxblh/davinci-linux-aac-codec](https://github.com/Toxblh/davinci-linux-aac-codec)** — AAC encoding plugin for Resolve Studio on Linux. Access: Public.
- **[hexitnz/Resolve-Linux-Studio-AAC-FDK-Encoder-plugin](https://github.com/hexitnz/Resolve-Linux-Studio-AAC-FDK-Encoder-plugin)** — FDK-based AAC audio encoding on Linux. Studio required. Access: Public.
- **[nowrep/dvcp-vaapi](https://github.com/nowrep/dvcp-vaapi)** — VAAPI video encoder plugin. Check hardware, driver, and Resolve requirements. Access: Public.
- **[in03/proxima](https://github.com/in03/proxima)** — Queues, distributes, encodes, and automatically links proxy media across workers. Access: Public.
- **[Puppetworks-Animation-Studio/deadline-davinci-resolve](https://github.com/Puppetworks-Animation-Studio/deadline-davinci-resolve)** — Thinkbox Deadline render-farm integration. Check current compatibility carefully. Access: Public; infrastructure separate.
- **[elliotmatson/Docker-Davinci-Resolve-Project-Server](https://github.com/elliotmatson/Docker-Davinci-Resolve-Project-Server)** — Containerized PostgreSQL project server with automatic backups. Access: Free; infrastructure separate.
- **[sethgoldin/davinci-resolve-postgresql-workflow-tools](https://github.com/sethgoldin/davinci-resolve-postgresql-workflow-tools)** — Automatic project-database backups and maintenance. Access: Public.
- **[jonnyhyman/ResolveCollaboration](https://github.com/jonnyhyman/ResolveCollaboration)** — Utilities extending older live-collaboration workflows; compare against newer native options. Access: Public.

#### Linux installation, compatibility, and troubleshooting (8)

- **[zelikos/davincibox](https://github.com/zelikos/davincibox)** — Containerized Resolve dependencies using Distrobox/Podman; particularly aimed at atomic/image-based distributions. Access: Free.
- **[fat-tire/resolve](https://github.com/fat-tire/resolve)** — Container scripts for building and running Resolve on Linux. Access: Public.
- **[H3rz3n/davinci-helper](https://github.com/H3rz3n/davinci-helper)** — Linux companion utilities for Resolve. Access: Public.
- **[flolu/davinci-resolve-linux](https://github.com/flolu/davinci-resolve-linux)** — Setup instructions and import/export workarounds. Access: Public.
- **[Ashark/davinci-resolve-checker](https://github.com/Ashark/davinci-resolve-checker)** — Checks system configuration and hardware suitability for Resolve. Access: Public.
- **[psygreg/autoresolvedeb](https://github.com/psygreg/autoresolvedeb)** — Automates downloading and repackaging Resolve through MakeResolveDeb. Access: Public.
- **[yioannides/fedora-resolve](https://github.com/yioannides/fedora-resolve)** — Fedora installation scripts. The maintainer warns the method may already be obsolete. Access: Free; legacy warning.
- **[Chillsmeit/resolve-tumbleweed](https://github.com/Chillsmeit/resolve-tumbleweed)** — openSUSE Tumbleweed fixes. Maintainer no longer uses that distribution. Access: Free; maintenance caution.

#### Developer libraries and scripting references (5)

- **[pedrolabonia/pydavinci](https://github.com/pedrolabonia/pydavinci)** — Higher-level Python package for scripting Resolve. Access: Public.
- **[WheheoHu/pybmd](https://github.com/WheheoHu/pybmd)** — Python wrapper around the Resolve API. Access: Public.
- **[diop/davinci-resolve-api](https://github.com/diop/davinci-resolve-api)** — Community Python API documentation. Treat it as a reference, not the latest official SDK. Access: Free reference.
- **[MokshC/easyDCTL](https://github.com/MokshC/easyDCTL)** — Interface/tooling for creating DCTLs. Access: Public.
- **[AndrewHazelden/Fusion-Studio-FuScript-IDE-Tools-and-Pipeline-Scripts](https://github.com/AndrewHazelden/Fusion-Studio-FuScript-IDE-Tools-and-Pipeline-Scripts)** — IDE and pipeline scripting integrations, including macOS/BBEdit-oriented workflows. Access: Public.

#### Hardware, control surfaces, MIDI, and Speed Editor tools (6)

- **[PuzzleEmptyM/Unbound-editor-device-customizer](https://github.com/PuzzleEmptyM/Unbound-editor-device-customizer)** — Remaps controller buttons and jog-wheel actions outside Resolve; Windows/macOS builds. Access: Public; hardware separate.
- **[fashberg/XTouchMini-Davinci-Resolve-Midi-Adapter](https://github.com/fashberg/XTouchMini-Davinci-Resolve-Midi-Adapter)** — Uses a Behringer X-Touch Mini to control Resolve through Windows hotkeys. Access: Public; hardware separate.
- **[RudyB24/AutoHotKey_Bome_MIDI_2_Key](https://github.com/RudyB24/AutoHotKey_Bome_MIDI_2_Key)** — Maps incoming MIDI messages to Resolve keyboard shortcuts. Access: Public; dependencies separate.
- **[shaise/DiSE](https://github.com/shaise/DiSE)** — DIY speed-editor hardware for Resolve and other video-editing applications. Access: Public; build cost.
- **[KipJM/blackmacro-hardware](https://github.com/KipJM/blackmacro-hardware)** — Configurable DIY editing keyboard based on Raspberry Pi Pico 2W. Access: Public; build cost.
- **[derwok/SpeedEditorCheatSheet](https://github.com/derwok/SpeedEditorCheatSheet)** — Printable Speed Editor reference/cheat sheet. Access: Free reference.

#### Directories covering free and commercial products (5)

- **[Greenysmac/awesome-davinci-resolve](https://github.com/Greenysmac/awesome-davinci-resolve)** — Broad community directory spanning AI tools, audio, DCTLs, effects, templates, and workflows. Access: Free/paid product directory.
- **[cutbypham/awesome-davinci-resolve](https://github.com/cutbypham/awesome-davinci-resolve)** — Plugins, scripts, assets, and editing resources. Bundled copies may be older than upstream releases. Access: Free/paid resource directory.
- **[Akascape/PluginLibrary-Resolve](https://github.com/Akascape/PluginLibrary-Resolve)** — Launcher/catalogue linking to free and commercial plugins; it does not grant paid-product licenses. Access: Mixed.
- **[hassaancode/Fx-Library](https://github.com/hassaancode/Fx-Library)** — Resolve/After Effects effects and creative-resource directory. Access: Mixed.
- **[CommandPost/ResolveCafe](https://github.com/CommandPost/ResolveCafe)** — Community references, developer material, and website source. Archived in May 2025. Access: Free reference; archived.
