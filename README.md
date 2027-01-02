# Orbitar

A browser remake and evolution of m28's **planetar.io**: you are a living planet
orbiting a star. Build on your surface, research technology, grow by converting
mass, gather starlight near the star to reverse Entropy, fight other planets with turrets, lasers,
rockets, satellites and drones — and do not fall into the sun.

- **Play:** https://orbitar-io.pages.dev/ (legacy link https://planetar-io-replica.pages.dev/ still works)
- **Multiplayer API:** https://planetar-api.tsaisteven1119.workers.dev/health
- **Live build:** Official 1.1 update,
  `2027-01-03-v1.1.0-fix377`, protocol 9. Canonical address for now is
  https://orbitar-io.pages.dev/ and the legacy mirror stays live. The
  orbitar.eu.org application is waiting for manual approval.
- **Records and Help:** 36 achievements
  (fix230), death-drop split (fix231), persistent vanilla thruster
  (fix232), descriptions with stat bars for all 31 buildings / 20 research
  / 40 Help topics (fix273), and the tutorial rebuilt as single-target
  action beats in the real Solar economy (fix285-342: 35 beats with a
  Battery charge demo, simple Kinetic Turret battle before Thrusters,
  Collector research/build and a try-collect ending, named icons in every
  beat, adaptive highlight pointer and story dialogue; finishing it
  unlocks chat and Sirius Assault).
- **Entropy and shards:** Entropy rises (fix300): empty is safe, full destroys the planet; a
  Collector gathers starlight near a star to reverse Entropy, research
  Negentropy. Destroyed planets drop mineral and gas shards
  only (fix349). Floating mineral and gas shards are vanilla-like irregular bright
  blobs in seeded variants, while resource icons keep the Orbitar
  hexagon and pentagon designs, and Magnet pulls loose mineral and
  gas shards toward your planet and uses no power (fix350/fix351/fix352).
  Ambient shards total 2500 mineral and 500 gas entities in bundle
  tiers 1, 5, 15 and 45 at ratio 80:17:6.5:1.5, visual sizes
  15, 18, 21 and 24, refilling by same kind and tier (fix355).
  Magnet range is 1000 times Magnet count to the power 0.7. Ultra
  Magnet range is 1600 times Magnet count to the power 0.7. Gas
  Condenser gathers 2.625 gas/s in the gas belt. Superconductivity
  unlocks Superconductor. Neighbouring buildings use 1 power/s
  farther than 3800 from the star. You burn gas for fueling thruster. You also burn gas for
  firing Laser, and spend gas on buildings, research, upgrades, and rocket
  and satellite launches.
  Thruster gas is 1.05/s at 100% thrust, 1.575/s at 150%
  overdrive (fix308; bots 0.67942/s); Mass Converter grows and heals with power (fix310). Entropy/Mass/Health words are coloured
  like their bars, no icons (fix303).
- **Power and charge:** Power is the coupled pool again (fix284,
  reverting the fix234 priority solver): supply = generation + Battery
  charge discharge, every building slows by the same percent in shortage,
  Excess power production is converted into charge, stored in a Battery. Stored charge covers shortages, rockets, and overdrive. While a Battery releases stored charge to cover a shortage, performance is restored with 0% performance loss; when
  charge is depleted, the shortage is no longer covered and building performance is reduced. While it
  covers fully the HUD keeps the red power shortage with yellow -0% under it
  (fix309/316/318); uncovered shortage shows red negative performance-drop percent (-100% = all performance lost, fix314). Mining drones gather
  minerals (fix286). Player sessions are tracked privately for
  operations (fix299; see `privacy.html`).
- **Current build:** v1.1.0-fix377 (protocol 9); the exact live slug is the
  newest entry in [`CHANGELOG.md`](CHANGELOG.md) and must match Pages before a
  release is called live. Client-only fixes do not redeploy the Worker, so API
  `/health` may report an older slug; it must match when `worker.js` changes.
