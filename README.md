# DROPZONE · Paintball Royale

Drop into Alder County, grab a marker and stay ahead of the red haze. The orange flare marks the current safe-zone center. A single elimination on your **current life** earns one return. Every return starts with a basic automatic marker and two spare magazines. Your old gear stays where you fell.

![Parachuting over Downtown with other competitors and the center flare](screens/03-parachute.jpg)

[Browse 13 in-game screenshots and their test setups](screens/README.md) · [Asset credits](ASSETS.md) · [Test report](TESTING.md)

## Play

Open the root `index.html` in Chrome with WebGL2 enabled. Keep `dropzone.js`, `style.css` and the `assets` directory alongside the HTML file. The same folder can be served at the root of a GitHub Pages project. No build, account, game server, API, CDN, microphone or camera is needed to play. The field and all competitors run locally.

- **Deploy** boards the aircraft. Press **M** to study the flight path, click to set a waypoint, then press **M** again. Press **Space** to jump. The parachute opens automatically over terrain and roofs.
- **Quick Drop** skips the cabin and starts over the central route. **Training Grounds** gives you funds and a paint airstrike against moving opponents who hold fire.
- **Collect** supplies with **E** at a case. Useful items move toward you when the path is clear. **F** exchanges a marker or support charge. Armor and healing use separate supplies.
- **Spend** cash at green dollar signs. The shop, inventory and map leave combat running. Use **5** to deploy purchased support. For an airstrike or mortar, set a waypoint or aim at the ground. Right-click the map to clear the waypoint.
- **Survive** until only your team remains. A reserve counts even in the final circle. If multiple teams survive 40 seconds past the configured zone time, team eliminations rank first, followed by remaining health and armor. A complete tie is resolved by team order.

### Chromebook starting point

Try **Balanced**, 24 or 36 competitors, dynamic resolution on, browser zoom at 100%, and a five-minute zone for a short first round. The default round uses 36 competitors and a 15-minute zone. For a slower integrated GPU, choose **Performance** and 12 or 24 competitors. Settings includes a live monitor. Try High or Ultra only if frame times permit. Changing multisample anti-aliasing after the renderer starts requires a page reload. Chromebook frame rates have not been measured.

### Default controls

| Action | Control |
| --- | --- |
| Move, look, fire, aim | WASD, mouse, left click, right click |
| Sprint, tactical sprint | Shift, double Shift |
| Exit aircraft, open canopy, jump or mantle | Space |
| Steer, brake under canopy, free look, cut canopy | WASD, S, hold T, X above 16 m |
| Crouch, slide, prone, lean | Left Ctrl, Ctrl at speed, Z, J / L |
| Interact, swap equipment | E, F |
| Select slots, reload, switch fire mode | 1 / 2 / 3, R, B |
| Grenade, pulse scan / suppress nearby fire, melee | G, Q, V |
| Plate, heal, activate support | 4, H, 5 |
| Mount / leave vehicle, change camera | E, C |
| Drone steering, climb / descend, mark enemy, switch view | WASD, Space / Ctrl, left click, C |
| Ladder or zipline | E at ladder or pole. Face the desired destination at a shared pole. Space releases. |
| Map, zoom, ping, inventory | M, wheel over map, middle click, Tab |
| Pause, release cursor | Escape |
| Play again from results | R or Space |
| While spectating | Space cycles competitors, R restarts |

Use **Field Guide** to reassign action keys. Some prompts continue to show default key names. If Chrome reserves a shortcut, change its binding. Progress, appearance and settings use IndexedDB for the current origin and browser profile. Separate origins have separate careers. A session-only warning appears if storage is unavailable.

## What is included

- Eight rulesets cover Solo, Duos, Squads, Resurgence, Extreme Chaos, Realistic Paintball, Endless Combat and Training Grounds. Duos and Squads use AI teammates. Match size choices run from 12 to 100. Training uses 12. Training and Endless grant unlimited returns.
- A 1.4 km × 1.4 km playable county has 15 named areas and 57 modular buildings, with accessible stairs, furnished rooms, storefronts, breakable windows, roads, a river, bridges, rooftop cables and ladders.
- Twenty-four fictional markers share six equipment families. Six upgrade tiers change handling, magazine capacity, shot speed and attachments. Experimental tiers can add ricochets, bursts, sticky capsules and visor interference.
- Swept projectile collisions, paint decals, location-based impacts, armor, breakable cover, barrel chains, spreadable fire and radial impulses interact with the county's collision grid.
- Thirteen store options include portable cover, a controllable drone, UAVs, a jammer, paint mortar, paint airstrike and loadout drops. Events include station sales, supply drops, cash rushes, paint storms and hot zones.
- Seven drivable vehicle types include ATVs, trail bikes, buggies, carts, trucks, compact cars and river skiffs. Ten weather and lighting presets, local spatial sound, four graphics presets and configurable effects are included.
- Career tracks wins, tags, assists, accuracy, longest elimination, XP, combo, returns, marker use and match history. Badges and paint finishes unlock through play.

## Scope and limitations

The art is custom, stylized and procedural. The lobby illustration is separate from the 3D game. Buildings reuse layouts, and some landmark details are scenery. The lighting uses a procedural sky, local shading and optional shadows and environment reflections. There is no scanned photorealistic asset library, full volumetric simulation, temporal AA, motion blur or WebGPU renderer.

Character poses and falls use articulated animation. Full ragdoll physics, motion capture, a full body IK solver, persistent paint simulation on clothing, and rigid-body destruction of entire structures are outside this build. Vegetation, masking, fire, vehicles and water use simplified models. Vehicles are single-driver. There are no elevators, moving trains, convoys, bounty contracts, power failures or redeployment balloons. Training reuses the live county. The game is single-player against AI, with no network multiplayer.

## Development

`dropzone.js` is the prebuilt runtime. The source entry is `main.js`. The repository ships the runtime, unminified modules, browser tests, capture harness, asset credits and images. Developers can install the pinned packages in `package.json` and run `npm run build` from this directory. Only developers need Node.js for rebuilding or automated checks. The QA URL parameter `?qa=1` exposes the simulation for the tests and pauses automatic frame stepping. Omit it for normal play.
