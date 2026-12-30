# orbitar.io

A browser remake and evolution of m28's **planetar.io**: you are a living planet
orbiting a star. Build on your surface, research technology, grow by converting
mass, collect fuel from the star, fight other planets with turrets, lasers,
rockets, satellites and drones — and do not fall into the sun.

- **Play:** https://orbitar-io.pages.dev/ (legacy link https://planetar-io-replica.pages.dev/ still works)
- **Multiplayer API:** https://planetar-api.tsaisteven1119.workers.dev/health
- **Live vs local:** Worker health reports fix249, protocol 9 (checked
  2026-12-30 15:55 JST); the newest CHANGELOG entry is fix250 and the local
  tree carries fix251-252 leaderboard work not yet changelogged, so do not
  read a Pages slug off this line — verify Pages against CHANGELOG.
  Fix229-241 are live on Pages (drag-to-build, 36 achievements, death-drop
  fuel, persistent vanilla thruster, true vanilla Destroy box + phone panel
  fit, strict vanilla energy priority solver, lobby
  no longer simulates gameplay behind the main page, transparent Destroy
  frame, category-colour drag ghost, proportional phone panel strokes, smaller phone Destroy frame with same thumb drop area, build panel categories fully on phone page, HUD font weight unified, capacity battery icon text-height, Electrolyser conversion referenced in build list, main-page 3 Teams/2 Teams labels);
  fix234/235 also redeploy the Worker (energy parity, terminate hardening).
- **Current build:** beta2-fix series (protocol 9); the exact live slug is the
  newest entry in [`CHANGELOG.md`](CHANGELOG.md) and must match Pages before a
  release is called live. Client-only fixes do not redeploy the Worker, so API
  `/health` may report an older slug; it must match when `worker.js` changes.
- **Status:** Beta 2 is live. Solar Arena: Mercury→Neptune solar system
  (Earth orbit is the spawn zone), moons, landing + Sampler/Engineering,
  Defense Turret fork, Electrolyser, achievements/records, 6-hour refresh.
  Sirius Assault: shared online 60-minute twin-star war, Sirius A vs Sirius B.
  Planets are vision territory (3 per star, A1-A3/B1-B3; A1/B1 start owned,
  all capturable; a captured planet reveals its whole orbit band
  4950-9115/9115-13651/13651-18000 (band width proportional to radius+1000,
  widths 4165/4536/4349, orbits 7033/11383/15825 at band centres, separation
  40000) and enemies in the band lose 30% energy production; spawn belt
  4200-4800 sits below band 1 (inner edge 4950), outside every band). Holding
  a planet charges your own anchor (A1→Aegis, A2→Lance, A3→Crown; phase 2 at
  180s held, phase 3 at 480s, no phase down, charging stalls while an enemy Earth is in the planet ring, destruction time ×1/1.25/1.5).
  Anchors are permanent siege inward: Aegis 3871, Lance 3226, Crown 2581
  (locked/dormant until the other two are destroyed or 45:00 closing);
  Crown destroyed wins, otherwise weighted anchor progress (100/200/300)
  decides at 60 minutes. At 45:00 A1/A2/B1/B2 explode and the stars close
  40000→20500 by 48:00, dragging A3/B3 to orbit 7033. No team score, no
  forward respawn; public fixed 5v5 bots humans extra, Sandbox Assault
  10v10 bots + human, capture/ending server-run. Design history:
  [`docs/BETA1_DESIGN.md`](docs/BETA1_DESIGN.md).

## Game modes

| Mode | Status | Description |
|---|---|---|
| Solar Arena | Live | Public arena, everyone together, server bots fill in. Full Mercury→Neptune system, refreshes every 6 hours. |
| Sirius Assault | Live | Shared online 60-minute twin-star team war (above); fixed 5v5 bots, humans extra on top. |
| Singleplayer / Room code | Hidden | Lobby funnels to Solar + Sirius; code paths remain but are not offered. |
| Sandbox | Live (user-only) | Local test mode: full level, everything unlocked, invulnerable toggle. Records/achievements do not count in Sandbox. |
| Solar Conquest (2 teams, 2 solar systems) | Design only | Not playable yet. See Beta 1 design. |

## How to play

- **Build:** open Build, choose a category, drag a card onto a dashed surface
  slot and release to build (exact cost on the ghost; release elsewhere
  cancels). Clicking the card, then a slot, also works.
