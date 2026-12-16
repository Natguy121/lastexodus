# LAST EXODUS

*Earth is gone. Where will you go?*

A 3D space-survival game that runs in the browser. Everything is in one HTML file. Every model, texture, shader, sound effect and piece of music is generated in code when the game runs, and the game loads no image, model or audio files.

## Play

| File | When to use it |
|---|---|
| `index.html` | The main game file. Open it in a recent version of Chrome, Edge, Firefox or Safari. It loads three.js r160 from a CDN (jsDelivr, then unpkg, then cdnjs), so it needs an internet connection. |
| `last-exodus-standalone.html` | The same game with three.js built into the file. It works offline: double-click it and it runs, with no server. |

Use headphones if you can. Click the screen to capture the mouse.

## Controls

| Action | Keyboard & mouse | Touch |
|---|---|---|
| Look | Mouse (click to capture it) | Drag on the right half |
| Move / drift | `W` `A` `S` `D` | Left-side joystick |
| Jump / jetpack | `Space` (hold in the air) | JUMP |
| Sprint | `Shift` | RUN (toggle) |
| Interact / board ship | `E` | USE |
| Drill rock samples | Hold left mouse or `F` | Hold DRILL |
| Roll (zero-g) | `Q` / `E` | ↺ ↻ |
| Steer through asteroids | `A` / `D` | ◀ ▶ |
| Raise shields (solar flare) | `F` | SHIELD |
| Vent coolant (overheat) | Hold `Space` | Hold VENT |
| Upgrades · Map · Inventory · Log | `U` · `M` · `I` · `L` | HUD buttons |
| Photo mode | `P` | ◉ button |
| Skip a dialogue line | `Enter` | — |
| Pause | `Esc` | ❚❚ |

## The game

1. **Opening.** You float in a spacesuit among the glowing debris of Earth. Commander Voss calls on the radio, and a rescue ship pulls you aboard with a tractor beam.
2. **The bridge (hub).** Walk around the bridge, talk to Voss and name your ship. The bridge has the Navigation holo-table, the Upgrade Terminal, the Suit Locker, the Sample Storage Crate and the Commander's Log.
3. **Holo-map.** Pick a destination and set the cruise speed from 1 to 10. The preview shows travel time, fuel cost (`fuelK · distance · speed^1.6 / efficiency`) and event risk. Supplies last 365 days per leg, so distant worlds need high speeds.
4. **Flight.** Stars stretch more at higher speeds. Random events can happen: an asteroid-field steering mini-game, a solar flare (raise the shields in time) and engine overheat (vent in bursts). If the fuel runs out, a rescue tow brings you back to the hub and takes 30% of your credits. That is never a game over.
5. **Landing and surface.** The ship enters the atmosphere, lands and lowers its ramp, and you step out. Drill glowing rocks (rarer rocks glow brighter), watch your oxygen and suit integrity, survive the local hazards, then board the ship and lift off.
6. **Sell and upgrade.** Market prices change by ±20% every trip, and a news ticker shows them. Spend credits on six fuel types, a bigger tank, engines, six suit levels (each one opens new worlds) and tools: a scanner, a better drill and a jetpack.
7. **The ending.** With the Quantum Suit and the Dark Matter Core, a signal beyond Pluto becomes reachable: **NEW EARTH**. After the credits you can start **New Game+**, which keeps your upgrades and makes the events harder.

**Stage 2.** After reaching New Earth, the credits offer **Stage 2 · The outer moons**. It adds 22 new worlds: 7 more moons of Jupiter, 6 of Saturn, 3 of Neptune, **Uranus** itself and its 5 moons. It also adds three new suits (Void, Plasma and Singularity, Lv 7 to 9) and richer samples. On the holo-map, use the system buttons to jump between Jupiter, Saturn, Uranus and Neptune, and **Back to World 1 (finished)** to return to the original map with all your progress intact (you can switch at any time).

**World 3: Proxima Centauri.** When you buy the last Stage 2 suit (the Singularity Suit), or load a save that already has it, an achievement appears with two choices: **Keep searching** or **Go to World 3**. Going there starts a fold-space warp flight to the Proxima Centauri system, 4.24 light-years away. It has its own red sun and seven worlds: Proxima d, Proxima b (with glowing alien plants and creatures), its moon Ember, the Proxima Belt, the ringed super-Earth Proxima c, and its moons Vesper and Halcyon. On the World 3 holo-map, our own Sun appears far away, labelled *Sol · our solar system*, next to Alpha Centauri A & B. Look up from any Proxima world and you'll see our solar system in the sky, a small yellow star with its orbits traced by your visor. After the first jump, the holo-map buttons switch instantly between World 1, Stage 2 and World 3. From World 1 or Stage 2 you can also tap the Proxima Centauri star on the map.

There are 15 landable worlds in World 1 and each has its own look, rocks and hazards: Mars, Titan, Moon, Europa, Venus, Ganymede, Io, Callisto, Mercury, Jupiter's cloud rafts, Saturn's rings, Enceladus, Neptune, Triton and Pluto.

Extras: photo mode with filters and PNG capture, a ship name you choose (it appears on the hull, the nameplate and in the log), Commander Voss's diary entry after every trip, 14 achievements, autosave (localStorage, with an in-memory fallback), and settings for quality, volume, sensitivity, invert-Y, FOV and tips.

## Code map

All the code is in `index.html`, split into sections. Search for the `=====` banners:

| # | Section | Contents |
|---|---|---|
| 0 | BOOT | Loads three.js: the embedded copy first, then the CDN fallbacks |
| 1 | CONFIG | **All balance data**: planets, rocks, fuels, tank, engines, suits, tools, achievements, dialogue |
| 2 | UTILITIES | Math helpers, seeded RNG, simplex noise |
| 3 | GAME STATE | Save data, settings, Save/Load |
| 4 | AUDIO | Web Audio synth: SFX, loops (drone, engine, drill, wind…), generative music |
| 5 | RENDERER | HDR pipeline, custom bloom, visor FX (frost, rain drops, heat haze, glitch), ACES |
| 6 | SHARED ASSETS | Sky cubemap, starfield, planet shader, particles, weather |
| 7 | MODELS | Ship (with hangar and ramp), astronaut, Voss, first-person arms, rocks, debris, Earth's remains |
| 8 | INPUT | Keyboard, mouse, pointer lock (falls back to drag-to-look), touch |
| 9 | UI | HUD, dialogue, toasts, hints, modals, settings |
| 10 | SYSTEMS | Fuel, Upgrades, Inventory, Market, Achievements, Diary, Sell, Photo |
| 11 | SCENES | Title, Opening, Hub, Holo-map, Flight, Planet surface, Ending |
| 12 | STATE MACHINE | `TITLE → OPENING → SHIP_HUB → NAVIGATION → FLIGHT → LANDING → SURFACE → RETURN → SELL → UPGRADE → ENDING`, main loop, error recovery |

To rebalance the game, edit `CFG` near the top of the script. Planet distances, rock values, fuel efficiencies, prices and event odds are all defined there.

### Rebuilding the standalone file

After you change `index.html`, rebuild the offline copy:

```sh
npm install three@0.160.0
node tools/build-standalone.mjs        # or pass the path to three.module.min.js
```

### Debugging

`window.LastExodus` gives access to the game state and systems from the browser console. For example, `LastExodus.S.money = 50000` gives you credits.
