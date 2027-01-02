# orbitar.io — Documentation

**Project:** orbitar.io (GitHub repository `LunaticDes28/orbitar-io`,
Cloudflare Pages project `orbitar-io`; Worker `planetar-api`).
**Live:** https://orbitar-io.pages.dev/ (legacy
https://planetar-io-replica.pages.dev/ still works)
**API:** https://planetar-api.tsaisteven1119.workers.dev/health
**Current build:** Official 1.1 v1.1.0-fix377, protocol 9 (exact live slug: newest
`CHANGELOG.md` entry, must match Pages; API `/health` may lag on
client-only fixes and must match only when `worker.js` changes).
**Status:** Official 1.1 live. Solar Arena (Mercury→Neptune, moons,
landing/Engineering, Defense fork, Electrolyser, achievements/records,
6-hour refresh) plus Sirius Assault: shared online 60-minute twin-star war,
Sirius A vs Sirius B, planets as vision/force-field territory, anchors as
permanent siege, server-run capture/ending, fixed 5v5 bots with humans
extra on top, no team score (fix133 rules in §2.1).
Local CHANGELOG head fix377, Pages and Worker `/health` both fix377
protocol 9. Since fix230: 36 achievements,
death-drop split (fix231), persistent vanilla thruster (fix232),
chat safety + `privacy.html` (fix222), description stat bars for all
31 buildings / 20 research / 40 Help topics (fix273), tutorial rebuilt as
single-target action beats in the real Solar economy (fix285-342: 35 beats,
Battery charge demo, Kinetic Turret battle, Thrusters trajectory,
Collector research/build + try-collect observe ending, named icons with
.36em spacing (Build text only), adaptive contrast pointer, story
dialogue, progress reset V6; finishing unlocks chat and Sirius Assault; demolish full-refund once on the tutorial beat, quarter otherwise,
demo Turbine refund 12 / rebuild 50), power back to the coupled pool
(fix284, reverting the fix234 priority solver: generation + Battery
charge discharge, uniform slowdown percent. While a Battery releases stored charge to cover a shortage, performance is restored with 0% performance loss; when
charge is depleted, the shortage is no longer covered and building performance is reduced. While it
covers fully the HUD keeps the red power shortage
with yellow -0% under it, fix309/316/318; uncovered shortage
shows red negative performance-drop percent (-100% = all performance lost, fix314), mining drones
gather minerals (fix286), private player-session tracking (fix299, see
`privacy.html`), Entropy rises (fix300: empty safe, full destroys the
planet, Collector gathers starlight near a star to reverse Entropy,
Negentropy research; destroyed planets drop mineral and gas
shards only (fix349); floating mineral and gas shards are vanilla-like irregular bright
blobs in seeded variants, resource icons keep the Orbitar hexagon
and pentagon designs, and Magnet pulls loose mineral and gas shards
toward your planet and uses no power (fix350/fix351/fix352). Solar
ambient shards total 2500 mineral and 500 gas entities in bundle tiers 1, 5, 15 and 45 at ratio 80:17:6.5:1.5, visual sizes 15, 18, 21 and 24, refilling by same kind and tier (fix355); Magnet range 1000 and Ultra Magnet range 1600, each times Magnet count to the power 0.7; Gas Condenser 2.625 gas/s in the gas belt; Superconductivity unlocks Superconductor and neighbouring buildings use 1 power/s farther than 3800 from the star; you burn gas for fueling thruster, also burn gas for firing
Laser, and spend gas on buildings, research, upgrades, and rocket and
satellite launches), thruster gas 1.05/s at 100% and 1.575/s at 150% (fix308, bots
0.67942/s), Mass Converter grows and heals with power (fix310), Entropy/Mass/Health words coloured like their bars with no
icons (fix303). This file was last reconciled against code 2027-01-03 (Official 1.1, fix377);
where it and `CHANGELOG.md`/code disagree, code + changelog win.

Related: [`../README.md`](../README.md) ·
[`../CHANGELOG.md`](../CHANGELOG.md) ·
[`BETA1_DESIGN.md`](BETA1_DESIGN.md)

## 2.1 Sirius Assault rules (fix145 pace rework, reconciled to fix219)

- **Planets = vision territory + anchor charging.** 3 planets per star
  (A1-A3/B1-B3); A1 owned by Sirius A, B1 by Sirius B, A2/A3/B2/B3 neutral;
  all capturable including A1/B1. A captured planet gives the owner's whole
  team FOV over its whole orbit band (planet 1: 4950-9115, 2: 9115-13651,
  3: 13651-18000; band width proportional to radius+1000, radius 452/581/516
  = widths 4165/4536/4349, orbits 7033/11383/15825 at band centres, star
  separation 40000 (fix199), radial from that planet's star) in addition to
  own Earth + satellites. Enemies inside the band get -30% power
  production; no stacking, own band cancels.
- **Charging:** only your own planet charges your own anchor (A1→Aegis,
  A2→Lance, A3→Crown; fix199 — holding the enemy planet charges nobody, it
  only denies). Phase 2 at 180s cumulative held, phase 3 at 480s. NO phase
  down: losing the planet pauses charging, banked charge kept 100%.
  A Sampler landed on your own planet quickens phase charging +50% each,
  cap x2 (fix214). Charging also stalls while any enemy Earth is inside the
  planet ring (capturing or contested) and resumes when they leave/die. Destruction time x1/1.25/1.5 by phase. Mechanisms:
  Aegis P1 pulse push 2194/6s, P2 + thruster-spool suppression cap 40% 3s,
  P3 double-wave shockwall (wave2 +1.2s r3072, enemy projectiles crossing
  lose 50% speed); Lance P1 single 350, P2 piercing 350+175, P3 main shard
  350 + side shards 200+200 (fix202/204; beam bypasses shields, fix211);
  Crown power P1 aura 1600 own battery +40/s, P2 2600 +80/s
  + repair 5 Health/s + enemy drain 60/s, P3 nova 45s (6s capture shield
  halving anchor progress + push). Crown lock overrides phase:
  locked/invulnerable/dormant regardless of banked charge until Aegis+Lance
  destroyed or 45:00 forced unlock; earned phase activates on unlock.
- **Closing:** 44:00 warning; 45:00 A1/A2/B1/B2 explode (occupants ejected,
  150 damage, legacy dashed orbit rings remain), Crown forced unlock,
  Aegis/Lance phases freeze, A3 keeps charging. 45:00-48:00 smoothstep
  separation 40000->20500, boundary follows, A3 orbit 15825->7033, band
  4858-9207 (width kept 4349), shared client/Worker ephemeris with angle
  integral; comet tails, contracting rings + ghost trails, legacy rings
  faint for the rest of the match.
- **Spawn** is always the home belt 4200-4800 (outside outer anchor 3871,
  below band-1 inner radius 4950). Safe-spawn picker: 300s periapsis at
  least 2300 is a threshold, separation from other Earths decides among
  safe spawns (fix219). No planet score.
- **Capture:** Earths only in the ring. Contribution 1x-3x by mass, landed
  x1.5 (landed with Sampler 2.25x, fix213; Sirius Sampler surveys, no
  samples/Engineering), teammates diminishing, cap 4x. Both teams =
  complete stall. Planet
  base times 75/90/120s. Owner alone rewinds, empty ring holds (no natural
  decay), 100% flips owner.
- **Anchors = permanent siege:** Aegis 3871 (300s), Lance 3226 (420s),
  Crown 2581 (600s) at 1x phase 1. Progress never rewinds/decays; owners
  stall only by entering the ring. 100% destroys for the match; Crown
  destroyed wins immediately.
- **No team score.** Leaderboard team row: 3 columns, anchor icon above its
  charging planet dot; shaded wedge enemy capture, pips phase, no outer ring; charge to next
  phase, 3 phase pips, planet dot owner colour with capture conic +
  charging pulse. Top 5 players per team + own row. Public Assault is fixed 5v5 bots with humans extra;
  Sandbox/local Assault is 10v10 bots + human.
- **Ending:** 60 minutes; timeout = weighted anchor progress
  (100/200/300, max 600, exact tie draw). Grand 60s settlement overlay,
  server settlement phase broadcast, then fresh match full reset.
- **Instances/timers:** Arena on ArenaRoom, Sirius on Room (fix189/193
  instance names in CHANGELOG). Both mode timers only move while a human
  is in the mode (fix219): empty Sirius pauses whole (empty >5m = fresh
  match on join), empty Solar pauses its 6h cycle (empty >30m = fresh
  cycle), settlement always finishes then waits paused at full time.
  Quota discipline (fix218): no empty-room alarm, lobby state cached 5s,
  lobby poll 6s and stops in hidden tabs, checkpoints 60s.

## 1. Operating rules

1. **One codebase.** GitHub `main` is the single source of truth. Cloudflare
   Pages serves `index.html`; the Worker serves multiplayer. The Muse
   artifact is an iframe wrapper around the website, never a fork. Forking
   caused the 2026-12-25 "something updated, something not" defects.
2. **Website is the benchmark** for runtime, visuals and FPS. The Muse
   iframe is capped near 30fps; do not optimise the website to chase it.
3. **Vanilla first, overrides labelled.** Mechanics follow the original game
   where verified by decompilation or Wine VM play. Deliberate changes are
   labelled OVERRIDE in code comments and here.
4. **Player = bot numbers.** Weapon damage/rates, production costs, upkeep,
   Health and Entropy rules are identical for players and bots. Bot *behaviour*
   (aim lead, stance, navigation, sun-peaceful recoil gate) may differ.
5. **Push and verify.** Every finished change is pushed, Worker deployed if
   `worker.js` changed, and Pages build id checked live (plus API `/health`
   when the Worker changed; client-only fixes may leave it one slug behind)
   before it is reported as live. Blockers are reported immediately, never
   silently stalled.
6. **Art:** m28 flat-polygon style. Symmetrical smooth buildings, flat fill,
   darker shade stroke (`shade(fill, .81)`), no near-black borders, no glossy
   sprites. Cards are square and icon-dominant; cost top-left, power
   bottom-left, name at bottom. Card text size is not tuned unless it does
   not fit.

## 2. Architecture

```text
GitHub repo (single source)
  index.html   client: canvas render, simulation, UI, sprites, solo bots
  worker.js    Cloudflare Worker + Durable Object Room
  README.md / CHANGELOG.md / docs/
        |
        +-- Cloudflare Pages   orbitar-io.pages.dev  (client; legacy planetar-io-replica.pages.dev also live)
        +-- Cloudflare Worker  planetar-api...workers.dev     (multiplayer)
        +-- Muse artifact      iframe wrapper around Pages    (preview only)
```

### Client (`index.html`)

- Vanilla JS + canvas, no build step. Fixed-step simulation (`H_STEP = 1/60`)
  with render interpolation.
- Modes: Play/Arena (public room), Singleplayer (local bots), Room code,
  Sandbox (password-gated local test mode, full unlock, invulnerable toggle;
  records/achievements do not count there).
- Player planet is client-simulated; damage to other planets is predicted
  locally at projectile surface hit and confirmed through the Worker.
  A predicted Health ceiling prevents stale snapshots from re-adding Health
  (deduct → readd → deduct flicker, fixed in proto8).
- Projectile bodies: bullets/rockets are physical bodies; damage, knockback
  and FX happen at actual surface contact, never pre-launch estimation.
- Update pill: when the API reports a newer build, the client offers a
  cache-busting reload.

### Worker (`worker.js`)

- Cloudflare Worker with Durable Object `ROOMS` / class `Room`, WebSocket
  hibernation, SQLite-backed event log.
- Rooms: public `ARENA`, private room codes. Identity/session restore,
  duplicate-tab handling, name de-duplication, idle extrapolation, tombstone
  restore with dead/sun-crashed guard.
- Server bots: 8 bots simulated in the Worker for room modes with the same
  economy/weapon/cost rules as players; abstract production timers for
  satellites/drones, projectile bodies for bot shots.
- Validation: payload clamps, weapon slot/tech checks, damage caps, rate
  buckets (events 30/s, pair damage 600/s, received 900/s), shot relay dedup.
- Protocol: `proto` / `minProto` in health and snapshots; current proto is 9.

### Known architecture limits

- Human planet state is still substantially client-authoritative (validated
  and clamped, not fully server-simulated). A shared simulation core is the
  long-term fix; it is not required for Beta 1 if validation is extended to
  teams/capture/discovery.
- Bot satellites/drones in room mode are abstract timers + projectile events,
  not rendered orbiting bodies for other players. Solo mode renders bodies.
- Bot laser does not yet pierce/block on asteroids like the player laser.
  Worker asteroids are not simulated identically to client asteroids.

## 3. World and physics (Solar Arena)

| Constant | Value | Provenance |
|---|---|---|
| Sun radius | 1400 | OVERRIDE scale |
| Solar system | Mercury orbit 2800 r260, Venus 4000 r340, Earth spawn 5600–7200, Mars 9000 r300, gas belt 11000 w1600, Jupiter 15000 r900, Saturn 22000 r800, Uranus 30000 r620, Neptune 40000 r600 | OVERRIDE; discovery score 500/700/1200/2500/4000/6500/10000 |
| Moons | 6 roaming, r48, 750 Health, orbits 6000+4800k; captured moon +3 slots, orbits planet at radius+180, omega 0.22 rad/s; owned moon cannot be robbed | OVERRIDE |
| Spawn planet radius | 50, grows with slots (15 Earth + 3 moon = 18 max) | OVERRIDE scale |
| Far boundary | 50000; leaving-system damage ramps beyond it, max 100 DPS | OVERRIDE |
| Fog/vision | World visible only inside union of own Earth + own satellite FOV (satellite 1200, stable captured 1800, drones contribute no vision and recognise targets only inside Earth body vision (satellite FOV does not guide them)); enemy satellites never shine through fog | OVERRIDE |
| Trajectory | Gravity curve with first-impact cross only (grey): stops predicting at first body/star impact, no collision/bounce/ghost prediction; known Sirius planets always included regardless of fog (fix198); landed = no trajectory; landing light separate close-range indicator (green guarantees a gentle landing) | OVERRIDE |
| Gravity | `g(r) = 470 / r^0.7 + 50.6·exp(-(r-575)/170)`, accumulation `g/I`, `I = 4/3` | OVERRIDE tuned; vanilla `mu=800` in ms units |
| Entity mass | `radius² / 100 × density` | OVERRIDE, Beta 1 foundation |
| Earth density / mass | 1.0; mass 25 at spawn → 225 at max | OVERRIDE |
| Normal asteroid | Radius scales with spawn region (~7–21 inner, ~19–57 belt, cap ~26–78 outer), density 0.8; radial bands 1800–45000 maintained, belt richest | OVERRIDE |
| Massive asteroid | 5 distributed inner/spawn/belt/outer, radius/Health/loot scale with region, drops 24 pieces scaled by size | OVERRIDE |
| Laser asteroid rule | Pierces mass ≤ 25; blocked by mass > 25 and planets | OVERRIDE |
| Collision | Swept disc collision, impulse, restitution ≈0.22, damage capped, shake ∝ damage | OVERRIDE; vanilla elastic impulse verified |
| Buildings | No individual Health/hitbox; all damage hits the planet | VANILLA |

Beta 1 replaces the single-star arena layout with orbiting solar-system
planets. Entity mass/density is the foundation for planet gravity, collision
and laser blocking there. See `BETA1_DESIGN.md`.

## 4. Economy and growth

- Spawn: 5 empty slots, minerals/gas starting stock, Entropy 0:00 / 30:00.
- Passive minerals ≈1/s. Extractor +2.8/s, Ultra Extractor +7.5/s before
  power efficiency. Gas Condenser 1.05/s, 2.625/s inside the belt (moon belt 1.575/s).
- Power: buildings generate/use per second; efficiency scales production,
  research, upgrades, converter and Collector. Excess power production is converted into charge, stored in a Battery. Stored charge is released to cover a shortage, and is spent on rocket launches and thruster overdrive. Charge has no unit; Battery holds 5000 (OVERRIDE; vanilla 1500). While a Battery releases stored charge to
  cover a shortage, performance is restored with 0% performance loss. When charge is depleted,
  the shortage is no longer covered and building performance is reduced. Rocket launch and emergency overdrive draw
  stored charge. Powered animations/HUD use visual hysteresis (off after 2s
  empty while short, restore >100 or .5s surplus) so production
  oscillating around use does not flicker; gameplay efficiency is exact.
- Mass: vanilla scale. Spawn mass 15626, slot thresholds in the
  `SLOT_MASS` table (6 slots at 22799 up to 15 slots at 271854, also
  shown in Help Grow), max 271854 at 15 slots. Mass Converter 250 Mass/s, Quantum 370 Mass/s
  (remake rates; vanilla 320/416 in §7), power only, 0 gas (fix310).
- Health cap: 1000 at 5 slots → 1250 at 15 slots. Heal only from converters:
  Mass 15 Health/s, Quantum 22 Health/s. No base heal. Heal never resurrects Health≤0.
- Entropy: rises with time, full destroys the planet (fix300); time to
  full **30 min at 5 slots → 60 min at 15 slots** (+3 min/slot).
  Rise scales with mass; Collector gathers starlight near a star to
  reverse Entropy
  (outer range 3800; collection radius about 2979 at full power, near
  Mercury orbit 2800, pulled closer when power is short; gain 1.65/s at
  2800, 3.135 at 2400, 4.95 at 2000, 20.625 cap at 1500, zero at 3800;
  fix370 +10%).
- Research: 20 technologies (each unlocks exactly one building; effect only
  while that building is placed — no passive/stat-booster tier), upfront cost, no refund on cancel, paid research
  restarts free. Upgrades: 40s job, cost 4.5× minerals / 1.5× gas, converts
  every placed building of that type. Building an upgraded tier directly
  costs its normal base price.
- Demolish refund: 25% (VANILLA structure).

## 5. Combat and production costs

Weapon damage/fire rates are OVERRIDE balance. Vanilla turret ranges
(Kinetic 200, Machine 100), aim tolerance and firing power costs were found;
vanilla weapon damage was not isolated in decompilation.

| Weapon | Damage | Rate | Operating cost |
|---|---:|---:|---|
| Kinetic Turret | 15 | 0.20s | arc ±80° total 160°, magazine 50 ammo, 5s reload with barrels retracted, sustained 50.68 DPS; faint ball ring blue ammo/yellow reload |
| Twin Turret | 12 | 0.12s | arc ±80° total 160°, magazine 80 ammo, 5s reload with barrels retracted, sustained 66.30 DPS; faint ball ring blue ammo/yellow reload |
| Laser Turret | 5/tick | 0.10s tick | 1 gas/s per laser while firing; arc ±80° total 160° |
| Rocket Launcher | 100, splash 100: 100→25 | 4s | launcher 0/s, 30 minerals + 15 gas + 700 charge per launch (fix212), Battery required, crashes into enemy drones/satellites; aim any direction, launch head clamped ±120° total 240° from launcher slot normal then homing steering; 15s life, 50 Health (3 Defense hits) |
| Satellite | 6 | 0.8s | Production 40m + 10g (moon −40%), no life limit, cap 5/launcher; vision 1200 / stable 1800 |
| Defense Turret | 20 | 1.0s ÷ turrets | Kinetic fork vs Twin (500m 50g vs 790m 75g); auto-intercept rockets > fighter > mining, never planets/satellites (only offense turrets destroy satellites); arc ±120° total 240°, magazine 30 ammo, 10s reload with barrel retracted, sustained 15.38 DPS; faint ball ring blue ammo/yellow reload |
| Mining Drone | +0.8 minerals/s | — | Production 30m, 90s life, cap 3 |
| Fighter Drone | 12 | 0.8s | Production 45m, 90s life, cap 3; the dedicated battle unit |
| Shield | Blocks 25%, except laser + Lance beams bypass it (fix211) | Shield Generator building placed (Power Shields research unlocks it; no effect without the building) | Upkeep 4 minerals/s; off at 0, recharge at 20 |

- Manual fire: every turret whose arc can aim at the cursor fires on its own
  cooldown. Barrel mouth and facing are calculated per slot; machine-gun twin
  mouths alternate. Barrel sway starts from the last in-arc angle.
- Rocket homing: boost straight .35s, then turn-rate-limited velocity
  steering to predictive intercept, proximity fuse on point/small
  targets. Launch is not arc-gated like a fixed turret: nearest
  launcher fires, head clamped to disc-clearing cone, lock must be
  near cursor. 15s life, 50 Health. Splash includes the owner if
  standing in the blast.
- Laser: thin blue core / cyan glow. Pierces light asteroids with entry glow,
  blocked endpoint blast on large masses and planets.
- Shield hysteresis: off at 0 minerals, upkeep stops, extractor income
  accumulates, shield recharges at 20 minerals. No on/off flicker.
- Bots use identical stats/costs/upkeep and fire per-slot. Bot-only behaviour:
  aim lead, fight/truce/flee stance, sun-peaceful recoil gate near the star,
  collect dive, upgrade/research sequence.

## 6. Buildings and research

31 buildings (ids 1–22, 28–36; incl. Geothermal 21, Gravity Tractor 22,
Shield Generator 28, drone factories 29/30, Defense Turret 31,
Electrolyser 32, Sampler 33, Ultra Battery 34, Ultra Magnet 35,
Superconductor 36) and 20 technologies.
Landing on a discovered planet is binary attached/detached: capture locks the surface normal, no settle slide, two Earths keep respective landing positions, detach only when crash momentum gives at least 15 velocity change or by takeoff charge. Sampler collects its special resource;
5 engineers a permanent Engineering upgrade (7 planets). In-game
**How to play** (Basics/Resources/Buildings/Research/Combat/Exploration/
Game mode with selectable Solar/Sirius, Records) is the player-facing
source (concise icon rows; Sample Analysis after Optics; Electrolysis and Negentropy are separate early branches (Gas Condensation and Mass Conversion)). **Records** holds 36 local
achievements grouped Exploration/Growth/Combat and survival/Sirius
Assault/Vanilla classics (Exploration includes Sun Skimmer: net Entropy reversal with a Collector, powered gain past break-even; Sirius: planet capture, anchor destroyed,
anchor phase 3, alive at the 45:00 closing, match win; Vanilla classics,
fix230: destroy an asteroid with a Kinetic Turret, get hit by an
asteroid, destroy 1,000 asteroids, crash into the sun, destroy a
satellite, own 5 satellites at once, launch 100 satellites, satellite
crashes into a planet), with progress sublabels (kills, best score,
longest survival, discoveries, Engineering, technologies, slots, and
every Vanilla-classics counter) plus kills/asteroids-destroyed/
satellites-launched stats. Vanilla counters persist in localStorage
(`planetarRecords.van`), count only player-caused/player events (bot
events, visual-only projectile replays and rejoin satellite restore
never count; own-5 is best simultaneous ownership), and need no Worker
sync;
Sandbox excluded. Chat: Enter opens, Tab team/all, profanity masked
server+client (fix222), Settings Chat On/Off toggle + privacy policy
link; Help's Chat and settings card documents it (fix224). Phone play:
landscape layout, fullscreen button (fullscreen lobby auto-fits without
scrolling, fix223), low performance mode default on for phones
(Settings toggle). Costs/power are in `index.html` (`BLD` / `TECH` tables) with
provenance comments. Notable overrides:

- Wind Turbine +75/s (Super 100, Ultra 125). Battery 5000 (vanilla 1500).
- Geothermal Plant: invented building; 180 power at full Health → 0 at 20% Health.
- Shield: research unlocks the Shield Generator building; effect only while placed (research = building), balance above.
- Mining/Fighter Drones: tech existed as dead research until proto8-costs
  implemented production, orbit, mining income and fighter fire.
  Fighter Drones needs Lasers and Satellites, beside Mining Drones from
  Rockets and Satellites (fix348). This equal-tier drone choice is an
  Orbitar improvement, not vanilla behaviour.
- Observatory/Magnet magnitudes are partly INFERENCE; verify against VM
  before presenting as vanilla.
- Kinetic/Machine firing power draw is known from vanilla/VM but not charged
  as a separate firing cost in the remake.

## 7. Provenance summary

### VANILLA (decompile / VM verified)

- Building/research tables and prerequisites except the fix348 Fighter
  Drones Orbitar improvement above, research upfront/no refund,
  upgrade duration 40s, demolish refund structure.
- Spawn mass 15626, converter 320/s, Quantum 416/s, slot mass thresholds.
- Camera zoom clamp `[0.017, 0.7]`, drop totals `mass/80` minerals,
  `mass/300` gas (remake uses `mass/240`, fix192), death split up to
  12 mineral shards / 8 gas shards only (fix231 split, fix349 removal
  of the third drop kind: integer amounts, remainder spread +1, each
  kind sums exactly to its total;
  shards are client-local, never Worker-synced), Entropy empty at spawn with 30:00 to full,
  far damage 100/s.
- Buildings have no individual health. Research icons match building designs.
- VM build order and upgrade catalogue measured repeatedly
  (Wind→Super, Extractor→Ultra, Mass→Quantum, Kinetic→Machine).

### OVERRIDE (deliberate remake choices)

- Beta1 world scale, sun r1400, gas belt 11000, far boundary 50000.
- Wind +75/s, Battery 5000, upgrade job 4.5×/1.5× costs.
- All weapon damage/rates, production costs, shield effect/upkeep,
  geothermal plant, drone behaviour, emergency thruster overdrive.
- Entity mass/density model, laser pierce threshold, rocket splash.
- Collector curve/range, maximum Entropy 30→60 min by slots, Health cap by slots.
- 8 bots, `(bot)` name suffix, formula tuning.

### INFERENCE / UNVERIFIED

- Vanilla weapon damage, turret manual-fire exact behaviour, recoil magnitude.
- Asteroid spawn mass/content initial values, thruster stored-field refill.
- Satellite/observatory/drone exact vanilla mechanics and dt units.
- Slot drag tolerance, server dt fixed vs variable in the original.

Decompilation is about 88% of target constant groups; remaining items have
diminishing returns versus VM measurement.

## 8. Verification discipline

- Syntax-check client script and Worker module before push.
- Push client to GitHub `main`; deploy Worker separately when changed.
- Verify Pages build id matches the newest slug; API `/health`
  build/proto/minProto must match when `worker.js` changed (client-only
  fixes may leave the Worker one slug behind, noted in CHANGELOG).
- Comment-swallow defect class: an inline `//` comment once swallowed the
  rest of a line and silently killed collision/entity-mass code. Audits scan
  for code after `//` on the same line and verify call sites execute.
- User play reports outrank builder claims. Screenshot/video evidence of a
  defect reopens the fix even if a harness passed.

## 9. Known gaps (Official 1.1)

1. Bot laser asteroid pierce/block parity (worker asteroid simulation).
2. Room-mode bot satellites/drones are abstract counts, not rendered bodies.
3. Human state not fully server-authoritative.
4. Observatory/magnet exact magnitudes; kinetic/machine firing power cost.
5. Landing/trajectory feel still in playtest iteration (see CHANGELOG fix
   series); portrait leaderboard compact top5+you since fix78 (play verify pending).
6. Legacy `planetar-io-replica.pages.dev` link and `planetar-api`
   Worker name retained for compatibility; repo/Pages/game are
   orbitar.io since fix75.

## 10. Next

Official 1.1 is live: Solar Arena plus Sirius Assault (two systems, two teams,
60-minute matches, Stellar Anchors). Design history: [`BETA1_DESIGN.md`](BETA1_DESIGN.md). New designs/expansions
are previewed and approved before going live; asked-for fixes deploy fast.