- **Demolish:** drag a placed building onto the Destroy zone to recycle a
  quarter of its build cost; release elsewhere to keep it. New players get
  an 8-step action-checked starting tutorial (Next locked until each step's checklist is verified; must finish to unlock Sirius Assault) covering build order, energy
  deficit/capacity, and gas-before-thrusters.
- **Research:** open Research; some buildings and systems need technology first.
  Upgrades convert every placed building of that type after a 40s job.
- **Move:** drag in the Thrusters panel to set direction and power, then
  release — thrust stays on with the panel closed, like the original, and
  keeps burning gas. Open the panel and drag back into the centre ring (or
  tap the centre) to reset thrust to zero. Emergency overdrive to 150%
  unlocks only when falling into the sun and drains battery capacity.
- **Fight:** hold/click to fire every turret whose arc can aim at the cursor.
  Guns, laser and rockets are manual; satellites and fighter drones are automatic.
- **Survive:** fuel always drains. A Collector refuels from just beyond Mercury's orbit sunward
  (range 3800, break-even just outside Mercury orbit 2800, stronger closer to the star). Fuel capacity grows from
  **30 minutes at 5 slots to 60 minutes at 15 slots**. Destroyed planets
  (fix231) split into up to 12 mineral / 8 gas / 4 orange fuel drops —
  minerals mass/80, gas mass/240, fuel from the victim's remaining fuel
  capped at 300s — collectable by flying over them, Magnet pull, or mining
  drones, filling the tank only up to capacity.
- **Grow:** Mass Converter / Quantum Mass Converter turn gas + energy into mass,
  slots and healing. There is no passive base heal.
- **Chat:** Enter opens chat, Tab switches team/all, Enter sends. Profanity in
  chat and player names is masked automatically (never blocked); Settings has
  a remembered Chat On/Off toggle and links the privacy policy (`privacy.html`).

## Balance snapshot (beta2; CHANGELOG wins on conflict)

| System | Value |
|---|---|
| HP cap | 1000 at 5 slots → 1250 at 15 slots, player = bot |
| Kinetic Turret | 15 damage, 0.20s |
| Machine Gun | 12 damage, 0.12s |
| Laser Turret | 5 damage per 0.10s tick, 1 gas/s per laser while firing |
| Rocket | 100 damage, splash radius 100 decaying 100 → 25, 4s cooldown, launcher 0/s, 30 minerals + 15 gas + 700mAs battery spike per launch, crashes into enemy drones/satellites; aim any direction (launch head clamped ±130° from launcher, then homing steering), 15s life, 50 HP (3 Defense hits) |
| Satellite | 6 damage / 0.8s (exploration-first); production 40 minerals + 10 gas (moon launcher −40%), no life limit, cap 5/launcher; vision 1200, stable captured orbit 1800; red dot navigating, blue dot stable (own satellites only) |
| Defense Turret | Kinetic upgrade fork instead of Twin Turret (500m 50g vs Twin 790m 75g, one only, permanent); auto-intercepts rockets > fighter drones > mining drones (never planets/satellites; only offense turrets destroy satellites); damage 20, arc ±120°, range 320 + planet radius |
| Moon | 6 roaming moons, 750 HP; capture needs Gravity Manipulation research + Gravity Tractor building; +3 slots on the moon (15 Earth + 3 moon = 18 max); owned moon cannot be robbed; enemy fighter drones can attack it (priority Earth > moon > fighter drone > mining drone; drones/satellites never target satellites) |
| Landing / Engineering | Land slowly on a discovered planet; Sampler (Sample Analysis research) collects its special resource; 5 of a resource engineers a permanent Earth upgrade (7 planets, Mercury→Neptune) |
| Electrolyser | Electrolysis research → Electrolyser building: converts minerals to gas anywhere; Gas Condenser is faster inside the gas belt |
| Mining Drone | 30 minerals, 90s life, cap 3, +0.8 minerals/s; seeks only inside Earth body vision (satellites do not guide drones) |
| Fighter Drone | 45 minerals, 90s life, cap 3, 12 damage / 0.8s (the battle unit); targets only inside Earth body vision |
| Energy Shield | Blocks 25% damage except laser/Lance beams, which bypass shields (fix211); upkeep 4 minerals/s; off at 0 minerals, recharges at 20 |
| Converter heal | Mass 15 HP/s, Quantum 22 HP/s, gas + energy efficiency required |
| Geothermal Plant | 180 energy at full HP → 0 at 20% HP and below |
| Collector | Range 3800; gain 1.5/s at Mercury orbit 2800 (break-even just outside it), 2.85 at 2400, 4.5 at 2000, 18.75 cap at 1500, zero at 3800 (fix213 x1.5) |
| Emergency thruster | 150% overdrive when sun-falling; squared drain 500*((power-1)/0.5)^2 mAs/s per thruster: 101%~0, 125%=125, 150%=500 |
| Entity mass | `radius² / 100 × density`; spawn Earth mass 25, max Earth 225 |
| Laser vs asteroids | Pierces mass ≤ 25, blocked by mass > 25 and by planets |

Player and bot weapon stats, production costs and upkeep are kept identical.
Bot behaviour differs (aim, stance, navigation), bot numbers do not.

## Repository layout

| Path | Purpose |
|---|---|
| `index.html` | Complete game client: canvas renderer, simulation, UI, sprites, solo bots |
| `worker.js` | Cloudflare Worker + Durable Object: rooms, Arena, server bots, validation, snapshots |
| `README.md` | This file |
| `CHANGELOG.md` | Proper version history: milestones + full commit appendix |
| `docs/DOCUMENTATION.md` | Architecture, mechanics, provenance, known gaps |
| `docs/BETA1_DESIGN.md` | Beta 1: 8-planet Arena + Solar Conquest team mode design and implementation plan |
| `wrangler.toml` | Cloudflare configuration |

One codebase only. The website is the runtime/visual benchmark. The Muse
artifact is an iframe wrapper around the same website, never a fork.

## Deploy

Cloudflare Pages serves the repository root on `main`; pushing `index.html`
deploys the client. The Worker must be deployed separately when `worker.js`
changes, then verified:

```sh
# client: push to GitHub main, wait for Pages, then check build id
curl -s https://orbitar-io.pages.dev/ | grep -o '2026-[0-9-]*-beta2-fix[0-9]*' | head -1
curl -s https://planetar-api.tsaisteven1119.workers.dev/health
```

Pages must report the newest slug; `/health` must match it whenever
`worker.js` changed (client-only fixes leave the Worker on its last slug).
Syntax-check
before every push:

```sh
python3 -c "import pathlib;s=pathlib.Path('index.html').read_text();a=s.index('<script>')+8;b=s.rindex('</script>');pathlib.Path('/tmp/client.js').write_text(s[a:b])"
node --check /tmp/client.js
cp worker.js /tmp/worker.mjs && node --check /tmp/worker.mjs
```

## Provenance labels

Constants in code and docs carry one of four labels:

- **VANILLA** — verified from the original game by decompilation or Wine VM play.
- **OVERRIDE** — explicit design choice for this remake, different from vanilla.
- **INFERENCE** — best-supported mapping, not yet directly verified.
- **UNVERIFIED** — placeholder/guess; do not present as vanilla.

Weapon damage/fire-rate values are OVERRIDE balance: vanilla turret ranges and
firing power were found, vanilla weapon damage was not isolated.

## Roadmap

1. **Beta 2 (live):** Solar Arena (Mercury → Neptune, moons,
   landing/Engineering, achievements) plus Sirius Assault (60-minute
   twin-star war). Current work is playtest fixes plus docs/achievements
   kept in step. Both mode timers only move while a human is in the mode
   (fix219); phones default to low performance mode with fullscreen play
   (the fullscreen lobby fits without scrolling, fix223). Chat safety and
   the privacy policy shipped in fix222.
2. **Solar Conquest:** two stars, two teams, capture opponent planets
   and star, defenders force attackers into their star. Design only;
   Sirius Assault shipped instead as the twin-star mode.
3. **Later:** shared simulation core, stronger server authority, accounts/stats,
   more star systems, colonisation if it proves fun.

See [`CHANGELOG.md`](CHANGELOG.md) for version history and
[`docs/BETA1_DESIGN.md`](docs/BETA1_DESIGN.md) for the Beta 1 plan.

## Current scale (Solar Arena, beta2)
Sun r1400; Mercury orbit 2800 r260; Venus 4000 r340; Earth spawn 5600–7200;
Mars 9000 r300; gas belt 11000 (width 1600); Jupiter 15000 r900; Saturn
22000 r800; Uranus 30000 r620; Neptune 40000 r600; boundary 50000
(leaving-system damage ramps beyond it). Lobby **How to play** documents
buildings/research/combat/exploration with icons; **Records** shows local
play records and 36 achievements in five groups (Exploration / Growth / Combat and survival / Sirius Assault / Vanilla classics) with progress labels (stored in this browser only). The eight Vanilla classics carry persistent counters: asteroid destroyed with a Kinetic Turret, hit by an asteroid, 1,000 asteroids destroyed, crash into the sun, satellite destroyed, 5 satellites owned at once, 100 satellites launched, satellite crashed into a planet.
