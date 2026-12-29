# DROPZONE asset credits

## Original production

The terrain and road atlas, county buildings and interiors, signs, vehicles, protective clothing, helmets, articulated competitors, parachutes, aircraft, markers, crates, support equipment, decals, lighting and weather effects are custom procedural assets authored for this game. The browser builds geometry and textures locally. The controls and HUD use HTML, CSS, Canvas and custom vector artwork. The Web Audio sound bank is synthesized locally.

The lobby image in `assets/ramp.webp` is original AI-generated key art. It is used only on the menu. The [gameplay gallery](screens/) shows the WebGL renderer with staged test scenarios.

## Third-party components

| Component | Use | License |
| --- | --- | --- |
| [Three.js r172](https://github.com/mrdoob/three.js/tree/r172) | Bundled WebGL renderer, math, geometry, RoundedBoxGeometry and geometry utilities | [MIT](THREE-LICENSE.txt) |
| [Anton](https://github.com/googlefonts/AntonFont) | Display lettering | [SIL Open Font License 1.1](assets/anton-LICENSE.txt) |
| [Barlow](https://github.com/jpt/barlow) | Interface text | [SIL Open Font License 1.1](assets/barlow-LICENSE.txt) |
| [Barlow Condensed](https://github.com/jpt/barlow) | HUD and labels | [SIL Open Font License 1.1](assets/barlow-condensed-LICENSE.txt) |

Fontsource packages supplied the Latin WOFF2 subsets. All files needed for play are local. esbuild and Playwright are development tools only.