- **Status:** Official 1.1 is live. Solar Arena: Mercury→Neptune solar system
  (Earth orbit is the spawn zone), moons, binary landing lock + Sampler/Engineering,
  Defense Turret fork, Electrolyser, achievements/records, 6-hour refresh.
  Sirius Assault: shared online 60-minute twin-star war, Sirius A vs Sirius B.
  Fighter Drones needs Lasers and Satellites, beside Mining Drones from
  Rockets and Satellites. This equal-tier drone choice is an Orbitar
  improvement, not vanilla behaviour (fix348).
  Planets are vision territory (3 per star, A1-A3/B1-B3; A1/B1 start owned,
  all capturable; a captured planet reveals its whole orbit band
  4950-9115/9115-13651/13651-18000 (band width proportional to radius+1000,
  widths 4165/4536/4349, orbits 7033/11383/15825 at band centres, separation
  40000) and enemies in the band lose 30% power production; spawn belt
  4200-4800 sits below band 1 (inner edge 4950), outside every band). Holding
  a planet charges your own anchor (A1→Aegis, A2→Lance, A3→Crown; phase 2 at
  180s held, phase 3 at 480s, no phase down, charging stalls while an enemy Earth is in the planet ring, destruction time ×1/1.25/1.5).
  Anchors are permanent siege inward: Aegis 3871, Lance 3226, Crown 2581
  (locked/dormant until the other two are destroyed or 45:00 closing);
  Crown destroyed wins, otherwise weighted anchor progress (100/200/300)
  decides at 60 minutes. At 45:00 A1/A2/B1/B2 explode and the stars close
  40000→20500 by 48:00, dragging A3/B3 to orbit 7033. No team score. Public Assault is fixed 5v5 bots with humans extra; Sandbox Assault is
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
  a single-target action-beat starting tutorial in the real Solar economy
  (35 beats, one ring target and one short label per beat; demolish step
  refunds in full once, normally a quarter; must finish to unlock chat and Sirius
  Assault) covering build order, power shortage/charge, simple Turret
  battle, Thrusters trajectory, and Entropy/Collector at the end.
- **Research:** open Research; some buildings and systems need technology first.
  Upgrades convert every placed building of that type after a 40s job.
- **Move:** drag in the Thrusters panel to set direction and power, then
  release — thrust stays on with the panel closed, like the original, and
  keeps burning gas. Open the panel and drag back into the centre ring (or
  tap the centre) to reset thrust to zero. Emergency overdrive to 150%
  unlocks only when falling into the sun and drains battery charge.
- **Fight:** hold/click to fire every turret whose arc can aim at the cursor.
  Guns, laser and rockets are manual; satellites and fighter drones are automatic.
- **Survive:** Entropy always rises; full Entropy destroys your planet.
  A Collector gathers starlight near a star to reverse Entropy
  (outer range 3800; inside the collection radius, about 2979 at full
  power near Mercury orbit, Entropy falls, stronger closer to the star). Time to full Entropy grows from **30 minutes at 5 slots to
  60 minutes at 15 slots**. Destroyed planets
  split into up to 12 mineral shards and 8 gas shards only (fix349) —
  minerals mass/80, gas mass/240 — collectable by moving over them or
  Magnet pull of loose mineral and gas shards (mining drones gather
  minerals).
- **Grow:** Mass Converter / Quantum Mass Converter turn power into mass,
  slots and healing. There is no passive base heal.
- **Chat:** unlocks after the tutorial; Enter opens chat, Tab switches team/all, Enter sends. Profanity in
  chat and player names is masked automatically (never blocked); Settings has
  a remembered Chat On/Off toggle and links the privacy policy (`privacy.html`).

## Balance snapshot (Official 1.1; CHANGELOG wins on conflict)

