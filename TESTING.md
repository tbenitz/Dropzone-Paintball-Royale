# DROPZONE browser test report

## Release build

The automated checks used Chromium with software WebGL2 on a local HTTP server under a project subdirectory. The final runtime build passed **60 checks** in `checks.cjs`. The HTML, stylesheet, bundle, menu background and three local fonts resolved. No game service or CDN was used. The tests step the same simulation used for play.

| Test | Result |
| --- | --- |
| Aircraft and descent | Manual jump, early canopy, airborne sidearm, cut and reopen, automatic terrain landing and roof landing passed |
| Combat | Projectile travel, thin-glass sweep, collision removal, elimination, drops and reload accounting passed |
| Earned return | Two eliminations earned a single return, the counter reset, and the next death with zero tags ended participation |
| Fresh loadout | SMG with two spare magazines, landing grace and attack cancellation passed |
| Equipment | Automatic supplies, blocking-wall rejection, upgraded marker, plates, healing and mask wear passed |
| Tactical support | Shop pricing, UAV radar, jammer, drone camera, marking, flight and destruction, portable cover, airstrike and supply descent passed |
| Environment | Delayed barrel chain, fire creation, radial impulse and removal of destroyed collision passed |
| Restarts | Ten resets kept scene child count steady and cleared transient combat state |
| Storage | IndexedDB contained the expected career record. Settings and progress survived a browser reload |

The seeded, five-minute Solo test let 36 participants proceed without manual repositioning or scripted eliminations. The game continued simulating after the human slot was eliminated. Orbit won at 238 simulated seconds. Bots recorded 53 eliminations across lives, 20 redeployments and 38 opened cases. The test observed indoor AI movement and a maximum center displacement of 332 m.

Development runs also exercised 24-player Squads and 100-player Solo to completion. A separate 100-competitor restart stress test with forced garbage collection sampled approximately 30.6 MiB of live JavaScript heap after 20 to 60 resets. The measurement excludes GPU allocations, texture storage and other browser processes. It cannot establish a total memory ceiling.

## Interactive and visual checks

A normal-play browser session exercised mouse capture, the flight screen, exit, freefall, map, inventory, pause, return to the lobby and Training Grounds. A separate traversal pass checked movement, jump, slide, prone, all seven vehicle types, ladder dismount, cable traversal, a station purchase, UAV activation and the results-screen R shortcut. A failed roof interaction led to a fix for cables near loot cases.

The [13 visual checks](screens/README.md) use staged positions, weather and clocks inside the actual game. The screenshots were taken before the last tuning pass for settings, input buffering and traversal. They are representative gameplay views. The menu artwork is excluded.

## Reproduction

Use a local static server for the repository root and install the development dependencies in `package.json`. With Chrome or Chromium available, replace the browser path and port in these developer commands as needed.

```sh
CHROME=/path/to/chrome node checks.cjs http://localhost:8080/
CHROME=/path/to/chrome node traversal.cjs http://localhost:8080/
CHROME=/path/to/chrome node capture.cjs
```

The capture harness starts its own temporary loopback server and writes to `screens/`. Set `CAPTURE_DIR` for another destination. The automated tools use a temporary browser profile. Do not include the QA parameter in a normal play link.

## Limits of the tests

The software renderer was slow to compile shaders and render frames. Accelerated simulation timing is independent of rendering performance. No test measured real-world Chromebook FPS, long-session GPU memory or battery use. Audio buffers were checked for finite, nonzero output. Hardware speaker and headset listening tests are outstanding. The deployed GitHub Pages URL was outside the test scope.