| System | Value |
|---|---|
| Health cap | 1000 at 5 slots → 1250 at 15 slots, player = bot |
| Kinetic Turret | 15 damage, 0.20s, arc ±80° total 160°, magazine 50 ammo, 5s reload with barrels retracted, sustained 50.68 DPS; faint ball ring blue ammo/yellow reload |
| Twin Turret | 12 damage, 0.12s, arc ±80° total 160°, magazine 80 ammo, 5s reload with barrels retracted, sustained 66.30 DPS; faint ball ring blue ammo/yellow reload |
| Laser Turret | 5 damage per 0.10s tick, 1 gas/s per laser while firing, arc ±80° total 160° |
| Rocket | 100 damage, splash radius 100 decaying 100 → 25, 4s cooldown, launcher 0/s, 30 minerals + 15 gas + 700 charge per launch, crashes into enemy drones/satellites; aim any direction (launch head clamped ±120° total 240° from launcher, then homing steering), 15s life, 50 Health (3 Defense hits) |
| Satellite | 6 damage / 0.8s (exploration-first); production 40 minerals + 10 gas (moon launcher −40%), no life limit, cap 5/launcher; vision 1200, stable captured orbit 1800; red dot navigating, blue dot stable (own satellites only) |
| Defense Turret | Kinetic upgrade fork instead of Twin Turret (500m 50g vs Twin 790m 75g, one only, permanent); auto-intercepts rockets > fighter drones > mining drones (never planets/satellites; only offense turrets destroy satellites); damage 20, arc ±120° total 240°, range 320 + planet radius, magazine 30 ammo, 10s reload with barrel retracted, sustained 15.38 DPS; faint ball ring blue ammo/yellow reload |
| Moon | 6 roaming moons, 750 Health; capture needs Gravity Manipulation research + Gravity Tractor building; +3 slots on the moon (15 Earth + 3 moon = 18 max); owned moon cannot be robbed; enemy fighter drones can attack it (priority Earth > moon > fighter drone > mining drone; drones/satellites never target satellites) |
| Landing / Engineering | Binary landing lock at the capture surface normal, no settle slide; land slowly on a discovered planet; Sampler (Sample Analysis research) collects its special resource; 5 of a resource engineers a permanent Earth upgrade (7 planets, Mercury→Neptune) |
| Electrolyser | Electrolysis research → Electrolyser building: converts minerals to gas anywhere; Gas Condenser is faster inside the gas belt |
| Mining Drone | 30 minerals, 90s life, cap 3, +0.8 minerals/s; seeks only inside Earth body vision (satellites do not guide drones) |
| Fighter Drone | 45 minerals, 90s life, cap 3, 12 damage / 0.8s (the battle unit); targets only inside Earth body vision |
| Shield | Blocks 25% damage except laser/Lance beams, which bypass shields (fix211); upkeep 4 minerals/s; off at 0 minerals, recharges at 20 |
| Converter heal | Mass 15 Health/s, Quantum 22 Health/s, power efficiency required |
| Geothermal Plant | 180 power at full Health → 0 at 20% Health and below |
| Collector | Outer range 3800; collection radius about 2979 at full power; gain 1.65/s at Mercury orbit 2800, 3.135 at 2400, 4.95 at 2000, 20.625 cap at 1500, zero at 3800 (fix370 +10%) |
| Emergency thruster | 150% overdrive when sun-falling; squared drain 500*((power-1)/0.5)^2 charge/s per thruster: 101%~0, 125%=125, 150%=500 |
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
curl -s https://orbitar-io.pages.dev/ | grep -o '2027-[0-9-]*-v1.1.0-fix[0-9]*' | head -1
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

1. **Official 1.1 (live):** Solar Arena (Mercury → Neptune, moons,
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

## Current scale (Solar Arena, Official 1.1)
Sun r1400; Mercury orbit 2800 r260; Venus 4000 r340; Earth spawn 5600–7200;
Mars 9000 r300; gas belt 11000 (width 1600); Jupiter 15000 r900; Saturn
22000 r800; Uranus 30000 r620; Neptune 40000 r600; boundary 50000
(leaving-system damage ramps beyond it). Lobby **How to play** documents
buildings/research/combat/exploration with icons; **Records** shows local
play records and 36 achievements in five groups (Exploration / Growth / Combat and survival / Sirius Assault / Vanilla classics) with progress labels (stored in this browser only). The eight Vanilla classics carry persistent counters: asteroid destroyed with a Kinetic Turret, hit by an asteroid, 1,000 asteroids destroyed, crash into the sun, satellite destroyed, 5 satellites owned at once, 100 satellites launched, satellite crashed into a planet.
