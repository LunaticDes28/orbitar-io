# Changelog — Orbitar

Version history for the remake. Dates/times are HKT. Build ids in the client
look like `2026-12-26-proto8-fuelcap`: date + prototype generation + change slug.
Protocol version is separate (`proto` / `minProto` in the API health response);
clients older than `minProto` are told to reload.

> Honesty rule: a version row says what changed and how it was verified.
> "Deployed" means Pages + API build ids were checked live. It does not mean
> the user has accepted the feel in play; acceptance is stated separately.

## 2027-01-03-v1.1.0-fix377 — Official 1.1 update

- Help accuracy fixes: landing now says touchdown locks to the landing
  point at once with no sliding (binary landing, fix366), Solar Help
  counts the seven discoverable planets Mercury to Neptune instead of
  eight, and Magnet / Ultra Magnet descriptions say range starts at
  1000 / 1600 and grows with each Magnet instead of a fixed range.
  The Magnet build card gains the same range-grows note Ultra Magnet
  already had.
- Documentation readability: the README opening wall is split into
  Live build / Records and Help / Entropy and shards / Power and
  charge bullets with the same facts, the design-doc status header
  anchor sentences are back in order, and stale Gas Condenser belt
  comments now say 2.625 gas/s. Historical changelog entries unchanged.
- Client + Worker fix377 protocol 9.

## 2027-01-02-v1.1.0-fix376 — Official 1.1 update

- Records achievement tiles with zero progress now show their condition
  with a lock, instead of a progress label such as 0 / 7 with the
  in-progress badge. The half-filled badge and progress label appear
  only once progress has actually started. Tapping a tile still shows
  the condition and exact progress.
- Documentation stale fixes: reconciled-build line, design-doc status,
  Collector gain wording, garbled fixed-5v5 sentences, charge wording,
  and the Electrolysis/Negentropy research-branch wording. Historical
  changelog entries unchanged.
- Client + Worker fix376 protocol 9.

## 2027-01-02-v1.1.0-fix375 — Official 1.1 update

- Entropy Reversal research is renamed **Negentropy**. Mechanics are
  unchanged: it still needs Mass Conversion, costs 50 minerals and
  50 gas, and unlocks the Collector, which gathers starlight near
  a star to reverse Entropy. Current research, tutorial, Help,
  README, and documentation wording use Negentropy; historical
  changelog entries keep the old name.
- Client + Worker fix375 protocol 9.

## 2027-01-02-v1.1.0-fix374 — Official 1.1 update

- Superconductor neighbours now use exactly 1 power/s away from
  the sun, instead of 10% of normal power. Zero-power buildings
  stay at 0. A neighbouring Thruster stays at 1 power/s total
  while firing, with no firing extra. Inside 3800 neighbours use
  normal power. Client and Worker parity.
- Client + Worker fix374 protocol 9.

## 2027-01-02-v1.1.0-fix373 — Official 1.1 update

- Magazine ring now circles the turret base ball only, with a faint
  white whole-circle track under the progress arc. Colours are kept
  simple: blue for ammo at every level, yellow for reload progress.
  No orange or red low-ammo state.
- Client + Worker fix373 protocol 9.

## 2027-01-02-v1.1.0-fix372 — Official 1.1 update

- Ultra Magnet gold coil bands are split: one band on each red/blue
  head, with no gold connection across the middle gap.
- Client + Worker fix372 protocol 9.

## 2027-01-02-v1.1.0-fix371 — Official 1.1 update

- Kinetic, Twin, and Defense turrets now have magazines: Kinetic
  50 ammo with a 5s reload, Twin 80 ammo with a 5s reload, and
  Defense 30 ammo with a 10s reload. Barrels retract into the base
  while reloading and the turret cannot fire. The ring around each
  base shows ammo, then yellow reload progress. Sustained DPS at
  full power is Kinetic 50.68, Twin 66.30, and Defense 15.38;
  burst DPS inside a magazine is unchanged.
- Client + Worker fix371 protocol 9.

## 2027-01-02-v1.1.0-fix370 — Official 1.1 update

- Kinetic Turret, Twin Turret, and Laser Turret firing arcs stay
  ±80° total 160° unchanged. Defense Turret stays ±120° total 240°.
  Rocket Launcher launch head is now clamped to ±120° total 240°
  instead of ±130°. Client barrel aim, manual fire, bot fire, and
  Worker shot validation use the same per-weapon arc source.
- Collector rate increased by 10% at every distance. Exact gain:
  2800 Mercury orbit 1.5 -> 1.65/s, 2400 2.85 -> 3.135/s,
  2000 4.5 -> 4.95/s, 1500 cap 18.75 -> 20.625/s, zero at outer
  range 3800 unchanged. Full-power collection radius moves from
  about 2946 to about 2979.
- Client + Worker fix370 protocol 9.

## 2027-01-02-v1.1.0-fix368 — Official 1.1 update

- Superconductor icon no longer spins in Build, Research, Help, or
  description previews. It spins only when built in game and active
  away from the sun; built inactive remains muted and still.
- Client + Worker fix368 protocol 9.

## 2027-01-02-v1.1.0-fix367 — Official 1.1 update

- Omniscient now requires all 20 technologies. Text, progress
  denominator, and unlock check agree, with progress and unlock derived
  from the research table so the next research addition cannot stale it.
- Records achievement tiles now show their condition when locked and
  their progress when in progress. Progress tiles carry a half-filled
  badge, distinct from the lock on no-progress tiles. Help and Records
  group headers stick while scrolling.
- Documentation stale fixes: Official 1.1 build/status headers,
  31 buildings and 20 technologies, Gas Condenser belt 2.625 gas/s,
  README balance/roadmap/scale labels and deploy slug check, design doc
  status. Historical changelog entries unchanged.
- Client + Worker fix367 protocol 9.

## 2027-01-02-v1.1.0-fix366 — Official 1.1 update

- Landing is binary: attached or detached, with no settle slide or
  skating. Capture locks the surface normal once and the planet stays at
  that landing point. Two Earths on one planet keep their respective
  positions with no slide or push when they do not overlap, and a new
  landing cannot attach into an attached Earth overlap.
- A crash only knocks a landed planet off when the momentum model gives
  it at least 15 velocity change: (1 + restitution) x impact x landed
  inverse-mass share, with compressed square-root collision mass.
  Detach keeps the resulting collision velocity, with no artificial
  kick. Smaller impacts stay locked. Soft/hard landing thresholds and
  takeoff charge are preserved.
- Client + Worker fix366 protocol 9.

## 2027-01-02-v1.1.0-fix365 — Official 1.1 update

- Tutorial Got it button now stays on one line with adequate width on phone,
  desktop, and portrait. Next and Play use the same nowrap button sizing.
- Tutorial covering state now says the Battery is releasing stored charge to
  cover the shortage and performance is restored with 0% performance loss.
  Related Help, descriptions, README, and documentation use the same wording.
- Depleted state now says the shortage is no longer covered and building
  performance is reduced, replacing reduced-performance-state phrasing on
  tutorial and related surfaces.
- Client + Worker fix365 protocol 9.

## 2027-01-02-v1.1.0-fix364 — Official 1.1 update

- Collector terminology: the radius where Entropy starts falling is
  now called the collection radius in the tutorial, HUD guide, Help,
  descriptions, documentation and changelog. Mechanics, outer range
  3800 and the full-power collection radius about 2946 are unchanged.
  Client + Worker fix364 protocol 9.
- Tutorial charge-cover beat is now a Got it button step. It unlocks
  as soon as stored charge actually covers short power, with no
  timed drain wait or countdown. Tutorial stays 35 beats.
- Charge wording: tutorial states are separate and dynamic. While
  Battery spends stored charge to cover the shortage, it shows only
  0% performance loss. When depleted, it shows only that the shortage
  is no longer covered and buildings have returned to a reduced
  performance state, switching back if charge covers again. Help,
  descriptions, documentation and changelog use the same wording.

## 2027-01-02-v1.1.0-fix358 — Official 1.1 update

- Research tree lines no longer pass behind unrelated cards. The
  Thrusters to Satellites line used to run behind Superconductivity
  and emerge from its right edge, reading as a path out of
  Superconductivity; it now routes through the gap above it, and
  Superconductivity is clearly a terminal research. The Magnetism
  and Thrusters lines to Gravity Manipulation likewise route around
  Optics, and in Help the Turrets to Lasers line routes above
  Superconductivity instead of behind it. Prerequisites, costs and
  card positions are unchanged.
- Client + Worker fix358 protocol 9.

## 2027-01-02-v1.1.0-fix357 — Official 1.1 update

Official 1.1 covers the fix355 package and fix357 visual corrections.

- Ultra Magnet golden band is centred on the red and blue heads.
  Superconductor gold bands are centred on the red and blue boundaries,
  both buildings use plain consistent strokes, and the Superconductor
  disk spins while active.
- New buildings and research arranged in correct category and tree order. Research tree dynamically fits the full tree on phone landscape.
- Client + Worker fix357 protocol 9.

## 2027-01-02-v1.0.0-fix355

- Ambient shards total 2500 mineral and 500 gas entities in bundle
  tiers 1, 5, 15 and 45 at ratio 80:17:6.5:1.5, visual sizes
  15, 18, 21 and 24, refilling by same kind and tier.
- Magnet range is 1000 times Magnet count to the power 0.7. Ultra
  Magnet is the Magnet upgrade with one golden band, range 1600
  times Magnet count to the power 0.7, and no power use.
- Gas Condenser gathers 2.625 gas/s in the gas belt.
- Superconductivity research unlocks Superconductor. Neighbouring
  buildings use 10% power farther than 3800 from the star and
  normal power inside 3800.
  Client + Worker fix355 protocol 9.

## 2027-01-01-v1.0.0-fix353

- Asteroids now render above floating mineral and gas shards where
  they overlap. Draw order only: shard collection, Magnet pull,
  mining drones, planet and building order, drone and satellite
  order, projectile order and field-of-view culling are unchanged.
  Client + Worker fix353 protocol 9.

## 2027-01-01-v1.0.0-fix352

- Magnet range rises to 1000 with one Magnet (900 + 100 per Magnet),
  still powerless with pull unchanged. Solar natural shards rise to
  865 across the bands (2.5x concentration) with 1.75x bundles and
  refill 24/s. Solar asteroids rise to 361 across the bands with
  respawn up to 8 every 2 seconds and normal asteroid drop bundles
  of 12 minerals or 9 gas. Massive asteroid drops, death drops and
  Sirius counts and bundles are unchanged. Client + Worker fix352
  protocol 9.

## 2027-01-01-v1.0.0-fix351

- Floating mineral and gas shards now use vanilla-like flat irregular
  blob variants: mineral #53ffff, gas #53ff53, no facet, no stroke,
  six seeded variants per kind with per-shard rotation. Nominal draw
  sizes stay 15 for amount 20 or less and 30 above 20. HUD and
  resource icons keep the Orbitar cyan hexagon and green pentagon
  designs with facets. Magnet stays powerless at range 950. Client +
  Worker fix351 protocol 9.

## 2027-01-01-v1.0.0-fix350

- Mineral and gas shards now use the exact HUD resource icon designs:
  cyan hexagon for minerals and green pentagon for gas, with the same
  facet, stroke and colours, upright with no shard rotation. Nominal
  draw sizes stay 15 for amount 20 or less and 30 above 20. Magnet
  building and Magnetism descriptions now say loose mineral and gas
  shards only, removing the incorrect small-asteroid pull claim.
  Magnet power changes from -20/s to 0/s in client and Worker, with
  range, pull, cost and research unchanged. Client + Worker fix350
  protocol 9.

## 2027-01-01-v1.0.0-fix349

- Destroyed planets now drop mineral and gas shards only, up to
  12 mineral shards and 8 gas shards with the existing mass/80 and
  mass/240 totals and split. The orange Entropy/order shard mechanic
  is removed entirely: no spawn, no collection effect, no sprite, and
  no current Help, HUD, Official changelog, README or documentation
  wording claims it. Entropy is reversed by gathering starlight with
  a Collector near a star, and growing Mass raises Entropy tolerance.
  Shards stay client-local. Client + Worker fix349 protocol 9.

## 2027-01-01-v1.0.0-fix348

- Fighter Drones research now needs Lasers and Satellites instead of
  Lasers and Mining Drones, in client and Worker. Mining Drones stays
  Rockets and Satellites, so the two drone researches sit at the same
  tier as parallel choices. Cost and time unchanged. This is an
  Orbitar improvement, not vanilla behaviour. How to Play moves
  Fighter Drones into the Mining Drones tier column. Main research
  panel keeps its dashed orthogonal connector lines. Client + Worker
  fix348 protocol 9.

## 2027-01-01-v1.0.0-fix347

- How to Play research tree compacted so all 19 technologies fit the
  desktop dialog, with Gravity Manipulation and Electrolysis no longer
  below the fold. Long prerequisite lines route through column gaps,
  and both Gravity Manipulation lines visibly end at its card instead
  of passing behind Optics and Photovoltaics. Small screens scroll
  down and sideways, as the intro now says.
- Main research panel keeps a readable scale floor on phone and
  portrait and scrolls instead of shrinking the tree unreadable.
  Client + Worker fix347 protocol 9.

## 2027-01-01-v1.0.0-fix346

- Entropy Reversal research now needs Mass Conversion instead of Gas
  Condensation, in client and Worker. Cost and time unchanged.
- Changelog eras read Proto, Beta 1, Beta 2, Official in time
  sequence, Official selected by default, Proto expanded to eight
  entries.
- New Terms page. Lobby reference row is Settings, Changelog, Terms,
  Privacy. Client + Worker fix346 protocol 9.

## 2027-01-01-v1.0.0-fix345

- How to Play no longer explains respawn. The Sirius Death and respawn
  topic and the Solar respawn sentence are removed, leaving 40 Help
  topics. Current README and documentation summaries match. No
  mechanics change. Client + Worker fix345 protocol 9.

## 2027-01-01-v1.0.0-fix344

- Tutorial charge test no longer soft-locks on rejoin. The drain watch
  now accumulates only while stored charge actually discharges, and if
  power is covered again on that beat it asks the player to remove one
  Turbine again instead of counting down to 0s forever. Snapshot and
  rejoin past a demo beat restore its latch from the beat index.
- Charge fill target lowered from 1000 to 500, drain watch 5 seconds of
  actual discharge. The drain beat states 0% performance loss while
  stored charge covers the shortage.

## 2027-01-01-v1.0.0-fix343

- Description popover now renders above the tutorial highlight, card
  and pointer, so research and building descriptions are never covered
  while the tutorial is pointing at them.
- Hovering the top-left minerals, gas, power and charge displays now
  shows a description popup. The Mass, Entropy and Health bars show
  descriptions on hover too. Touch uses tap.

## 2027-01-01-v1.0.0-fix342

- Collector ending split into two tutorial beats, 35 beats total.
  Beat 34 teaches Super Wind Turbine power cover first: Collector
  uses 100 power, one Super Wind Turbine makes +100 power, and the
  beat completes only when net power reaches 0/s, so stored charge
  covering a shortage does not skip it. Beat 35 adds a cyan dashed
  suggested trajectory with arrowhead and a dashed collection radius ring at
  the live collection radius (2946 at full power, pulled closer when
  power is short, never the 3800 outer range). When Entropy is
  reversing, the path hides and the ring reads hold inside collection radius.
  Tutorial completion key stays V6, so finished players stay
  unlocked. A saved snapshot at the old final beat lands on the new
  power-cover beat, then the trajectory beat. Client + Worker
  fix342 protocol 9.

## 2027-01-01-v1.0.0-fix341

- Tutorial research names take no icon, same rule as descriptions and
  Help. Beat 12 printed two charge icons in a row before Charge
  Storage because the tutorial iconifier matched Charge Storage first
  and Charge again inside it. Every research name is now protected
  before tutorial iconifying, research-name icon entries are removed,
  and overlapping names share one first-mention icon so no beat can
  double-icon. Client + Worker fix341 protocol 9.

## 2027-01-01-v1.0.0-fix340 — Orbitar 1.0 first official release

- First official release, frozen from beta2-fix339 content with no
  mechanics change. Release slug keeps the fixNNN suffix so update
  detection keeps working. In-game changelog gains a 1.0 era tab and
  defaults to it. Beta 1 and Beta 2 stay as history tabs.
- Brand is Orbitar on every surface. Canonical address for now is
  https://orbitar-io.pages.dev/ with the legacy
  https://planetar-io-replica.pages.dev/ mirror. The orbitar.eu.org
  application is submitted and waiting for manual approval, so no
  public address change yet and no localStorage reset for players.
- Collector guidance, HUD resource hover and new content stay held
  and are not in 1.0. Client + Worker fix340 protocol 9.

## 2027-01-01-beta2-fix339

- Brand display drops the unowned .io address: page title, rotate
  hint and lobby heading now read Orbitar, and the blocked
  fullscreen message says open this page in Chrome for fullscreen
  on every host. Client + Worker fix339 protocol 9.

## 2027-01-01-beta2-fix338

- Gemini full-descriptions audit conversions: Help iconifier now
  protects every research name (Mass Conversion no longer paints
  Mass purple inside the name), Gas Condenser name protected,
  phase progress naming, singular charge
  everywhere player-facing, satellite vision and launch cost
  split into separate tables, anchor phases and Sirius band
  rules as tables, duplicate Help Power topic id split, and
  building, Help and tutorial wording trimmed to the audit text.
  Client + Worker fix338 protocol 9.

## 2027-01-01-beta2-fix337

- Charge icon is battery plus power bolt on every surface.
  Descriptions and Help used battery only, while HUD and tutorial
  already used battery plus bolt. Both now use the same bolt
  geometry. Battery and Ultra Battery building sprites stay
  battery only, with no bolt. Client + Worker fix337 protocol 9.

## 2027-01-01-beta2-fix336

- General icon spacing rule in descriptions, Help and tutorial:
  an icon before a word sits .36em from the word and .12em from
  the text before it. Number-plus-icon (100 minerals, 700 charge)
  sits .12em both sides. Battery charge icon spacing fixed with
  every other description icon. Thruster overdrive wording now
  carries the gas unit on both rates (1.05 gas/s at 100% thrust,
  1.575 gas/s at 150% overdrive) and the thrust table shows
  0 charge/s at 100%. Client + Worker fix336 protocol 9.

## 2027-01-01-beta2-fix335

- Docs and achievements stale-wording sweep. Player-facing
  "deficit" is now power shortage / short power in Help, the
  tutorial charge demo and the in-game changelog. In-game
  changelog "fuel" wording is now Entropy / order drops, matching
  Entropy rising and orange order drops lowering it. Help section
  "Gamemode" is now "Game mode" everywhere player-facing.
  Sun Skimmer achievement now needs net Entropy reversal with a
  Collector (powered gain past break-even), matching its wording.
  README and DOCUMENTATION synced (34 tutorial beats, charge
  wording, Game mode). Mechanics otherwise unchanged.
  Client + Worker fix335 protocol 9.

## 2027-01-01-beta2-fix334

- Batch A fixes. Growth label aligned to live rate: Mass
  Converter 250 Mass/s, Quantum 370 Mass/s (rate unchanged).
  Figure listings in How to play are tables now: thrust burn,
  exact gas costs, exact charge values, Mass growth readout,
  satellite readout, kill drops, Sirius tie-break weights,
  capture times and anchor durations. "Short power" wording
  replaced with power shortage.
  Client + Worker fix334 protocol 9.

## 2027-01-01-beta2-fix333

- Description readability: "Needs X research" and "Upgrade tier"
  now sit on their own line under cost and power. Research names
  are never split by a resource icon and keep exact capitalisation
  (Charge Storage, Gas Condensation, Power Shields, Geothermal
  Power). Resource words keep their case everywhere in
  descriptions.
  Client + Worker fix333 protocol 9.

## 2026-12-31-beta2-fix332

- Research progress bar time fixed: when power-short, the timer
  counted down at the efficiency rate instead of real seconds,
  so bar and time disagreed. Progress is now authoritative and
  remaining time is remaining work divided by efficiency. The
  timer ticks in real seconds and may rise if power drops.
  Upgrade progress uses the same real-seconds remaining.
  Client + Worker fix332 protocol 9.

## 2026-12-31-beta2-fix331

- Turret tutorial split into two substeps (34 beats): zoom and
  FOV first, then destroy an asteroid. FOV: Free drags the view
  to look around and you cannot attack in Free. Switch back to
  FOV: Focus to aim and fire. The destroy step repeats the
  Focus prompt while Free is active.
- Asteroid availability guaranteed on the destroy step: if no
  normal asteroid is within 1400 units, one spawns 800 units
  away matching your velocity, and respawns if lost.
  Client + Worker fix331 protocol 9.

## 2026-12-31-beta2-fix330

- Description popover z-order: hover/long-press descriptions now
  render below the tutorial highlight, card and pointer
  (z-index 59 under halo/card 60 and pointer 61, was 90 above all).
- Tutorial charge test wording: watch the power deficit, not the
  red deficit. Charge is built to at least 1000 first (about
  20 seconds at the typical +50 power surplus), then watching
  charge cover the shortage lasts 10 seconds at the 50/s deficit, about
  500 charge drained. Client + Worker fix330 protocol 9.

## 2026-12-31-beta2-fix329

- Gemini hover audit conversions applied to all 48 descriptions:
  duplicate bodies cleared (Mass/Quantum Converter, Magnet, Sampler),
  Battery/Ultra Battery/Charge Storage charge wording, Gas Condenser,
  Laser, Solar Panel, Geothermal, Gravity Tractor, Shield,
  Electrolyser and Geothermal Power research wording.
- Solar Panel mismatch fixed: live generation is 60-260 power/s by
  star distance. The placeholder +20 no longer appears in hover meta
  or stats. Duplicate Cost/Power stat bars removed. The primary stat
  bar stays and Cost/Power appear once in meta.
- Verified mechanics in copy: Mass Converter uses power and drains
  no gas while growing. Satellite launch costs 40 minerals and
  10 gas (24 and 6 from moon). Ultra Extractor digs 11.25/s on
  moon. Collector outer range 3800 is distinct from break-even
  inside about 2946 at full power. Client + Worker fix329
  protocol 9.

## 2026-12-31-beta2-fix328

- Tutorial Turret brief: Kinetic shots knock targets back and recoil
  pushes your planet opposite. Zoom out (pinch or scroll) to find
  targets. FOV: Free drags the view and FOV: Focus follows you. The
  battle gate is destroying an asteroid with your Kinetic Turret.
- Last tutorial step: zoom out, the sun is highlighted, and a good
  trajectory curves in a wide orbit around the sun and back out.
  The gate is calculated Entropy reversal, with live sun distance,
  collection radius and Entropy rate shown to help the trajectory.
- Wording: semicolons removed from Help, descriptions, in-game
  changelog and tutorial. Entropy tolerance rises as growing Mass
  after Mass Conversion research opens building slots.
  Same 33 beats, mechanics unchanged. Client + Worker fix328
  protocol 9.

## 2026-12-31-beta2-fix327

- Research popover: bodies no longer repeat the yellow critical
  Unlocks line (Unlocks Mass Converter. appeared twice). Specified
  colour overrides inside yellow words are kept. Display only,
  mechanics unchanged. Client + Worker fix327 protocol 9.

## 2026-12-31-beta2-fix326

- Tutorial: Upgrade joins Build, Destroy and Research as bold text only,
  with no icon; Battery keeps its icon. Battery demo held longer: charge
  fills to 300 and the discharge step watches the drain for 3 seconds;
  the tutorial introduction drops the released-or-consumed clause.
  Display only, mechanics unchanged. Client + Worker fix326 protocol 9.

## 2026-12-31-beta2-fix325

- Help Grow: the Mass slot thresholds are now a table (Slots / Mass /
  Max Health / Max Entropy, rows 5-15) instead of a paragraph listing
  every number. Tutorial unchanged: it still shows only the decision
  number for the next slot. Research joins Build and Destroy as bold
  text only in the tutorial, with no icon. Display only, mechanics unchanged.
  Client + Worker fix325 protocol 9.

## 2026-12-31-beta2-fix324

- Negative resource explanations removed: tutorial, Help, building
  descriptions, in-game changelog, README and DOCUMENTATION now state the
  action and effect directly (Mass Converter grows and heals with power;
  mining drones gather minerals; Power is made and used every second).
  Wording only, mechanics unchanged. Client + Worker fix324 protocol 9.

## 2026-12-31-beta2-fix323

- Docs stale terminology audit: README and DOCUMENTATION now use Entropy
  (not fuel), Health (not HP), starlight, charge with no unit, and current
  Entropy Reversal / Shield names; README live-build line updated. Wording
  only, mechanics unchanged. Client + Worker fix323 protocol 9.

## 2026-12-31-beta2-fix322

- Gas wording connected everywhere current: "You burn gas for fueling
  thruster. You also burn gas for firing Laser, and spend gas on buildings,
  research, upgrades, and rocket and satellite launches." Tutorial gas
  research and gas-observe beats, Help Gas body and critical line, README
  and DOCUMENTATION use the same paragraph (tutorial research beat keeps
  the shorter later-buildings/research spend list before Gas Condensation).
  Wording only, mechanics unchanged. Client + Worker fix322 protocol 9.

## 2026-12-31-beta2-fix321

- Tutorial Destroy no longer shows an icon before the word (like Build):
  bold text only in tutorial pointer and slot-wait text. The dashed
  Destroy box highlight during drag is unchanged (box only, never the
  word title). Display only, mechanics unchanged. Client + Worker
  fix321 protocol 9.

## 2026-12-31-beta2-fix320

- Build card power stat fixed: the fix318 terminology sweep renamed the
  stat span class from energy to power but the CSS still targeted the old
  class, so the power number lost its positioning and fell inline inside
  the card over the building name (Extractor -30 over "Extractor"). CSS
  selectors renamed to match: cost stays small above the card box, power
  stays small outside under the card box, uniformly for all 29 buildings
  (Gravity Tractor oversized inline font removed, Solar Panel range text
  no longer clipped). Display only, mechanics unchanged. Client + Worker
  fix320 protocol 9.

## 2026-12-31-beta2-fix319

- Tutorial expansion (33 beats, progress reset V6): every named resource,
  building, research and action in tutorial text shows its icon before the
  first mention per beat with .36em icon-to-word spacing; Build stays bold
  text only; Mass/Health/Entropy stay coloured words. Charge icon is
  battery + power bolt (bolt scale 3.1) in HUD and tutorial. Simple battle
  before Thrusters: Turrets research, build Kinetic Turret, aim at an
  asteroid and tap to fire (gate: 3 own shots or 1 own Kinetic asteroid
  hit, never a player kill). Thruster beat: "Tap Thrusters to manipulate
  trajectory (1.05 gas/s)". Collector gathers starlight (no power icon on
  starlight) everywhere current; Entropy Reversal research and Collector
  build are gated beats, try-collect toward the sun is observe-only with
  Play always available. Death during the tutorial: no protection, other
  players/bots can kill normally; respawn restores the death snapshot
  (beat, buildings/upgrades, minerals/gas/charge, Mass/slots, research
  incl. paid/in-progress) at a normal spawn with full Health and fresh
  Entropy, server-accepted via tutKeep only while the tutorial is
  unfinished — normally death loses everything. Client + Worker fix319
  protocol 9.

## 2026-12-31-beta2-fix318

- Terminology: power is the rate and charge is the stored amount, with no
  unit. Player-facing energy wording is now power everywhere (Power build
  category, Charge Storage, Power Shields, Geothermal Power, Help Power,
  tutorial, descriptions, broadcasts, summary, README, DOCUMENTATION);
  mAs and player-facing capacity wording are removed from HUD, tutorial, Help, descriptions and docs (maximum Health/Entropy). Earlier
  Battery tutorial steps use the exact introduction: "Excess power production is converted into charges, stored in battery. Stored charge can be released or consumed in different occasions." The
  charge-test beat plus Help Power/Charge use the exact explanation:
  "While stored charge covers a shortage, 0% performance loss. When
  charge is depleted, buildings return to a reduced performance state." HUD yellow -0%
  alone and mechanics unchanged. Client + Worker fix318 protocol 9.

## 2026-12-31-beta2-fix317

- Terminology: Battery stored energy is now called charge everywhere
  player-facing (tutorial, Help, HUD tooltip, building/research descriptions,
  stat labels, in-game summary, README, DOCUMENTATION), replacing the old
  capacity wording for that concept. Health capacity and Entropy capacity
  keep their names (different maximums). Mechanics unchanged. Client + Worker fix317 protocol 9.

## 2026-12-31-beta2-fix316

- HUD capacity-covered shortage simplified, display only (mechanics/efficiency unchanged): yellow "-0%" alone under the red deficit, no banned cover word, and no yellow drain number after the capacity count — the red deficit itself is the charge drain rate. Tutorial capacity-test beat, Help Energy/Capacity, Battery descriptions, in-game summary, README and DOCUMENTATION wording updated. Client + Worker fix316 protocol 9.

## 2026-12-31-beta2-fix315

- Tutorial highlight precision: the power-deficit highlight now rings the deficit rate and the percent line below it together (the percent hangs outside the rate box, so the halo missed it); the capacity-test beat rings deficit + percent + capacity as one cluster. Drag-to-destroy highlight rings only the dashed Destroy box, not the Destroy word above it. Display/highlight only, mechanics unchanged. Client + Worker fix315 protocol 9.

## 2026-12-31-beta2-fix314

- HUD energy percent is now performance drop, display only (mechanics/efficiency unchanged): Battery capacity fully covering a shortage shows yellow -0% covered, uncovered shortage shows red negative percent lost (e.g. -58%), -100% means all performance lost, surplus percent hidden. Tutorial, Help and docs wording updated. Bundles local fix313 tutorial pointer arrow reach + Mass Converter aura at zero gas. Client + Worker fix314 protocol 9.

## 2026-12-31-beta2-fix313

- Tutorial pointer arrow reach: label pockets whose arrow tip would stop far from the target (phone rotated capacity-test Turbine: label left of planet, arrow pointed at planet edge while halo correctly ringed the Turbine on the right) are now penalised, so the label sits near the exact Extractor/Turbine slot. Mass/Quantum Converter aura no longer switches off at zero gas (converter uses energy only since fix310). Client + Worker fix313 protocol 9.

## 2026-12-31-beta2-fix312

- Tutorial demolish pointer exact building: beat 6/28 (Extractor) and capacity-test beat (Turbine) label, arrow and halo now anchor to the actual building slot screen coordinate (slotGeom render position), not planet centre — the arrow no longer points at the Research Lab or any other building near centre. While dragging, target switches to the Destroy zone destination as before. Bundles undeployed fix311 (old tutorial order restored, gas burn/spend wording, Converter 0 gas/s, Thruster 1.05 gas/s, HUD red deficit/yellow -0% covered). Client + Worker fix312 protocol 9.

## 2026-12-31-beta2-fix311

- Mass-first tutorial order killed: old order restored (Mass research, Gas research, Mass Converter, Mass meaning, Gas Condenser, Gas meaning). Gas wording: burn gas to move/fire laser, spend gas on buildings/research/upgrades/launches; Mass Converter uses energy only, no gas. Bundles fix307 pointer near target + 6th slot wording, fix308 Thruster 1.05 gas/s, fix309 HUD red deficit/yellow -0% covered, fix310 Converter 0 gas/s. Client + Worker fix311 protocol 9.

## 2026-12-31-beta2-fix310

- Mass Converter gas consumption removed entirely (0 gas/s, was 0.05 live and briefly prepared 0.45 in undeployed fix308): Mass/Quantum Converter growth and healing now require energy allocation only, with no gas gate, for player, client bots, Worker bots and Worker human extrapolation. Thruster burn stays 1.05 gas/s at 100% and 1.575/s at 150% (bots 0.67942/s). Tutorial converter/gas beats, slot-wait ETA, Help Grow/Gas, building descriptions, README and DOCUMENTATION updated; gas no longer lists Mass growth as a cost. Bundles undeployed fix307 pointer placement, fix308 Thruster balance and fix309 HUD energy states. Client + Worker fix310 protocol 9.

## 2026-12-31-beta2-fix309

- HUD energy states: Battery capacity fully covering a shortage no longer hides the deficit as 0/s with no percent. The raw net deficit stays red, yellow "-0% covered" shows under it (buildings at full speed, no slowdown), and the charge drain rate shows beside the capacity count. Uncovered or partially covered shortage keeps the remaining red net with a red positive efficiency percent; surplus is normal with no percent. Tutorial capacity-test beats, Help Energy/Capacity, Battery descriptions, in-game changelog, README and DOCUMENTATION wording updated to match. Client only; Bundled into fix310 before deploy; Worker build slug fix310 protocol 9.

## 2026-12-31-beta2-fix308

- Gas balance: Thruster burn lowered to 1.05 gas/s at 100% thrust and 1.575 gas/s at 150% overdrive (proportional, spool/power scaled; was 1.5 / 2.25). Bot burn scaled proportionally 0.9706 to 0.67942 gas/s in client and Worker. Descriptions, Help Move, tutorial thrust beat, Thrusters tooltip, README and DOCUMENTATION updated. Converter gas part superseded by fix310 (0 gas/s) before deploy; bundled client + Worker fix310 protocol 9.

## 2026-12-31-beta2-fix307

- Tutorial pointer placement: demolish beats (6/28 Extractor, capacity-test Turbine) have no DOM target before dragging because the Destroy zone only appears mid-drag, so the label fell back to a top-left grid corner, covering Public arena / Copy link and sitting far from the Extractor and Destroy. The label now anchors to the player's own planet (arrow to planet centre, clear of planet and slots), grid-corner candidates only apply when truly targetless, and the avoid list covers the full HUD: room bar, resources, system title, FOV/Terminate, chat input, settings/changelog, plus own planet. Wording: "slot 6" is now "6th slot" everywhere player-facing (tutorial wait/done text, wait ETA, dynamic slot-wait ordinal). Client only; Worker remains fix301 protocol 9.

## 2026-12-31-beta2-fix306

- Tutorial overlay no longer persists over the lobby: leaving a match (menu, sandbox, death or any non-Arena/Solo state) hides the tutorial pointer, halo and counter completely, and rejoining Solar Arena/Solo resumes the same beat with the same counter and target instead of pointing at lobby/fullscreen elements. Tutorial pointer placement now also avoids build category buttons, build cards and research controls (demolish beat pointer covered the Combat category in play). Client only; Worker remains fix301 protocol 9.

## 2026-12-31-beta2-fix305

- Gemini dialogue audit implemented as local preview: tutorial merged 32 to 28 beats (minerals into Extractor beat, enough-energy into Turbine done state, short-energy into slot-6 wait, capacity refill into Turbine-rebuilt done state; gates, costs and mechanics unchanged). Owner Mass example compact in tutorial (Mass is planet size, up to 15 building slots, more Health capacity, keep Health up); exact Mass thresholds, Health and Entropy capacity tables moved to Help Grow/Entropy. Tutorial prose keeps only decision numbers (15 slots, slot 6, 150 mAs test target, 1.5 gas/s thrust); costs and rates stay on cards, HUD and wait labels. Help critical lines, long Help bodies, building/research descriptions, broadcasts and lobby rewritten meaning-first with one promise and one lock reason, no repeated swipe hint. Player-facing terminology standardized to building slots, Health and move; Rocket capacity message fixed /800 to /700. Final tutorial sentence: "Finishing tutorial unlocked chat and Sirius gamemode" with no Tap Play instruction. Tutorial pointer placement clear of bars; bar design and geometry unchanged, exact old labels restored with Mass and Entropy words white ("Mass - value", "Entropy - elapsed / capacity", Commander name only); tutorial Mass/Health/Entropy terms remain coloured. Client only; Worker remains fix301 protocol 9.

## 2026-12-31-beta2-fix304

- Tutorial beat 16b: whole research name "Entropy Reversal" is yellow like every research name in the tutorial pointer (was "Entropy" red inside the name, "Reversal" yellow); preceding concept phrase "reverse Entropy" stays red. Collector stat bar label is just "Range 3800" (was "Collector / range 3800"). README and docs/DOCUMENTATION.md refreshed to fix303/fix304 state (Entropy rises, Collector wording, order drops, 32-beat tutorial V5, thruster gas 1.5/s, tracking, coloured bar words) and pushed with this build. Client only; Worker remains fix301 protocol 9.

## 2026-12-31-beta2-fix303

- Entropy, Mass and Health icons removed (fix302 icons rejected in preview). The words are coloured like their bars instead: Entropy red #ff6b6b, Mass purple (bar fill #9b59d0, text tint #c792ff for contrast on the dark track), Health green/orange/red tracking its bar state, on the bars, in tutorial beats, Help, descriptions and the Sun Skimmer achievement. Numbers stay white. Collector wording exact everywhere: "Gathers star energy near a star to reverse Entropy". Client only; Worker remains fix301 protocol 9.

## 2026-12-31-beta2-fix302

- Entropy, Mass and Health each have their own flat-polygon icon (orange scattered shards, purple ringed planet, green shield cross) on their bars, in tutorial beats, Help, descriptions, stat bars and the Sun Skimmer achievement; health bar now shows icon + name + hp/maxhp, no bare numbers, no emojis. Collector wording exact everywhere: "Gathers star energy near a star to reverse Entropy" (tutorial 16b, Help goal/Entropy/Collector, critical lines, building and research descriptions, achievement, in-game changelog). Portrait bar labels shrunk to fit icon + text.

## 2026-12-31-beta2-fix301

- Thruster gas burn lowered: player 1.5 gas/s at 100% thrust, 2.25 gas/s at 150% overdrive (was 1.7 / 2.55), scaled by spool and thrust strength. Bot burn scaled proportionally 1.1 to 0.9706 gas/s in client and Worker. Descriptions, Help, tutorial and Thrusters tooltip updated.

## 2026-12-31-beta2-fix300

- Entropy rises: Fuel bar renamed Entropy and reversed display direction (empty safe, fills with time, full destroys planet; internal fuel/protocol unchanged). Collector gathers star energy and reverses Entropy; research Fuel Collection renamed Entropy Reversal; orange drops are order drops lowering Entropy; death Entropy full. Tutorial/Help/achievements/broadcasts/Sirius updated; gas exact wording: gas pays for buildings, research, upgrades, launches, thrust, laser and Mass. Tutorial ending adds Entropy rise + Collector reversal observe beats after Thruster stop (32 beats, progress reset V5, Sirius/chat relocked; Collector build not gated: spot 9 wait, 250 mineral, -100 energy/s shortage and star-proximity reversal are infeasible as a tutorial gate at spawn). Held power/charge preview fix298 not included.

## 2026-12-31-beta2-fix299

- Privacy player tracking: private first-party session records (join/disconnect time and duration, mode, team, display name, country, Cloudflare colo, referring domain only, tutorial progress, first building) with hashed random session id, no raw IP, fingerprint, account or chat stored. Milestone-only writes for quota safety, 30-day retention with oldest-first cap, authenticated private admin endpoint, privacy policy updated. Terminology preview fix298 remains held and is not in this build.

## 2026-12-31-beta2-fix297

- Terminology: mineral name stated at introduction (beat 1b), gas name and complete function list at beat 9b and Help Gas (buildings, research, upgrades, rocket/satellite launches, thrust, laser, Mass growth); Fuel bar named as life timer, separate from gas. Short-energy example with live numbers: at 50 percent mining +1.4 minerals/s, not +2.8, ring on the minerals count while short. HUD: while Battery capacity fully covers short energy the rate reads 0/s with no percent (buildings at 100 percent) and the capacity count visibly drains; partial cover shows the remaining net and red percent.

## 2026-12-31-beta2-fix296

- Tutorial dialogue rewritten as one continuous story (Gemini audit): cause-effect bridges, why before every research name, spare Extractor preview before Destroy, Gas not Fuel, spare energy wording, percent labels stop clean with no building-speed wording, short slot-wait with ETA, wait label no longer echoes the cost. Earlier-fulfilled beats keep their teaching clause (Already done: ...). Capacity demo refund and rebuild cost are dynamic: Super Wind Turbine demolish refunds 12, rebuild costs 50. Final beat sets Sirius, chat and Fuel expectation.

## 2026-12-31-beta2-fix295

- Resource icons restored next to research-tree cost numbers: the tree background rule `#panel .treeWrap svg` matched every cost icon inside the cards and blew them to 1015x545, clipped invisible by the card; scoped to the direct-child background svg (same for Help tree). Cost number spans no longer squeezed to icon width. Stat-bar Cost/Generation values and Help building-list costs now carry mineral/gas/energy icons, no bare numbers. Build-id meta and window id both fix295.

## 2026-12-31-beta2-fix294

- Tutorial highlighting is now adaptive instead of a fixed white box: a transparent halo fits each target's shape and size (padding, corner radius, stroke and corner brackets scale with the target; wide bars get a pill), and its colour is chosen by measured contrast against the target and its surround (dark on yellow/green, white on dark/purple). The label pointer picks its side/position by scoring overlap against menu, leaderboard, tutorial card, fullscreen and bars plus distance to target, with the arrow on the exact target centre. Audited all 30 beats fresh and earlier-fulfilled on phone, desktop and portrait: pointer overlap 0 on phone/desktop, arrow offset 0, halo bounds = target bounds + padding on 162/162 measured targets.

## 2026-12-31-beta2-fix293

- Battery demo in tutorial (30 beats, progress reset V4): capacity charges to 150 mAs, player drags a Turbine to Destroy, capacity discharge covering short energy is detected, Turbine is rebuilt in the freed spot, surplus refill is shown. Demolish allowed only on the demo beat.

## 2026-12-31-beta2-fix292

- Tutorial Battery/Thruster beats no longer assume players know to wait for the next building spot: when all spots are full the label names spot count, next spot, wait ETA (or needs gas/energy), and the drag-to-Destroy option; demolish is allowed only while spot-blocked (quarter refund), ring moves to the Mass bar.

## 2026-12-31-beta2-fix291

- Tutorial buildings no longer disappear: building is blocked until the server planet snapshot is applied (restore overwrote local builds with stale empty slots), wake snapshots with fewer buildings never delete local Turbine/Converter, demolish is refused on every tutorial beat except the Extractor demolish beat, build latches follow building presence, and slot cleanup never removes an occupied or moon spot.

## 2026-12-31-beta2-fix290

- Energy percent stays plain (amber capacity covers, red buildings slow); building-speed wording removed.

## 2026-12-31-beta2-fix289

- Tutorial demolish beat guard: dragging the wrong building (e.g. Turbine) onto Destroy is refused with a warning, so the Extractor full-refund step cannot soft-lock.

## 2026-12-31-beta2-fix288

- One resource format everywhere: number + icon (+ /s) in tutorial, card popovers, and help popovers (was icon-before-number in popovers, plain words in help). Energy percent plain amber/red.

## 2026-12-31-beta2-fix287

- Build/research card cost icons restored (OI svg class collided with card .cost absolute positioning, icons displaced/clipped). Tutorial sequence unchanged (26 beats, Got it fact beats kept); beats already fulfilled before entry show brief Done and auto-advance, never an empty Got it. Tutorial pointer resource icons match HUD colours and arrow points at target centre.

## 2026-12-31-beta2-fix286

- Tutorial progress reset: completion key bumped to V3; Sirius Assault and chat relocked for everyone until the 26-beat tutorial is finished. Mining drones gather minerals only (ignore gas/fuel shards) and descriptions say so; Battery wording unified: saves surplus energy as capacity.
- Tutorial pointer audit fixes: pointer anchors above the whole menu on thruster beats (menu overlap 1340/6279px2 to 0 phone/desktop), portrait pointer shifts clear of tutorial card and leaderboard, demolish beat ring on Destroy zone during drag verified, fresh-page 26-beat gate table (action beats locked before, all complete after), icon denominator 30/30 resource tokens. Worker energy parity (thruster firing, landed Tractor) deployed with this build.

## 2026-12-31-beta2-fix285

- Tutorial rebuilt as 26 single-target beats (0, 1a-15c): observe beats for minerals/energy/gas/Mass/capacity, action beats for Extractor, Turbine, second Extractor, demolish full refund, Lab, Mass/Gas research, Converter, Condenser, spot-6 Turbine, Turbine upgrade, Energy Storage, Battery, Thrusters, Thruster, thrust set and centre stop. One ring target and one short label per beat, 1/26 counter, Done ring moves to Next/Play, no skip, earlier-fulfilled counts, mineral/gas/Mass wait ETAs (needs gas shown instead of a fake Mass ETA).
- Terminology purge: player-facing text uses energy and capacity only (no power/deficit/efficiency/fed/flying/grow slots); costs carry mineral/gas/energy icons; building spots replace vague slot wording in tutorial and key help.
- Energy HUD: percent hangs below the net rate out of flow (rate, minerals, gas, capacity share one row centre); amber percent while capacity covers a shortage at full building speed, red only when buildings actually slow, hidden in surplus. Tooltip rewritten in plain words.
- Client/Worker parity: Thruster idle 20 plus firing extra 20 in both; landed Gravity Tractor skipped in both (Shield is a different building and stays charged); generation-only probe has no production caller.
- Verified by harness: static terminology grep 0, Worker/client thruster and landed parity, amber/red/surplus scenes phone/desktop/portrait, all 26 beats rendered with ring centres clear, demolish refunds 50 once then 12, upgrade select/choose does not latch before paying 225, gas and Mass wait labels, deep links #tut=10 and #tut=15b, exceptions 0. Portrait pointer overlaps board/card on some beats (rotate-gated, scoped); physical finger drag and newborn comprehension untested.

## 2026-12-30-beta2-fix284

- Energy revert to pre-item-6 coupled pool: supply = generation + Battery capacity discharge (capped by charge/dt), uniform efficiency for every building, mineral/gas production scales by same efficiency, surplus refills capacity. No priority bands, no fed wording; HUD red % is generation/use under net rate. Rocket launch 700 mAs and thruster overdrive capacity drain kept. Client + Worker parity incl. extrapolated humans.
- Tutorial Battery and Thruster action steps restored after Upgrade: Energy Storage research, Battery build (capacity fills deficit), Thrusters research, Thruster build + thrust set + centre stop, then Play unlocks Sirius + chat. Pointer label at target, wait ETA shown.

## 2026-12-30-beta2-fix283

- Tutorial pointer redesign: highlight ring + short label/arrow at target (Build/category/card/research/upgrade), tiny bottom-right progress/Next only, no paragraph box. Battery/Thrusters/Fight fact steps removed; final action Upgrade Turbine (225, +100 energy, wait ETA, earlier fulfilled counts), then Play closes and unlocks Sirius + chat.

## 2026-12-30-beta2-fix282

- Tutorial fact steps no longer say Tutorial complete: Battery/Thrusters labelled Later fact, not owned/complete; only final Play finishes, unlocks Sirius + chat.

## 2026-12-30-beta2-fix281

- Energy efficiency percent restored under net rate HUD, no fed wording: deficit shows red net and red generation/use % underneath (e.g. -75/s, 50%), surplus hides percent (100%, space reserved, no HUD jump). Help/tutorial wording updated.

## 2026-12-30-beta2-fix280

- Fullscreen button clear of bottom-right tutorial card: phone landscape card overlapped fullscreen x860-905 y313-358; while tutorial is open (body.tutOpen) fullscreen moves above card (phone bottom134 y233-278 gap8, desktop/tablet bottom170), returning after tutorial. Full HUD audit found/fixed: step-4 card width391 overlapped fuel/health bars (now 262, gap37), portrait Destroy zone overlapped card (card bottom240, gap7). Every HUD element vs card overlap0 phone/portrait/desktop measured.
- Duplicate connections killed: pagehide always sends leave beacon incl. bfcache-persisted (mobile browser close kept idle planet counted 20m); same-device return adopts newest dead identity (alive-locked never adopted) instead of spawning duplicate Commander; Worker heartbeat expiry: silent >30s becomes restore tombstone, socket/idle no longer counts, lobby humans=heartbeat-live (tombstones excluded). Worker redeployed fix280; Arena counts verified dropping.

## 2026-12-30-beta2-fix279

- Tutorial card bottom-right compact above fuel/health, planet/slots/Build/Destroy clear; content scrolls internally (body/checklist/wait), Next fixed visible. Chat unlocks only after tutorial finished (Enter does not open chat input before orbitarTutDoneV2). Overlap audit phone/portrait/desktop.

## 2026-12-30-beta2-fix278

- Tutorial card text wraps, never truncates: all 14 step bodies shortened (max 44 chars), phone/portrait body two lines, no ellipsis clipping by Next. Demolish gate: one demolish of any Extractor during the step refunds full 50 once and unlocks Next regardless of Extractor count 1-5 (was exact armed slot only, 3-Extractor players had to remove wrong ones first); Next enabled only when demolish+full-refund latch truly complete. Audit counts1-5, syntax both scripts.

## 2026-12-30-beta2-fix277

- Tutorial split one action/fact per step (14 short steps, no long paragraph), slim card bar so planet slots + Build panel + Destroy zone stay usable on real phone: phone landscape card height<=62 bottom92, portrait <=72, desktop <=84, checklist hidden on phone/portrait, wait line shortened. Highlight ring follows current actionable target only: Build ring clears once panel opens or step done, then category/card ring; demolish/finish steps no button ring. Sequence, resource gate and earlier-fulfilled detection preserved. Screenshots phone/portrait/desktop steps 0,1,2,4,6,8,10,13 headless-shell real geometry; play verdict pending.

## 2026-12-30-beta2-fix276

- Tutorial popup minimised to a compact strip so Earth slots stay visible/usable: phone landscape card top30 height<=88 (bottom118, slot-ring top121 at zoom1.1 / 156 at join zoom0.55, overlap0), portrait top212 height<=130 (bottom342, slot top372, overlap0), desktop top44 height<=176 (bottom220, slot top350, overlap0). Checklist chips shortened, body scrolls inside strip. Refund stuck root fixed: state poll latched second-Extractor before build-event check, so exact full-refund slot was never armed and demolish always refunded quarter with Full refund latch stuck; build event now arms exact slot regardless, pre-existing second Extractor arms its slot, wrong-Extractor demolish does not latch, and pre-fix quarter-demolished state resets the step for rebuild. Screenshots phone/portrait/desktop step3 in audit packet; play verdict pending.

## 2026-12-30-beta2-fix275

- Tutorial fulfilled-earlier detection: every checklist item whose building/research/energy condition already exists at step entry (or any poll) counts done green with no wait line and Next unlocks; wait target/ETA only for missing items that must accumulate/pay during the step. Removes fix272 earned-cost-during-step gate that falsely rejected an Extractor built in step 0/earlier (screenshot: turbines +90/s, income 6.6/s, checklist pending, wait 50/have 48). Already-paid researching items show no mineral wait. Demolish/full-refund still event-detected, exact slot once.

## 2026-12-30-beta2-fix274

- Duplicate identity ghost fixed: Worker tombstones excluded from snapshot/count/host, same-session join adopts one record, tutorial card clears Copy link, menu labels centred readable.

## 2026-12-30-beta2-fix273

- Descriptions visual stats: building popovers and Help building pages lead with the effect/critical fact in yellow, then own flat-polygon stat bars (output, cost, energy) scaled to the building category maximum with exact numeric values beside every bar, then detail, exact cost/energy and requirement. No emojis. Research popovers and Help research pages lead with "Unlocks X", then description, exact cost, research time and prerequisites. All 41 Help topics lead with a one-line critical fact before detail. Extractor rate corrected to +2.8 minerals/s (4.2 moon), Observatory vision 1600 (2200 moon) stated exactly. Tutorial step 3 wording now says build a second Extractor then demolish that new one. Audit: all 29 buildings, 19 research, 41 Help topics at phone 915x412, portrait 412x915, desktop 1280x800: popover overflow/clipping 0, help overflow 0, emoji 0, max popover height 232px; Twin Turret stat label overflow and crit/body span collision found and fixed in-round. Provisional: live claim pending play verdict.

## 2026-12-30-beta2-fix272

- Tutorial redesigned to a locked 7-step core in the real Arena economy, no grants/gifting and no isolation (user final): living planet/open Build, Extractor, Oops no power/Wind Turbine, build a second Extractor and demolish that exact building for the one tutorial full refund (normally quarter; guard covers demolish, Destroy box, recycle text and tooltip by exact slot, once, expires on death/menu/leaving step), Research Lab + Mass Conversion + Gas Condensation, Mass Converter + Gas Condenser + slot 6 + second Wind Turbine, finish card with Battery capacity/Thrusters/Fight/Fuel critical facts. Planet and earned progression are kept; Play unlocks Sirius. Waiting is intended and shown: wait line gives total mineral target, current balance, income/s, shortfall and ETA, plus research seconds and slot-6 ETA. Resource gate: actions latch only from build/research/demolish events during the step; pre-existing lab/research/converter/condenser complete only after earning their cost during the step. Fresh-spawn arithmetic: 130-50 Extractor=80, -25 Turbine=55, -50 Extractor2+50 refund=55, step 4 Lab50+Mass50+Gas75 with income 3.8/s and 30+30s research ends about 153 after about 72s, step 5 Converter75+Condenser75+Turbine25 ends net energy exactly 0 (gen150 use150) after about 29s slot growth overlapping mineral wait. Sandbox exempt. Phone body-shrink and portrait card width fixed in audit. Provisional: live claim pending play verdict.

## 2026-12-30-beta2-fix271

- Tutorial early steps restructured (user): 1 Extractor/minerals (energy -30/s, minerals do not rise with no generator, cannot dig), 2 demolish the Extractor by dragging it onto Destroy with a full-cost tutorial refund, 3 Wind Turbine energy then Extractor again, 4 Research Lab; research/grow/energy/thrusters/fight/sun renumbered 5-9 plus final, 11 steps total. Every step action-detected, Next grey-disabled until its checklist is verified; demolish detection is latched from the real demolish() event for the tutorial Extractor with exact 50-mineral refund. Full-refund guard is exact: tutorial Extractor only, armed only on the demolish step, once, expires on use or leaving the step; Destroy box, slot tooltip/recycle text and demolish() all read the one demolishRefund() source, normally a quarter (Extractor 12, Turbine 6, Lab 12 measured during the armed step). Phone 11 progress dots shrunk to fit the Next column; portrait tutorial card fixed (was 36px wide at 412px, chips outside, body 736/29; now 388px, body 105/105, chips inside, rotate hint still gates portrait). Harness phone 915x412 + desktop 1280x800 all 11 steps plus portrait 412x915 demolish step: overlap board/res/sys/menu/bars/fs 0, category/card centres blocked 0, checklist overflow 0, research-step tabs overlap 0, exceptions 0. Provisional: live claim pending play verdict.

## 2026-12-30-beta2-fix270

- Tutorial highlight ring contrast fixed: the ring was yellow (#ffe45e pulsing to orange) inset on the yellow Build button, so the Build highlight was effectively invisible on phone and desktop. Ring is now a black-and-white double ring (3px black outline inset 6px plus 3px white inset shadow, pulsing by swapping black/white), which contrasts every tutorial target: Build yellow, Research blue/grey, Thrusters red/grey and the dark energy readout. Inset geometry unchanged, so it never overlaps adjacent menu buttons. Same audit found step 4 had no ring at all: the HUD energy update assigned className every frame, wiping tutRing; it now preserves the ring class.

## 2026-12-30-beta2-fix269

- Tutorial step 1 wording: removed the "No Lab, no Research step" sentence (user decision); the step still requires Wind Turbine, Extractor and Research Lab on the checklist before Next unlocks. Tutorial text audit of all 8 steps: no other slogans found; step 5 checklist label normalised from "Lab" to "Research Lab" to match the other steps.

## 2026-12-30-beta2-fix268

- Build card name clipping fixed with one general formula, no per-name hacks: every multi-word building name splits into two lines at a word boundary, and fitCardNames sets font = min(base, innerWidth / widestLineWidthPerPx) with the widest line measured on canvas at 100px in the actual font/weight (build cards, drag ghost, upgrade and help cards, phone + desktop; refits after Ubuntu loads). The fix256 scaleX(.68) squeeze is gone (Extractor looked distorted; Satellite/Rocket/Geothermal/Shield names overflowed the phone card by 4-6px per side and Observatory overflowed desktop by 5.3px). Phone build cards enlarged 8dvh to 12dvh so the formula keeps longest names readable (phone fonts 6.21-8.5px, desktop 7.8-12px). Harness phone 915x412 + desktop 1280x800, all 4 categories (22 cards) + drag ghost for all 29 buildings: card overflow 0, scroll overflow 0, transform none everywhere, min text-to-card-edge gap phone 3.2px / desktop 5px, 0 exceptions.

## 2026-12-30-beta2-fix267

- Fed percentage removed from the energy HUD (user decision): the rate is plain net per second again, red in deficit, no "% fed" suffix; the HUD title lists starved buildings by name without percentages. Tutorial step 4, Help Energy and the in-game changelog no longer mention a fed percentage. The vanilla priority allocation itself is unchanged: expensive buildings still eat first, cheap buildings can still starve. Tutorial Next has no lock icon (grey disabled only) and checklist done state is a full green circle, no tick.

## 2026-12-30-beta2-fix266

- Tutorial card phone clipping fixed, full surface audit (lobby, all 8 tutorial steps, HUD, build categories/cards, research tabs; phone 915x412 + desktop 1280x800, rendered size/clipping/overlap/icon numbers): phone card height cap was 88px, clipping the body on every step (scrollHeight/clientHeight 46/26, step 4 91/26), and the checklist was nowrap with hidden horizontal scroll, hiding Gas Condensation on step 2 (359/291) and Thrust off on step 5 (389/370). Checklist now wraps, phone card max-height is 100dvh-132px (card x217+ never overlaps categories/cards at x<100, bottom stays above the menu). Desktop step-2 card narrowed 480 to 430px, clearing the Engineering research tab (was 782px2 overlap). Lobby/HUD/cards/icons measured clean on both sizes, no oversized icons.

## 2026-12-30-beta2-fix265

- Phone lobby huge chevron/lock icons fixed: a phone media rule `#lobby .sheet svg{width:120px;height:86px}` (descendant selector, meant for the logo) also sized the mode chevrons and the Locked button lock icon to 120x86 on phone landscape. Changed to child selector `#lobby .sheet>svg`, and `.oi` icons now carry a max-width/max-height 1.25em cap so a broad svg rule cannot blow them up again (Help resource icons 52px/44px font and 76px/64px font stay under the cap). Icon-size audit harness phone 915x412 + desktop 1280x800 across lobby locked, Records badges, tutorial/build/HUD/broadcast: before, phone chevrons+lock 120x86; after, phone chevron 13.8px, lock 18px, desktop chevron 21.1px, lock 21px, no oversized icon anywhere, 0 exceptions.

## 2026-12-30-beta2-fix264

- Own SVG icon set everywhere, no emoji/glyph icons: one flat-polygon design (fill = current colour, shade stroke) for minerals (hexagon), gas (pentagon), energy (bolt), warning, done check, pending ring, researching half-disc (rotating), lock, team diamond, arrow and mode chevrons. Applied in the tutorial checklist/Next/body, HUD resources, build/research/upgrade card costs and energy, drag ghost and Destroy refund, broadcast messages, lobby Locked button, Records locked-achievement badges, Help resource icons and Sirius team rows. Source audit: no pictographic/dingbat characters remain in index.html (only em dash, middle dot and ellipsis typography). Harness phone 915x412 + desktop 1280x800: tutorial pending/done/researching/lock, HUD, lobby lock, Records badges render as SVG, DOM emoji audit empty, 0 exceptions.

## 2026-12-30-beta2-fix263

- Tutorial action detection, all 8 steps: Next is locked (grey, disabled) until the step's required action is verified in live state, with a progress checklist on the card (pending / researching / done; demolishing unchecks). Step 1 requires Wind Turbine + Extractor + Research Lab built before the Research step; step 2 requires Mass Conversion + Gas Condensation finished (researching is not done); then Mass Converter + Gas Condenser, energy net >= 0 + Energy Storage + Battery, Thrusters researched + Thruster built + thrust set and reset to centre, Turrets researched, Fuel Collection researched. No skip, no auto-advance.
- Tutorial progress version reset: previous click-through unlock is invalid (genuine finish indistinguishable, reset all). Sirius Assault is relocked for everyone until the new action-detected tutorial is finished (orbitarTutDoneV2).

## 2026-12-30-beta2-fix262

- Tutorial card no longer blocks Build: moved from bottom-left (over the Build panel categories/cards on phone and desktop) to a top strip between resources and leaderboard, height-capped above the build panel and planet slot ring, compact Next column on phone, long step-4 body scrolls inside the card with Next always visible; Research step card narrower so research tabs stay clear. Harness (phone 915x412 + 740x360, desktop 1280x800, all 8 steps, build/research/thruster panels open): no category/card/menu/board/bars/tab centre blocked, no slot centre blocked.

## 2026-12-30-beta2-fix261

- Skip tutorial option removed entirely: no Skip button on the tutorial card and no Skip link in the locked Sirius lobby. Sirius Assault unlocks only when the tutorial is finished; players who already finished (orbitarTutDone set) are unaffected.

## 2026-12-30-beta2-fix260

- Sirius spawn enemy-base hardening (fix258 insufficient): root paths were local reset() team0 placing Sirius B players in Sirius A before the server snapshot, plus unguarded restore/wake/no-spawn snapshot adoption. Public Sirius no longer local-places; fresh-planet enemy-belt positions are rejected/home-placed on client restore/wake/presence and Worker join (fresh home respawn) and sync (teleport rejected, force adopt home); developed planets in enemy territory restore normally. Reset flag persists across Durable Object eviction. Harness: Worker fresh B in A respawns distB 4716, sync teleport rejected, developed restore kept; client guard distOwn 4200.
- Sirius Assault locked until the tutorial is finished or explicitly skipped: lobby Sirius preview/title/Play grey with reason, Solar Arena is the tutorial entry, explicit Skip tutorial link in locked lobby, startMode guard covers Play/Enter/deep-link/rejoin (sandbox exempt).

## 2026-12-30-beta2-fix258

- Sirius spawn opponent-base fix: match reset re-placed players at home belt but kept stale last-sync timestamp, so join-restore extrapolated up to 20 minutes of gravity from the fresh spawn and could land in the enemy system. Reset now stamps placed players fresh, reset-placed joiners always take a fresh home spawn, extrapolation match clock is elapsed at last sync (not wall now), bot placement uses paused elapsed. Client spawn/reset adoption validates distance to own star (nearest-star check accepted enemy belt). Harness: existing Sirius B joiner ages 60-3600s all spawn distB 4800, new player own belt 4200.
- Tutorial greyed category/Research stroke is grey shade (rgb 96,101,107 / 84,84,84), not category colour; tutorial highlight ring inset inside button border (outline-offset -7px), no overlap with adjacent Research button on phone.

## 2026-12-30-beta2-fix257

- Mass (converter) bar moved inside the bars stack directly above Fuel, same width/height as Fuel (78% / 15px desktop, 2.9dvh phone), 5px gap on desktop and phone. Was a separate absolute element (bottom:92px, width 420) that floated 54px above Fuel on phone and read thickest; Fuel/HP positions unchanged.

## 2026-12-30-beta2-fix256

- Phone build labels readability floors (name 9px, long 8px, cost/energy 8px, condensed nowrap) with card proportion unchanged 8dvh; fullscreen button shifted clear of the right Focus/sandbox/Terminate stack on phone. Mobile leaderboard: Arena top 5, Assault 2 per team always, own row replaces 2nd own-team row if outside; desktop unchanged.

## 2026-12-30-beta2-fix254

- Leaderboard own row reverted to pre-fix250 original: translucent gold background rgba(255,216,61,.28), 2px gold outline, weight 900, team-colour name; solid yellow pill and black text removed, team left bar retained.

## 2026-12-30-beta2-fix253

- Original leaderboard restored (client only, Worker fix249): translucent dark panel, pill rows, translucent header, replacing the flat vanilla-grey board. Team left bar fixed (fix250 `border:none!important` had killed the inline team border): Sirius blue/gold, Solar red/blue/green, own row yellow with dark text plus team bar, names nowrap ellipsis, phone panel fit landscape and portrait.

## 2026-12-30-beta2-fix252

- Leaderboard phone names nowrap ellipsis (Commander no longer splits), wider phone panel, score fixed right, Sirius anchor icons right-aligned.

## 2026-12-30-beta2-fix251

- Leaderboard readable pass on the flat vanilla panel (own row yellow restored, white row text, centred green header) and broadcast messages Ubuntu 700 scaled with outline.

## 2026-12-30-beta2-fix250

- Vanilla redraw: option card 8dvh / category 9.875dvh fixed stack, bottom-aligned text, plain cost/energy labels, sprite 73% of card; terrain one dominant ocean (largest sea ~73% median) plus 1-2 small patches, sea touches rim.
- Slot frame floats like vanilla: centre R+21.1, dash 0.32 / gap 0.111 of frame, grey RGB 101 rounded caps, faint interior shade; building ring stays R+14.
- Destroy drag ghost 9.5dvh covering the box, sprite 73%, border shade x0.81; leaderboard flat vanilla panel 21.75dvh, green header, grey body, flat rows, own row yellow.

## 2026-12-30-beta2-fix249

- Vanilla formula set: slot ring fixed R+14 (vanilla R+35 x0.4 scale) so empty frame and building stay aligned at every planet size, Worker parity for slot geometry/ground sink/muzzle; turret muzzle comment-swallowed `lat` bug fixed.
- Earth terrain seeded by planet name: spline seas, no coast stroke, soft gradient shade band 0.070R inside edge (shade x0.85), team rim retained.
- Building bodies and UI borders shade x0.81, border widths scaled by screen height in dvh. Destroy box and slot frame exact scale unchanged.

## 2026-12-30-beta2-fix248

- Electrolyser build card shows cost and energy only like other cards; removed the "2 -> 1.5" conversion label from the card. Conversion rate remains in the description popover.

## 2026-12-30-beta2-fix247

- Exact vanilla Destroy scale (client only): measured live_28015 1280x800 box bbox 72x73, label 58x13, refund icon 10x9 + number 10x7, dash 15 long / 5 thick, box bottom 113 above screen bottom, gap 36 to fuel bar. Implemented in dvh (box 9.0625dvh, label 2.25dvh, refund 1.375dvh, border .625dvh, bottom 14.125dvh) so phone/desktop proportion identical; invisible 124px thumb drop pad retained.

## 2026-12-30-beta2-fix246

- Exact vanilla Destroy box: square corners (border-radius 0), transparent dark-red interior kept, dashed frame/label/refund unchanged, frame stroke on universal token clamp(2px, .55dvh, 3px).

## 2026-12-30-beta2-fix245
- Explicit vanilla slot-frame scale conversion (client only): vanilla spawn radius 125 vs ours 50, factor 0.4 (2.5x); slot centre +35 -> +14, frame 70 -> 28, inner edge touches surface. No global world rescale; slotRing 1.28R already equals R+14 at spawn. Building location unchanged.

## 2026-12-30-beta2-fix244
- Vanilla empty slot frame (client only, Worker unchanged at fix235): grey dashed square, 3 dashes per side, no fill, no shadow, no double outline, per VM live_28015_demolish_press / live_29729_build_menu_for_demolish. Decompile slot centre radius+35 with ~70 frame at vanilla R125 scales x0.4 to centre R+14 / frame 28 at our spawn R50; shipped centre R+15 at slot size 30 so inner edge touches surface. Built building sprite location unchanged, frame only.

## 2026-12-30-beta2-fix243
- Empty slot frame outer render (client only, Worker unchanged at fix235): frame centre moved R+11 to R+18 so the dashed square inner edge sits outside the surface (frame half 15 at slot size 30), with white contrast stroke, dark shadow and outer dark outline readable over the Earth rim. Built building sprite world position unchanged (only empty-frame inward offset changed).

## 2026-12-30-beta2-fix242
- Lobby player line (client only, Worker unchanged at fix235): both modes show just "<humans> human(s) + <bots> bots" (e.g. "1 human + 10 bots", "0 humans + 9 bots"); no total players, no 5v5 wording, no-count fallback blank.

## 2026-12-30-beta2-fix241
- Lobby name input font (client only, Worker unchanged at fix235): name input set to Ubuntu 700 with system-ui/sans fallback, centred (was serif when Ubuntu unloaded because the generic input font shorthand had no fallback). Main-page subtitles unchanged from fix240: "One star · 3 Teams · 6 hours" / "Two stars · 2 Teams · 60 min".

## 2026-12-30-beta2-fix240
- Main-page team-count labels (client only, Worker unchanged at fix235): Solar mode subtitle now reads "One star · 3 Teams · 6 hours" (Red/Blue/Green) and Sirius "Two stars · 2 Teams · 60 min", replacing the generic "Team arena"/"Team assault" wording. Timer and player counts on the mode cards unchanged, no layout change.

## 2026-12-30-beta2-fix239
- Electrolyser resequenced + Gravity Tractor reference (client only, Worker unchanged at fix235): Resources build order now Extractor, Gas Condenser, Electrolyser, Mass Converter, Collector, Mining Drone Factory (display order only, no id/cost/rate/prereq change). Electrolyser tooltip states exact conversion (2 minerals/s into 1.5 gas/s, 50 energy/s, anywhere, Electrolysis research) and card label shows short rate. Gravity Tractor stays after Thruster in Tech (Gravity Manipulation requires Magnetism+Thrusters); tooltip now states captures 1 roaming moon (+3 slots), Earth slot only, disabled while landed, 60 energy/s, card label shows moon +3 slots. Build and research cards get a custom description popover (desktop hover/focus, phone long-press, drag cancels) with exact numbers for all 29 buildings and 19 research cards; resource words in the popover render as HUD icons (cyan mineral hexagon, green gas pentagon, yellow energy bolt, battery capacity) with numbers adjacent and plain text retained in the aria-label. Phone popover shrunk to 238px/11px. No balance change.

## 2026-12-30-beta2-fix238
- Capacity battery icon proportion (client only, Worker unchanged at fix235): the top-HUD capacity battery was a fixed 15x29px, about 2.1x the 14px resource glyph height on phone (915x412) and 1.6x the 18px glyph on desktop. It now scales at 1.15em of the resource text (about 16px phone, 21px desktop), fill column and segment ticks unchanged and still readable, capacity text font unchanged, no HUD overlap with Star system. HP and Fuel bar labels now Ubuntu 700 like Star system/Solar/Destroy (were weight 400), bar heights proportional (phone fuel 2.9dvh/hp 3.6dvh, label 2.4dvh; desktop fuel 15px/hp 20px, label 13px), centred with no clipping.

## 2026-12-30-beta2-fix237
- Phone Destroy scale, build panel fit, HUD typography (client only, Worker unchanged at fix235): phone Destroy frame shrinks 88px (21% of 412px height) to 16.5dvh (68px, 16.5%), ghost 72px to 13.1dvh (54px, build-card size), refund and Destroy label proportional; invisible drop pad grows 18px to 28px so the thumb target stays 124px wide. Desktop Destroy unchanged (76px frame, 64px ghost at 1280x800). Phone build panel: category buttons and cards 11.5dvh, one unwrapped card row, cost/energy labels inside the open-row margin, panel anchored above the menu buttons, so Combat/Energy/Resources/Tech and all card labels are fully inside 915x412 and 800x360. HUD typography unified on Ubuntu 700: Star system/Solar (and Sirius A/B) were weight 400, Destroy/refund weight 800, chat bubble and tutorial card system-ui; all now Ubuntu 700 with the same outline treatment as the Commander nameplate and card names.

## 2026-12-30-beta2-fix236
- Drag ghost square card geometry (client only, Worker unchanged at fix235): the dragged building card (destroy and build) now uses the exact build-list card geometry — square aspect ratio, border, radius, sprite and name font all proportional to card size, phone build ghost matching the 13.5dvh phone build card, destroy ghost sized square to fit inside the Destroy frame with its dashed border visible. Category colour retained, ok/bad shown as outline only.

## 2026-12-30-beta2-fix235
- Lobby no longer simulates gameplay (client + Worker terminate hardening): the physics step returns immediately in menu mode, so a roaming moon drifting through the menu planet's capture field can no longer toast "Need Gravity Manipulation tech" / "Build a Gravity Tractor" / moon limit/cooldown on the main page, and no collisions, discovery, sampling, damage or economy run behind the lobby. In-game behaviour unchanged. Destroy box is now the vanilla transparent dotted frame (near-see-through interior, thick dark-red dashes), the drag ghost (destroy and build) uses the normal building category colour (Extractor purple) with ok/bad shown as outline, and phone upgrade/build card border, radius, sprite and font scale proportionally with the shrunk cards. Worker: terminate is accepted with a valid token even after session rotation, so a sole human returning to the lobby pauses Sirius immediately instead of holding a zombie record to the 20-minute idle kick.

## 2026-12-30-beta2-fix234
- Strict vanilla energy priority solver (client + Worker, user decision "just follow vanilla"): generation is allocated in priority bands by building price, priority = min(20, int(mineral cost/25)), expensive buildings eat first and cheap buildings can starve to exactly 0% (Extractor/Research Lab stop in a hard deficit, research does not progress). Battery buffers surplus leftover only and no longer discharges into a deficit; capacity is reserved for the 700mAs rocket spike and thruster overdrive. HUD shows net rate with % fed and lists starved buildings in its title; tutorial, Help and Battery card teach the rule. Worker parity: server bots and extrapolated humans use the same allocator, research/upgrade timers scale by Lab/building allocation. Costs, rates and generation unchanged; bot deficit cover (generation before consumers) unchanged, so normal bot build order sees no deficit. Also Sirius pause hardening: menu terminate is sent by WebSocket and beacon both, and an explicit client socket close counts as leaving even if the tab was idle-flagged, so a sole human returning to the lobby pauses the match timer immediately instead of leaving a counted zombie.

## 2026-12-30-beta2-fix233
- True vanilla Destroy box + phone panel fit (client only, Worker unchanged at fix226): drag-to-destroy now shows the original's small square dashed dark-red slot bottom-centre above the fuel/health bars, with "Destroy" above the box and the refund (mineral icon + amount, gas too when the building cost gas) inside it; the dragged building card snaps into the box and covers the refund on hover, exactly like the original. The wide red pill form is gone. Phone Research/Upgrades panel now fits the viewport with margin, the Sirius Assault/Copy link buttons hide while a panel is open so tabs are never overlapped, and upgrade/choose cards shrink on short landscape phones so the whole Choose upgrade row is visible with nothing clipped. Desktop panel unchanged.

## 2026-12-30-beta2-fix232
- Persistent thruster vector, pure vanilla (client only, Worker unchanged at fix226): drag in the Thrusters panel to set direction and power, release, and the planet keeps thrusting with the panel closed, exactly like the original — no stop pill and no Stop button were added. To stop, open the panel and drag back into the centre ring (the existing 18% power deadzone, now drawn as a visible dashed ring with a centre dot; tapping/pressing inside the ring resets thrust to zero immediately, and the panel reads "Power NN% · ON · drag to centre to stop" / "Stopped · drag out to thrust"). Death, respawn, mode switch, menu, window blur and tab-hidden still reset thrust; running out of gas keeps the vector set and thrust resumes on refuel; emergency 150% overdrive still needs sun-fall plus Battery capacity and clamps back to at most 100% when capacity empties. Gas burn, spool and capacity-spike constants unchanged. Also font-fit the phone Research/Thrusters menu labels so they no longer clip inside their 13.5dvh buttons (no button resize). Tutorial, Help (Move), Thruster building text, in-game Beta 2 changelog, README and docs/DOCUMENTATION.md updated.

## 2026-12-30-beta2-fix231
- Death drop split + fuel drops (client only, Worker unchanged at fix226; shards were never server-synced, so no Worker parity change and no extra polling/alarms): a destroyed planet — player kill, bot death, remote human death seen in a snapshot, or your own death, in Solar and Sirius — splits its wreck into up to 12 mineral, 8 gas and 4 orange fuel drops. Totals are minerals mass/80 and gas mass/240 as before, plus fuel from what the victim had left capped at 300s (5:00, so a kill never refills a full tank and a fuel death drops about no fuel); amounts are integers with the rounding remainder spread +1 over the first drops, so each kind sums exactly to its total. Fuel drops are orange teardrops beside the cyan mineral crystal and green gas bubbles, are pulled by Magnet and fetched by mining drones like other shards, and add fuel up to the tank capacity with exact feedback (+75s fuel / partial tank-full / Fuel full). One death spawns one drop set: the immediate kill spawn and the later snapshot death cannot double-spawn. Help (Refuel/Kills/Solar teams), the in-game Beta 2 changelog, README and docs/DOCUMENTATION.md updated. Item 3 of the vanilla queue was skipped with no build: the HUD already reads Star system / Solar and Sirius A/B, the scoreboard already shows planet count, and no seed exists in client or Worker state to display.

## 2026-12-30-beta2-fix230
- Vanilla achievement counters (client only, Worker unchanged at fix226): Records gains a Vanilla classics group with the eight original achievements — destroy an asteroid with a Kinetic Turret, get hit by an asteroid, destroy 1,000 asteroids, crash into the sun, destroy a satellite, own 5 satellites at once, launch 100 satellites, satellite crashes into a planet — taking the total from 28 to 36. Counters persist in this browser (localStorage `planetarRecords.van`, no server sync), every one shows live progress on its Records card and detail popup, and asteroids destroyed / satellites launched join the Records stats row. Only player-caused/player events count: bot kills and launches, visual-only projectile replays, collision-shattered asteroids and rejoin satellite restore never credit the player, own-5 is best simultaneous ownership (sampled at launch and every achievement check), and Sandbox/menu never count. Help/Records, the in-game Beta 2 changelog, README and docs/DOCUMENTATION.md updated to 36 achievements in five groups.

## 2026-12-30-beta2-fix229
- Drag-to-build (client only, Worker unchanged at fix226): drag a building card from the Build panel and a ghost with the real sprite, name and exact mineral/gas cost follows the pointer; the rotating dashed slot under it highlights green when the build is legal and red when it is not (occupied slot, Gravity Tractor on a moon slot, missing research, or not enough minerals/gas, with the reason on the ghost). Release on a slot to build, release anywhere else to cancel with no charge; a denied drop explains why, charges nothing and leaves the card armed. Moon slots are valid targets. On phones the ghost and drop point sit above the finger so the slot stays visible. The existing click paths (click card then slot, click slot then card) are unchanged. Help, tutorial step 1 and the in-game Beta 2 changelog now describe drag-to-build.

## 2026-12-30-beta2-fix228
- Vanilla drag-to-destroy demolish (client only, Worker unchanged at fix226; live on Pages): drag a placed building off its slot and a Destroy zone with the building ghost appears; drop it there to demolish and recycle a quarter of its build cost (minerals and gas, rounded down), release anywhere else and nothing happens. A plain press/click only selects the building now — the old select-then-Recycle popup is gone (the confirm box remains for moon/satellite actions). The slot tooltip states the recycle value. Help and the in-game Beta 2 changelog caught up in the docs pass after fix231.

## 2026-12-30-beta2-fix227
- Starting tutorial (client only, Worker unchanged at fix226; live on Pages): an approved 8-step first-time tutorial card (Skip always available, non-blocking, pulsing ring on the real HUD button each step points at): goal, first buildings, research, grow + gas before thrusters, energy deficit and Battery capacity, thruster movement, fighting/score, and do not fall into the sun. It teaches the same order the bot guards enforce (gas before Thruster, Battery before Rockets).

## 2026-12-30-beta2-fix226
- Bot build-order guards (client + Worker parity; live, Worker slug fix226): bots must build a Gas Condenser before researching/building Thrusters and a Battery before Rockets research / Rocket Launcher, so they no longer burn gas they cannot replace or queue rockets they cannot launch (700mAs spike). Battery moves ahead of Collector/Rocket Launcher in the bot wish list. Bots also cover a power shortage before adding consumers: generation must cover use plus the next consumer, upgrading a Wind Turbine when slot-full, and falling through without deadlock when they cannot afford it. Player numbers unchanged; this is bot behaviour only.

## 2026-12-29-beta2-fix225
- Sirius bot early planet capture (client + Worker parity): objective steering already overrode nav movement, but nav still drained thruster gas first, so Worker bots burned 2.2 gas/s against 0.93/s income and ran dry about 57s after building their Thruster; A3/B3 bots never reached the capture ring. Nav thrust/drain is now skipped while Sirius objective steering runs (flee unchanged), and Worker objective drain is scaled by thrust fraction like the client. Harness: A2/B2 ring arrival 2/4 -> 4/4 (469-537s), A3/B3 0/4 -> 4/4 (593-713s).
- Music scheduler freeze: after muting music or backgrounding the tab, the scheduler tried to schedule every missed bar in one tick on unmute/return (about 270 bars after 10 minutes, multi-second freeze). It now resyncs to the current time instead of catching up.

## 2026-12-29-beta2-fix224
- Documentation and achievements catch-up to fix222/223 (client + docs, Worker unchanged at fix222): Help's Sound card is now Chat and settings, so Enter/Tab chat, automatic profanity masking, the Settings Chat On/Off toggle and the privacy policy link are discoverable in How to play (chat had no Help entry). Tycoon achievement shows live progress (best minerals held / 5,000) like the other countable achievements. In-game Beta 2 changelog date range and Gamemode wording corrected. README, docs/DOCUMENTATION.md and docs/BETA1_DESIGN.md now document chat safety/privacy and the client-only build rule (Pages carries the newest slug; the Worker may lag on client-only fixes and must match only when worker.js changes).

## 2026-12-29-beta2-fix223
- Fullscreen phone lobby fits without scrolling (client only, Worker stays fix222). Root cause: the lobby sheet was capped at max-height:100vh with overflow-y:auto, so the dvh-sized stack (about 115dvh) became an internally scrolling box in fullscreen and the How to play / Records row sat below the fold; the auto-fit transform scaled that capped box and could never reveal the scrolled-out content. fitLobby now uncaps sheet height/overflow before measuring and scales the whole stack into the visual viewport. It also refits on fullscreenchange (previously missing) and visualViewport resize, with settle retries, so entering/exiting fullscreen recomputes against the real height.

## 2026-12-29-beta2-fix222
- Chat safety for portal submission (client + Worker): profanity in chat messages and player names is masked with stars on the server at ingest and again in the client on display/send, with leetspeak-lite normalisation (sh1t, f.u.c.k, fuuuck mask; Assault, class, Scunthorpe and planet names pass unchanged). Messages are never blocked; existing 120-char cap and rate limit unchanged.
- Settings gains a Chat On/Off toggle (persisted in localStorage as orbitarChat, default on). Off hides the chat input, log and overhead bubbles, suppresses the chat blip, and Enter no longer opens chat. Takes effect immediately and survives reload.
- New privacy.html policy page (effective 2026-12-29, no external requests), linked from Settings. Contact is via the platform game listing/developer contact; a direct contact email is still to be decided by the developer.
- No gameplay, balance, physics or protocol change.

## 2026-12-29-beta2-fix221
- Achievements 26 to 28: Fully Charged (one of your Sirius anchors reaches phase 3) and Closing Stars (alive in Sirius Assault when the stars start closing at 45:00), both in the Sirius Assault group in Records. Client only, Worker unchanged at fix219.
- Stale text fixed: in-game Beta 2 changelog trajectory line now says grey first-impact cross only (was green/red ghost disc), README current-scale heading beta1 to beta2, DOCUMENTATION proto/world headings and Records count caught up.

## 2026-12-29-beta2-fix220
- Documentation and achievements reconciliation (client + docs, Worker unchanged at fix219): README, docs/DOCUMENTATION.md and docs/BETA1_DESIGN.md caught up to fix199-219 — Sirius separation 40000 and own-planet-only anchor charging, Lance 350/350+175/350+200+200 with shield bypass, Collector range 3800 and x1.5 gain, rocket launch 700mAs, Sirius Sampler capture/charge rules, safe-spawn threshold, paused empty-mode timers and quota discipline, phone low performance mode/fullscreen. Stale beta1 labels and the deploy grep fixed.
- In-game help accuracy: goal text names both modes, Shield Generator help states laser/Lance beams bypass shields, Collector/Refuel help states the new break-even point, Sun Skimmer achievement text matches its trigger. Build-id meta tag was stale at fix217, now matches the client slug.
- Records presentation: the 26 achievements are grouped (Exploration / Growth / Combat and survival / Sirius Assault) and countable achievements show live progress (kills, best score, longest survival, planets discovered, Engineering upgrades, technologies, Earth slots) on the card and in the detail popup. No new achievements, no gameplay change.

## 2026-12-29-beta2-fix219
- Both mode timers now only move while a human is in the mode. An empty Sirius Assault match pauses whole: clock, bots, capture and anchor charging freeze, the lobby shows Paused with the frozen time, and the first join resumes it. Empty over 5 minutes starts a fresh match instead of inheriting developed bots at a stale clock. An empty Solar arena pauses its 6-hour cycle the same way; empty over 30 minutes starts a fresh cycle. Settlement in both modes always finishes, then the next match/cycle waits paused at full time for its first player. Empty rooms also schedule no wake-up alarm at all.
- Assault spawns are no longer packed together. The safe-spawn picker was maximizing orbit periapsis (up to 3800 points) while separation from other Earths was worth at most 108, so every Earth landed in the same safest arc. Safety is now a threshold (300-second periapsis at least 2300, 623 above the star surface) and separation decides among safe spawns. Match-reset test: closest same-team pair 2632 / 3215 units, minimum periapsis 2313. Client and Worker.

## 2026-12-29-beta2-fix218
- Server quota burn fixed (both modes died 2026-12-28 evening on the free-tier daily caps: 124,836 Durable Object requests and 104,847 rows written against 100,000/day each; reopened 2026-12-29 about 09:55 JST when the reset took effect). Root cause: the empty Sirius room alarmed every 1 second around the clock, about 86,400 requests plus alarm writes a day before any player joined; every lobby tab also polled both mode states every 2.5 seconds. Now the Sirius bot alarm runs only while humans are present (empty bots/capture freeze, same as Solar; the match-end alarm still cycles matches), lobby state answers are cached 5 seconds at the edge, lobby polling is 6 seconds and stops in hidden tabs, and Sirius/bots checkpoints write every 60 seconds instead of 30. Client and Worker.

## 2026-12-29-beta2-fix217
- Phone slow-motion fixed: low performance mode now catches simulation up to real time within a 26ms physics budget (was 1 step per frame when physics looked expensive, about 0.13x speed: 2 game-seconds per 15 real seconds). Physics cost meter now measures per step, not per frame. Bot brains decide at 15Hz staggered in low perf with cached thrust between decisions. FPS readout now shows sim rate (target 1.00x).
- Thruster panel: "Power 100% · capacity depleted" now fits the phone panel fully with no layout or size change (info line font only). Client only.

## 2026-12-29-beta2-fix216
- Fullscreen button fixed: it sat inside the pointer-events-none HUD layer and never re-enabled pointer events, so taps passed straight through it in every browser (confirmed dead in Chrome and Samsung Internet). Same sweep fixed the rotate hint Play anyway button, chat input, terminate popup and Sirius ending click-to-skip. A synchronous throw on the fullscreen options object now also falls back to a plain request. Client only.

## 2026-12-29-beta2-fix215
- Low performance mode (Settings toggle, default on for phones, remembered): render pixel ratio fixed at 1.0, fog sheet quarter resolution, shield dome flat fill without the 638-cell hex projection, Earth stroke 40 segments instead of 128, burst cap 50/6 instead of 140/14, one star layer, flat sun/star glow, laser outer glow off, trajectory recompute at most every 200ms with fewer stroke chunks, static emergency vignette. FPS readout shows while it is on. Gameplay, physics, fog information and Lance telegraphs unchanged. Client only.
- Collector beam is zoom-limited: full width at zoom 0.12 and closer, thinning to 32 percent at whole-map zoom (centre strand 6.5px to about 2.1px, dashes 20px to about 6.4px, glow dots shrink with it). It was screen-constant, so zoomed out the beam stayed thick while the planet shrank. Low performance mode draws one strand and no glow particles.
- Fullscreen button now reports refusal: if the browser blocks fullscreen (some in-app browsers and iPhone Safari do), a notice says to open the game in Chrome instead of silently doing nothing. Fullscreen hides the browser toolbar and locks landscape where allowed; tap again to exit.

## 2026-12-28-beta2-fix214
- Landed Sampler on your own Sirius planet also quickens that anchor's phase charging: +50 percent charge rate per landed Sampler teammate, capped at double. Phase 2 at 180s held becomes 120s with one Sampler landed, 90s with two; phase 3 at 480s becomes 320s or 240s. Client and Worker parity.

## 2026-12-28-beta2-fix213
- Collector buffed: fuel gain x1.5 at every distance and range extended 3400 to 3800, after real multiplayer play showed fuel is hard to get with many players crowding the sun. Break-even against fuel drain moves from Mercury orbit outward; refuelling takes about a third less time. Sirius Sampler no longer reuses Solar planet samples or Engineering: in Assault a landed Sampler surveys the planet and captures it faster (landed capture power 1.5x, with Sampler 2.25x), client and Worker parity.

## 2026-12-28-beta2-fix212
- Rocket launch capacity consumption nerfed from 800 to 700 mAs per launch, client and Worker parity, Help and tooltips updated.

## 2026-12-28-beta2-fix211
- Laser damage bypasses shields: the shield 25 percent reduction no longer applies to laser turrets or the Lance charged beam, client and Worker parity. Heat lab reduction still applies. Shields keep full effect against kinetic, twin, defense, rockets, drones and collisions.

## 2026-12-28-beta2-fix210
- Sandbox Autoplay button: the same bot brain that drives sandbox bots drives your planet (Sirius objective logic in Assault sandbox, battle/economy logic in Solar sandbox); tap again to take back control. How to play, Records/changelog/settings panels and the Sirius leaderboard resize for short landscape phones. Phone frame rate: canvas pixel ratio capped at 1.5 on coarse pointers and adapts down to 1.0 under load, recovering when frames are fast again.

## 2026-12-28-beta2-fix209
- Phone buttons scale further with screen height (menu/build cards, right stack, thruster panel, resources, chat, settings), fullscreen button is a custom game-style SVG icon with a fallback request for browsers that reject fullscreen options (toolbar kept appearing because the request silently failed), lobby/logo double-tap zoom disabled, and sandbox entry taps count on the planet logo or the title with a forgiving 4-second window instead of needing five accurate title clicks.

## 2026-12-28-beta2-fix208
- Lobby auto-fit: the sheet is measured against the real viewport on load, resize and rotation, and scaled down if it would overflow, so every phone size fits without per-device tuning. Help overlay temporarily unscales so it stays full-screen.

## 2026-12-28-beta2-fix207
- Phone lobby fits landscape height: logo, title, name, mode box, Play and rows are sized in viewport-height units on short coarse-pointer screens, so nothing is cut off below the fold. The mode box height was still the desktop 250px.

## 2026-12-28-beta2-fix206
- Lance hits now animate on the Earth itself: long warm damage flash, surface impact burst toward the anchor, and a team-coloured ring. Sandbox invulnerability previously returned before any flash, so a beam hit showed nothing at all; invulnerable hits now flash too. Online Lance damage events get the same long flash and ring.

## 2026-12-28-beta2-fix205
- Phone play: landscape-first layout. Phone browsers get a rotate hint in portrait (play-anyway allowed), a fullscreen button, and Play requests fullscreen plus landscape lock where the browser allows it. Everything rescales for short landscape screens (resources, system name, menu/build cards, bars, chat, thruster pad, lobby, settings/changelog), the leaderboard starts collapsed on phones and toggles by tapping its header, and two-finger pinch zooms the camera. Viewport no longer pinch-zooms the page itself.

## 2026-12-28-beta2-fix204
- Lance phase 3 main shard now deals the full 350, side shards 200 each. Phase 3 spread was priced 200x3 total, which made a lone main target take less than phase 1; the primary target never takes less for the anchor phasing up.

## 2026-12-28-beta2-fix203
- Lance firing and telegraph SFX are now audible whole-map. They existed but were fog-gated at the anchor position, so zoomed out watching the whole-map beam you heard nothing; anchor shadow events are public information, so the sound now bypasses the fog gate with an audible distance floor.

## 2026-12-28-beta2-fix202
- Lance charged beam damage raised again, past fix201: phase 1 350, phase 2 350+175 piercing, phase 3 shards 200 each. Aegis force field covers all three anchors, so Lance is the punishment for staying inside; a direct hit is now 28-35 percent of a 1000-1250 HP bar before shield/heat-lab reduction. Telegraph, radius, cycle and range unchanged. Client and Worker parity; Worker deploy still held until quota refresh.

## 2026-12-28-beta2-fix201
- Lance charged beam damage raised: phase 1 90 to 250, phase 2 90+33 to 250+125 piercing, phase 3 shards 45 to 140 each. At 1000-1250 full HP the old beam was only 7-9 percent per hit; now a direct hit is about a fifth to a quarter of the bar (shield and heat lab still reduce it). Telegraph, radius, cycle and range unchanged. Client and Worker parity; Worker deploy still held until quota refresh, so public Assault keeps old damage until then.

## 2026-12-28-beta2-fix200
- Sandbox entry now follows the mode previewed in the lobby carousel (Solar preview opens Solar sandbox, Sirius preview opens Sirius sandbox); the type-solar-or-sirius prompt is gone. Password and Sirius team prompts unchanged.

## 2026-12-28-beta2-fix199
- Assault charging: conquering an enemy planet no longer charges your own anchor. Only your own planet charges your own anchor (A1 Aegis, A2 Lance, A3 Crown); holding the enemy planet only denies their charging. Client and Worker parity.
- Assault geometry: star separation 36000 to 40000, so A3/B3 orbit circles have a 8350 gap (was 4350) and their band outer edges a 4000 gap (was tangent at the barycentre, reading as overlap). Closing still ends at separation 20500 from 45:00.

## 2026-12-28-beta2-fix198
- Client/Pages only (Worker parity code patched locally, intentionally not deployed; live Worker remains fix196 until quota refresh): Assault trajectory now always includes every non-exploded A1-A3/B1-B3 planet in gravity and first-impact prediction regardless of fog, so a line aimed at B3 terminates on B3 instead of passing through it toward the star; landing light no longer needs discovery for known Sirius planets; emergency periapsis uses swept planet intercept.
- Shield dome: every hex cell drawn at every zoom with fine bright-yellow lines (was sparse coarse pale pattern zoomed out), batched for performance.
- Assault bots: orbital-transfer steering far from target (preserve prograde orbital speed, capped radial approach), velocity-matching only near the capture ring. Old steering braked orbital speed toward planet speed and bots fell into their star instead of capturing A2/A3; harness 0/16 planet bots reached their ring in 900s before, 16/16 after (median 275s, no star crashes). Same thruster, gas and spool limits.

## 2026-12-28-beta2-fix197
- Client/Pages only (Worker intentionally not deployed; remains fix196): Solar/Arena lobby now shows the same closed state as Sirius/Assault when its state endpoint is unavailable, with disabled one-line local reopen label, closed subtitle/preview/net text, and fixed Play button height. Availability is probed every 2.5s and Play re-enables automatically when the endpoint returns HTTP 200; older Worker build ids no longer trigger a client reload/banner.

## 2026-12-28-beta2-fix196
- How to play: Sirius Assault tab replaced by Gamemode section with selectable Solar and Sirius options; Solar topics added, existing Sirius topics preserved, default option follows the lobby mode selected.
- Lobby layout: Play button fixed 64px height in Solar/Sirius/closed states, closed label one line with reopen time shown in the player's local timezone (no timezone abbreviation), compact short-viewport lobby spacing so mode switching does not shift How to play/Records or require scroll at desktop size. Arena-priority routing and automatic Sirius reopen at the quota-refresh cutoff unchanged.

## 2026-12-28-beta2-fix195
- Arena priority until Cloudflare quota refresh 2026-12-29 08:00 HKT: Solar/Arena temporarily runs memory-only on the existing Sirius Room object with hard state isolation; Sirius is closed at the router/lobby with reopen time shown. At cutoff routing automatically returns Arena to ArenaRoom and Sirius to Room with fresh Sirius state; no manual deploy needed.

## 2026-12-28-beta2-fix194
- Arena 1101 root cause: Durable Objects free-tier rows read/written quota exhausted (per-second Sirius state persist + 1s alarm force-flush); unguarded metaGet then threw on arena/state. Fix: quota errors degrade to memory-only, persistence checkpoint throttled to 30s, prune hourly.

## 2026-12-28-beta2-fix193
- Arena recovery: Arena/generic rooms move to a new SQLite Durable Object class ArenaRoom (migration v2); Sirius stays on the existing Room namespace/object. Arena restarts fresh.

## 2026-12-28-beta2-fix192
- Kill resource drops: gas mass/240 (was mass/300), minerals mass/80 unchanged. Single client death-drop path (Worker has no shard drops).

## 2026-12-28-beta2-fix191
- Kill/assist score pool increased: round(300 + victim score x 0.15), replacing x0.08. Effort-share split unchanged (shares sum to pool, remainder to killer). Client + Worker parity.

## 2026-12-28-beta2-fix190
- Assault spawn orbit safety: enemy-star gravity at the 4200-4800 spawn belt is ~23% of mother-star gravity, so plain circular spawn velocity decayed into the mother Sirius (audit: 1720/1728 spawn angles/radii/teams/match-times hit the star within 600s no-thrust, worst 146s; single-star orbit was stable, binary tide is the cause). Spawn now forward-simulates the top-24 furthest-from-Earths candidates for 300s under exact two-star gravity over tangential-velocity scales 0.95-1.10 and radial -0.12/0/+0.12, picking position+velocity maximizing periapsis (audit best >=2612, 935 above the 1677 surface, staying within ~4900 pre-closing). Client + Worker parity, all join/respawn/match-reset/bot paths.
- Arena instance moved to existing ARENA-20261228-FIX133 Durable Object: FIX183/FIX136 returned HTTP 500/1101 persistently after fix189 deploy (two deploys), Sirius FIX145 unaffected. Arena match restarts on the older object.
- Worker Solar bodies carry sampler resource names (parity client).

## 2026-12-28-beta2-fix189
- Sirius recovery: Assault state/connect restored on the existing SIRIUS-20261228-FIX145 Durable Object (new DO names return 1101 on this script; Arena stays ARENA-20261228-FIX183). No new instance names.
- Shield zoom-out: hex detail now draws down to 13px screen radius (sparse subset), fill/rim/hex alpha and rim width boost as the shield shrinks on screen — no longer faint/invisible zoomed out.
- Laser FOV: non-Lance beams gated by actual FOV (own+satellite+owned band) and clipped to it; other-laser loop sound FOV-gated. Lance whole-map shadow unchanged.
- Rockets never damage teammates: client hit-search + both splash loops and Worker hit-search + splash skip same-team Earths (owner self-damage kept).
- Satellites avoid surveying a planet a sibling satellite already captured, and avoid capturing the owner's landed planet.
- Assist score redistributed by actual effort share of the kill pool (Solar/Arena/local; Sirius already did) — fixed +100 removed, shares sum to pool. Asteroid/crash last hit credits any player contribution >=10 in the 15s tag window (was >=25), cause shown as asteroid finish.
- Sampler slower with feel: landed 0.08/s/sampler (was 0.2 = ~13/min), first piece of a resource ~2.2x longer, near-orbit trickle 0.02/s; every whole piece shows "Sampled <res> n/5" + ring animation + collect sound, sampling ring pulse/sparks while running.
- Bots land and sample: bots research Sample Analysis (20) and build Sampler (33), velocity-matched landing approach with approach speed capped by surface distance, wider landing-capture assist (client impact<30/tang<42; Worker gains planet contact capture impact<34/tang<48 — Worker bots previously had no planet collision and bumped/passed through), landed sampling at player rate, takeoff at 5 pieces/110s/low hp. Client + Worker parity; Sirius objective bots untouched.
- Sound: rocket boom/death voices never evicted by kill chime, kill chime delayed 160ms so explosion is heard first; laser loop gain 0.032->0.020, collector 0.013->0.022.
- Sandbox start: player starting Defense Turret replaced by Laser Turret (both Solar and Sirius sandbox setups).

## 2026-12-28-beta2-fix188
- Thruster state clean on death/respawn/restart/match reset: thrust vector, spool, emergency/capacity-depleted flags and the pad arrow/power text (stale 150%) reset via one central resetThrusterState() on every path (reset, mode switch, death, sandbox Sirius respawn, Arena cycle adopt, Sirius match-reset adopt, respawn spawn adopt, server-reset kick). Capacity zeroed on fresh/respawn paths. Both games restarted (fresh timers, 0 humans at verify; Sirius recovered on existing FIX145 DO / Arena FIX183 because new Durable Object creation returns 1101 on this script — existing objects work, new names do not).

## 2026-12-28-beta2-fix187
- Bot respawn clean (score/moon buildings/upgrades no longer retained), damaged bot hp climbs gradually instead of instant full on takeoff, turret/buildings vector-drawn (no atlas blank), Earth cull on render position (no disappear frames).

## 2026-12-28-beta2-fix186
- Multiple Earths on one planet, all planets: landed Earth anchored against soft bumps (no drift, no bumper push), but a hard crash detaches by impact calculation — would-be landed delta-v (1+e)*impact*invLand/invSum >= 15 breaks the hold (equal size impact ~25, small-into-big ~61, big-into-small ~15), with knock-off message and outward break-free kick. Client + Worker parity.
- Two Earths landed on the same planet de-overlap tangentially along the surface only, split half/half, no velocity change (no drift), never pushed into/through the planet.
- Dead respawn elsewhere: spawn separation >=1200 from every Earth including the death spot, and never on/near any planet surface (all planets). No reset; FIX183 instances kept.

## 2026-12-28-beta2-fix185
- Collector continuous voice softer: gain 0.035 to 0.013, pitch 185±35Hz to 132±10Hz slow wobble, harmonic 0.4 to 0.16 through a 520Hz lowpass, reverb send halved. Background only.
- Bot bumper: landed Earth is anchored (bot takes full separation/impulse/friction, landed velocity untouched); Worker human-fixed collision now gives the bot full separation instead of leaving it overlapping snapshot after snapshot; bots steer away inside contact+110 instead of thrusting into a near/landed Earth.
- Refresh landed: restore/wake adopt the landed planet and snap to its surface with the synced surface normal; Worker extrapolation rides the planet surface instead of gravity-only sun-fall. No reset.
- Invisible hit / blue aura / earth flicker: bot laser beams survive snapshot cadence (age drop 0.4s to 1.2s, beam life 0.14s to 0.34s, endpoint tracks target), damage fallback draws the attacker beam; damage flash no longer restarts on repeated laser ticks, softer alpha, same stroke/rim redraw; laser melt aura smaller/softer.

## 2026-12-28-beta2-fix184
- Affordability live: build/research/upgrade cost colours, the Upgrade button and Engineering Engineer buttons/pips now recompute in place on the HUD tick as minerals/gas/special resources change, instead of staying at their panel-open state (red "insufficient" persisting after gaining enough). Upgrade click also rechecks live resources. Already-paid research no longer shows red.

## 2026-12-28-beta2-fix183
- Whole hard reset: fresh Arena + Sirius instances, all old sessions/connections killed, everyone back to lobby. Name reserved only by a player syncing in the last 20s; terminate by session always clears it. Lobby timer/counts poll 2.5s and refresh on lobby entry. Energy bolt back to plain yellow.
- Aegis alive: same pulse emitted by all 3 anchors (kick never stacks, balance), stops when Aegis falls. Lance range 1806 to 5600 (covers inner anchor field), cycle 5s to 6s. Enemies must drop Aegis/Lance before Crown.
- Endings direct on shaded map, no box: losing Sirius explodes through the 60s settlement, then hard reset kicks to lobby. Arena 6h: 60s settlement review text, 8 planets explode one by one, sun last, then hard reset kicks everyone.

## 2026-12-28-beta2-fix182
- Lance attack rework (design unchanged): anchor spins to aim during the 1.2s accumulation, energy gathers exactly on the orb (glow, charge arc, converging sparks, orb-to-tip stream), then laser bursts from the accurate tip (phase 1 grey tip, phase 2 diamond, phase 3 central spear + side blades), all in team colour tone (telegraph, blast disc, beam, ring; white core/countdown).
- A3/B3 overlap: band fills/boundaries plus legacy and ghost A3 rings clipped to each star's half-plane, so no ring crosses the midline into the other system. Band discs themselves never overlapped (outer edge <= half separation, gap 2085 after closing).
- Bots capture A3/B3: while any own planet is missing, roles 0-3 are planet bots (2 to A2, 2 to A3) and dynamic defence cannot steal them; during closing roles 2-3 capture A3/B3 while roles 0-1 attack anchors. Client + Worker parity.

## 2026-12-28-beta2-fix176
- Lance phase 2/3 components redesigned (grey fins with team inlay and layered tip diamond, then central spear and side blades). Team rim is a filled ring, no zoom flicker arcs. Cross-mode snapshots after terminate/switch are dropped and the Assault ending overlay clears on mode switch. Arena reset to a fresh instance.

## 2026-12-28-beta2-fix175
- Sirius/Arena bots tick on the server every second, independent of tab sync/hidden state, so bot pace matches the match timer.

## 2026-12-28-beta2-fix174
- Sirius bots simulate full wall-clock time at normal sync cadence (was capped 0.35s per ~0.7s sync = half speed vs match timer, so no A2/A3 progress by 8 minutes); long-gap catch-up still sliced so rejoin never freezes.

## 2026-12-28-beta2-fix173

- Sun explosion guard tightened to actual touch (surface distance < Earth radius + 40); near-miss/death elsewhere never draws sun explosion. Refresh old tabs: pre-fix172 clients explode every snapshot.

## 2026-12-28-beta2-fix172

- Sun explosion false trigger fixed: snapshot bot/remote callers fired sunCrashFx unconditionally every snapshot (3s throttle each) with no crash; now only actual star-surface death, plus guard inside sunCrashFx. Team rim wider zoomed in: clamp(.16 Earth screen radius, 1.4, 3px) was 2px cap.

## 2026-12-28-beta2-fix171

- Earth stroke/team rim guaranteed parity bot/remote/local: drawn right after disc and again final pass, so a building-overlay draw exception on trimmed bot snapshot objects can never skip stroke/rim (teammate bot Kepler missing both). Team field audited: publicBot/publicPlayer carry team, grey fallback otherwise.

## 2026-12-28-beta2-fix170

- Ending totals consistent exact 1-decimal: components weight x percent = points, total = sum of components, leaderboard/banner same 1-decimal total (was independent rounding: 0+0+6 total 5). Anchor icons stroke shade(fill) x0.81. Ending click anywhere skips overlay (pointer-events:auto, was inherited none from HUD).

## 2026-12-28-beta2-fix169

- Leaderboard correction: shaded wedge inside anchor icon = phase charge progress (partial alpha, icon slightly smaller so shade shows around it); capture ring unchanged (own ring + opponent arc); outer ring grey visual only, no function; phase pips kept.

## 2026-12-28-beta2-fix168

- Leaderboard anchor icons simplified: outermost ring grey visual only, no phase/charge colour; capture progress is a partial-alpha shaded wedge inside the capture ring under the icon (like planet dot), phase pips kept. Worker build id parity fix168.

## 2026-12-28-beta2-fix167

- Sirius closing tail is one continuous tipped curved triangle along the star's past path with gradient fade, replacing overlapping circles.
- Closing less far: separation 36000→20500 (was 18414); A3/B3 band 4858-9207 each, outer edges now leave a 2086 gap instead of tangent/overlapping read. Legacy rings keep only original A3 orbit; exploded A1/A2 rings removed so one remaining band reads as one band.
- Earth stroke segments rotate with body rotation same frame (boundaries were fixed in world space, colour stepping lagged core spin); remotes get render rotation same frame as bots/local.
- Anchor capture feedback: exact progress % + own capture rate %/s shown in ring (Crown base 600s, spawn mass 1x = +0.17%/s, max mass 3x; defender in ring = STALLED). Snapshot progress precision 1%→0.01% so early progress is visible. Mass was not too small: minimum factor is 1x, never below.

## 2026-12-28-beta2-fix158

- Earth stroke/rim unified single drawPlanet path: body radius R, original stroke centred at R width 2.6px screen colour shade(body core) f=0.81 (land rgb(48,146,60), ocean rgb(89,157,187)); team rim centre R + w/2 + rimW/2, rimW capped min(2px, max(1px, 12% Earth screen radius)), full team colour not darkened, zero overlap/gap, parity local/bot/remote zoom in/out. Arena killed/fresh instance on deploy, Sirius kept.

## 2026-12-28-beta2-fix156

- Charging only when planet fully owned and no enemy capture progress/contest: enemy capture progress >0 stalls charging even if ring momentarily empty, until owner rewinds it to zero. Neutral/partial-capture planets never charge. (Live audit: B Lance charge came from fully B-owned A2, B2 neutral charged nothing.)

## 2026-12-28-beta2-fix155

- Team rim directly adjacent outside original darkened stroke outer edge, no gap/offset double ring, full original stroke visible; rim thinner capped width min(2px screen, max(1px, 12% Earth screen radius)), full team colour not darkened.

## 2026-12-28-beta2-fix154

- Team rim ring capped scale: width min(2.6px screen, max(1.2px, 15% of Earth screen radius)), offset capped similarly; tiny Earth at zoom-out keeps thin rim, original darkened stroke retained inside.

## 2026-12-28-beta2-fix153

- Original Earth stroke darkened shade rule (~0.65 of body: land #276f30, ocean #487a96) redrawn over buildings inside the full team-colour rim ring outside it, parity local/bot/remote all modes.

## 2026-12-28-beta2-fix152

- Bot planet objective: planet bots split own planet 2 (roles 0-1) and planet 3 (roles 2-3) actively travel/capture A2/A3 and B2/B3; Sirius objective steering overrides battle farming (flee/hp still escape); objective display own-system planet first.
- Lobby timer box unified Arena design both modes: Timer inside 300x40 box, player count below outside box; Sirius A/B labels fixed quarters, no overlap.

## 2026-12-28-beta2-fix151

- Earth stroke final: original segmented Earth stroke kept, team-colour rim ring added outside it (radius +2.4px screen, width 2.6px screen), uniform local/bot/remote, Arena/Solar and Sirius parity.

## 2026-12-28-beta2-fix150

- Uniform thin team-colour Earth rim stroke all Earths local/bot/remote: segmented rim recoloured team colour (no dark-green over land / blue over ocean split), screen-capped 2.2px at every zoom/size, final outline same width.

## 2026-12-28-beta2-fix149

- Crown locked: capture ring grey/dim only on map and leaderboard inner ring, no opponent capture arc while locked; coloured phase charge arc and 3 phase dots still display banked phase.

## 2026-12-28-beta2-fix148

- Earth rim stroke team colour (blue/gold) parity local/bot/remote, redrawn over building bases and ocean patches, width max(1.8px screen, min(4.5% radius, 3.2px screen)); dark-green body-shade outline removed.
- Other Earths' flame: align gate .5->.35, spool gate .02->.01, bot thrust direction persists while spooling down instead of zeroing between steering ticks.
- Announcement replay fixed: seen ids persisted per session/instance, announcements before join time not reshown on rejoin/terminate-rejoin (ending replay/settlement unchanged). Arena already fresh FIX147, Sirius kept.

## 2026-12-28-beta2-fix147

- Leaderboard anchor columns: phase pips moved clear below the rings (SVG viewBox 40x48, pips cy44.5); inner capture ring starts full own team colour with opponent arc growing over it from top by capture progress; outer charge arc unchanged; destroyed red/X and locked grey preserved.
- Phase-up sharp burst on map (flash + expanding ring + 12 spikes, team colour, grey if Crown locked) unclipped whole-map both teams, component grow + sound; phase message mission tier 8s both teams. Notifications stack up to 3 visible, each own duration, expiring pill collapses upward and rest slide up, new append below.
- Bot allocation by phase: initial (all anchors phase 1, <2 own planets held) 4 planet/0 anchor/1 defence; own anchor phase 2 or >=2 own planets held -> 3/1/1; own anchor phase 3 or 45:00 closing -> 0/4/1. Sandbox 10v10 doubled 8/0/2 -> 6/2/2 -> 0/8/2. Defence guards charging planet/anchor, planet bots capture/defend/stall enemy charging, anchor bots grouped.
- Dynamic defence override: defence 1->2 when own planet/anchor capture threatened, ->3 when anchor progress >=50% or Crown threatened, taken from planet bots first then anchor bots, reverts when clear; sandbox proportional (2->4->6). Triggers FOV-legal only (anchor shadow progress, own-band planet capture, own phase/planets/timer), never enemy positions/counts outside FOV.
- Charging stalls while any enemy Earth is inside the charging planet ring (capturing or contested), client+Worker parity via presence counts in snapshot; banked charge kept, resumes when enemy leaves/dies. Planet dot charging pulse off while stalled, tooltip/help/docs updated. Arena instance fresh FIX147/timer reset on deploy per user; Sirius instance kept FIX145, match not reset.

## 2026-12-28-beta2-fix146

- Arena lobby player counts, same format as Sirius: total players · humans + bots (active humans, idle <=20m), from /arena/state counts. Instances kept at FIX145 so the fresh fix145 Arena/Sirius matches are not reset again.

## 2026-12-28-beta2-fix145

- Sirius pace rework: 3 planets per star (A1-A3/B1-B3, A4/B4 removed), separation/boundary 36000, bands 4950-9115/9115-13651/13651-18000 (widths 4165/4536/4349 ∝ radius+1000), orbits 7033/11383/15825, capture 75/90/120s. Anchors/spawn unchanged.
- Planet charging: holding A1/A2/A3 charges your own Aegis/Lance/Crown; phase 2 at 180s cumulative held, phase 3 at 480s; NO phase down (user-confirmed deviation from preview spec: losing the planet pauses charging, banked charge kept 100%, enemy holder charges their own matching anchor). Destruction time ×1/1.25/1.5 by phase. Phase-up grows new components out of the anchor body over ~1.5s with glow.
- Mechanisms: Aegis P2 thruster-spool suppression (cap 40%, 3s), P3 double-wave shockwall (second wave +1.2s, radius 3072, enemy projectiles crossing lose 50% speed). Lance P2 twin piercing (65 + 33 beyond), P3 split volley 3 shards ×45. Crown energy: P1 aura 1600 own battery +40/s, P2 2600 +80/s + repair 5 HP/s + enemy drain 60/s, P3 nova every 45s (6s anchor-capture shield halving progress + outward push). Crown lock overrides phase: locked/invulnerable/dormant regardless of banked charge until Aegis+Lance destroyed or 45:00 forced unlock.
- Closing: 44:00 warning, 45:00 A1/A2/B1/B2 explode (occupants ejected, 150 damage), Crown forced unlock, Aegis/Lance phases freeze, A3 keeps charging; 45:00-48:00 smoothstep separation 36000→18414, A3 orbit 15825→7033, band 4858-9207, shared client/Worker ephemeris (angle integral), comet tails, contracting rings with ghost trails, legacy dashed original rings remain.
- Leaderboard columns: each anchor above its charging planet; inner ring enemy capture, outer arc charge to next phase, 3 phase pips, planet dot below with charging pulse; no numbers/words, tooltip explains.
- Sandbox/local Assault 10v10 bots (20, human extra, 2 per role per team); public Assault unchanged fixed 5v5 bots + humans extra. Bots defend charging planets, evacuate A1/A2 before 45:00, fight A3/Crown after closing.
- Help Sirius tab, README, DOCUMENTATION §2.1, BETA1_DESIGN aligned. Fresh ARENA/SIRIUS instances, both timers reset.

## 2026-12-28-beta2-fix144

- Other Earths' thruster flame: bots and remote humans now sync thrust direction + spool, flame drawn on any Earth with a Thruster, gas and spool, only on thruster slots facing opposite thrust, same sprite/size as your own.
- New Sirius match resets scores and mass: every human and bot starts as a full fresh planet (spawn mass, 5 empty slots, cleared tech/research/satellites/scores), client adopts it wholesale and old-match syncs cannot overwrite it. Arena and Sirius instances reset on this deploy.
- Settlement phase broadcast: server phase playing/settlement with countdown in snapshot and lobby, leaderboard freezes final standings with team totals, winner highlighted and player counts per team; lobby card shows player counts and settlement countdown.
- Ending delivery: server keeps lastEnding into the fresh match; a client that was in the old match but missed the ending window (lag/reconnect) replays the calculation overlay once on transition, late joiners never see a stale ending. Ending is a grand 60-second sequence: title reveal, anchors outer-to-inner with count-ups, bars/totals, planet summary, countdown; click to skip.
- Rejoin freeze: adaptive physics substeps when a step is expensive, catch-up backlog dropped on join/wake, first trajectory recompute deferred 1.5s after join, server bot backlog dropped on join.
- Assault lag: bot snapshot trimmed to fields the client reads with rounded floats (bots were ~85% of snapshot bytes), shots/chats/announcements caps trimmed, join/hello defers bot catch-up simulation to the next sync instead of freezing rejoin, presence broadcasts stringify the shared snapshot once, socket-id list cached 100ms, trajectory ephemeris buffers reused.

## 2026-12-28-beta2-fix143

- Idle players are kept for 20 minutes of continuous idle, then properly kicked: server tracks idle-since, hidden-tab syncs no longer reset the idle clock forever, kicked planet/session/socket are closed and the name freed. Client stops hidden syncs after 20m and joins fresh after an overnight tab instead of restoring a zombie session.
- Reconnection lag: smaller bot catch-up slice per message, Sirius capture advance capped at 1s, and snapshot extrapolation step cap lowered so wake/rejoin snapshots do not freeze the room.

## 2026-12-28-beta2-fix142

- Fix stale Sirius result banner: previous match winner/banner no longer carries into the fresh match state, saved stale banners clear on ensure, and the client only shows the banner during the ending window. Late joiners no longer see "Sirius A wins" with minutes still on the timer.

## 2026-12-28-beta2-fix141

- Fix infinite auto-reload loop during deploy: lobby build-mismatch polls now auto-reload at most once per server build (same guard as snapshot path); if Pages/cache still serves the old build, show the update banner instead of looping.

## 2026-12-28-beta2-fix140

- Docs/achievements review: in-game Help gains a Sirius Assault tab
  (twin-star war and win conditions, planet capture/vision bands and
  STALLED/rewind rules, Aegis/Lance/Crown permanent siege, fog,
  home-belt respawn), Basics now names both modes, and the in-game
  changelog spawn-belt wording no longer contradicts itself.
- Achievements 21 -> 26: First Blood, Planet Breaker (10 kills,
  new kills stat in Records), Band of Light (in ring at Sirius
  planet capture), Anchorfall (in ring at anchor destruction),
  Twin-Star Victor (win a Sirius match). Sandbox still excluded.
- README mode table corrected (Solar 6h refresh, Sirius row,
  Singleplayer/Room hidden, Sandbox user-only); DOCUMENTATION and
  BETA1_DESIGN status reconciled to fix140.

## 2026-12-28-beta2-fix139

- Sirius Assault leaderboard now shows top 5 per team only, same
  rule as the Arena leaderboard (top 10) except the cap is 5; your
  own row is still guaranteed (it replaces the 5th row if you are
  outside the top 5). Team header anchor icons / planet dots and
  fixed 5v5 bots with humans extra are unchanged. Sandbox Assault
  uses the same cap.
- Earth body stroke cleaned up: the thick dark full-circle redraw
  (6% of radius) over the segmented coloured rim looked uneven at
  close zoom. Rim is back to flat ~4.5 width with only a thin
  screen-sane outline separating the Earth from a landed-on planet.
- Major lag on rejoin: bot catch-up after a gap ran up to 90
  sub-steps synchronously inside the first join message. Catch-up
  is now capped at 0.5s/15 steps per call and spreads over later
  syncs instead of one freeze.
- Bot build order fixed: Thruster in the first 5 slots deadlocked
  Mass Converter growth. Bots now build Turbine, Extractor, Lab,
  Turbine, Mass Converter (5th), Gas Condenser (6th), Thruster
  (7th), client and Worker.

- Satellites (and drones, rockets, bullets, shards, moons) could
  pass through Sirius A/B: their sun-collision checks only tested
  distance to the map origin. They now die on entering either
  Sirius star disc, same as the Solar sun.
- Planet landings no longer trigger the EMERGENCY sun-fall warning
  (which also unlocked 150% overdrive): the periapsis simulation
  ignored planet gravity, so a velocity-matched landing approach
  read as falling into the star. It now includes planet gravity
  and planet-surface intercept, and landed / velocity-matched
  approach inside a planet's influence is never sun fall. Only a
  true Sirius A/B (or Solar sun) periapsis warns and unlocks 150%.

## 2026-12-28-beta2-fix138

- Freeze lag / ghost trails / flicker in Assault: a mid-draw throw
  left canvas clip/save state alive, so the background fill stayed
  clipped and old frames accumulated (three Aegis ghosts, black disc
  trails) while clip intersections made each frame slower. Frame now
  hard-resets canvas state (ctx.reset) before clearing. Hidden
  laggers cut: clipVision (7x/frame) and star-occlusion clips now
  build one cached Path2D per frame instead of rebuilding huge
  annulus paths per call; band tint is one combined even-odd fill
  per owner colour per pass (was per-band save/clip/fill x2); fog
  sheet renders at half resolution with one combined band punch.

- Sirius Assault bot roster is now fixed 5v5 bots (10 bots, 5 per
  team) always; humans join as extra players on top and never
  replace a bot. Removed fill logic (Worker target was 10 minus
  humans at match start; sandbox was 10v10 including the player,
  local fill 9). Join/leave/rejoin/terminate never adds, pops,
  teleports, team-flips or resets bots; only a genuine bot deficit
  (legacy fill roster/reload) tops up to 5 per team, and match
  reset rebalances a legacy uneven roster to exactly 5/5.
  Leaderboard shows all 5 bots + extra humans per team (top-5 cap
  removed). Human team assignment unchanged (balance humans first),
  so team sizes may read 6v5 etc. with humans.

## 2026-12-28-beta2-fix137

- Sirius bands re-proportioned (user approved): width proportional
  to (radius+1000), normalised 4950-25000. A1/B1 width 4257 band
  4950-9207 orbit 7078; A2/B2 4635 / 9207-13842 / 11524; A3/B3
  4445 / 13842-18287 / 16064; A4/B4 6713 / 18287-25000 / 21643.
  First three bands now read similar, fourth wider but no longer
  dominant. Disc + capture ring inside every band, orbit at band
  centre, outer edge tangent at barycentre/boundary, separation
  stays 50000.

- Yes, bug: Sirius objective steering gave bots free thrust with no
  Thruster building (Worker 45% thrust, sandbox client full thrust,
  no gas burn), so a turbine-only bot could land on a planet and
  take off. Removed both: no Thruster or no gas = no thrust, same
  rule as the player, with spool + gas burn parity. Bot build/tech
  order now earns flight early: Turbine, Extractor, Lab, Gas
  Condenser, Thruster fills the first 5 slots (Thruster slot
  reserved while tech-locked, Thrusters tech researched third).
- Landed bots/remotes now show the landing supports (base plate,
  struts, feet) like the player, easing in while settling and out
  while lifting off; previously me-only.
- Aegis pulse identical in/out of FOV: pulse ring and charge-up
  glow drawn once in a dedicated unclipped pass with the in-FOV
  animation (was FOV-clipped/culled ring + dim/bright double glow).
  Pulse phase deterministic from match time (3s, then every 6s)
  client + Worker, so join/rejoin never shifts it. Near-Aegis lag:
  star glow gradient drawn in dim pass only (bright pass redrew two
  huge gradient fills/frame), and trajectory velocity-triggered
  recompute gated by measured integration cost (pulse kick was
  forcing 50ms recomputes of the near-star 7000-step integration).
- Earth body stroke always redrawn on top of the disc: segmented
  rim colours blended into a landed planet disc and the fallback
  disc had no stroke, so a landed bot body looked strokeless.

## 2026-12-28-beta2-fix136

- Research panel: removed the bounded black box behind the tech tree
  (a Help-tree CSS class collision was painting it). Nodes and dashed
  prerequisite connectors now render directly on the blue panel,
  connectors dark navy for contrast, tree scaled/centred to fill the
  panel, long node labels shrunk so they no longer touch costs.
  Help Research tree black box removed too. Upgrades (yellow) and
  Engineering (dark panel, no bounded box) checked, unchanged.
  No gameplay/cost/prerequisite changes.
- Contested capture rings now say why progress froze: both teams in
  the ring (complete stall by design) shows a pulsing split blue/gold
  ring + STALLED label on planets and anchors; progress arc remains
  capturing-team colour.
- Bands rescaled to cover most of the map: star separation
  45161 -> 50000 (barycentre orbit radius 25000, boundary unchanged),
  band widths ~7.06x planet radius: A1/B1 4950-8142 orbit 6546,
  A2/B2 8142-12245 orbit 10194, A3/B3 12245-15889 orbit 14067,
  A4/B4 15889-25000 orbit 20445. A/B band outer edges tangent at the
  barycentre (no void between systems, no overlap), far edge reaches
  the 50000 boundary, disc + capture ring inside every band,
  A4/B4 centre gap 9110. Fresh Sirius instance
  SIRIUS-20261228-FIX136 (Sirius timer reset 60:00) and
  ARENA-20261228-FIX136 (Solar timer reset 6h): both reset.
- Sirius bot roster persists per match: a human leaving/rejoining no
  longer adds, deletes, teleports, team-flips or resets bots (old
  backfill did all of those silently, no death announcement), and
  saved bots restore across DO restart/build update at any roster
  length (old length-9/build check reset the whole roster).
- Bug fix: Sirius planet angle on the client used page-local simTime
  while the Worker used match elapsed, so rendered planets/rings sat
  thousands of units from their authoritative capture position (an
  apparently empty B1 ring grew orange progress from a bot capturing
  at the real position). Client bodyPos now uses match time, matching
  Worker sirBodyAt. Capture update itself verified headless:
  empty ring holds, owner-only rewinds, enemy-only grows, both stall.
- Instance/timer coherence: state endpoints are no-store and carry
  instance id + build; lobby polls cache-bust and reload on build
  change; join naming a killed instance gets an explicit
  instance-changed redirect and the client discards cached
  players/identity and joins the current instance fresh instead of
  half-migrating timer + cached players (the refresh freeze).
- Near-anchor motion: Aegis pulse now uses the smooth queued kick
  (tau .18s, same total dv) instead of an instant +65 velocity jump;
  Sirius star positions memoised per 1/60s to cut trajectory/physics
  trig cost near anchors/stars.
- Aegis pulse is now readable: charge-up glow in the last 0.5s of
  its 6s cycle, expanding ring to the 2194 pulse radius at firing,
  direction streaks on the pushed Earth, existing sound. Lance/Crown
  apply no push (Lance damage event dvx/dvy = 0).
- No natural decay anywhere (final rule): planet progress holds
  exactly while the ring is empty; defenders must enter the ring to
  rewind it. Anchors likewise permanent.

## 2026-12-28-beta2-fix135

- Sirius barycentre orbit is now subtle like a normal planet orbit:
  1.2px screen-constant, alpha ~.12 faint alternating blue/gold
  dashes (was 2.5px at alpha ~.67), still fog/shadow-consistent and
  occluded inside the star discs. Band boundary strokes remain the
  stronger lines.
- Band width is now proportional to planet size instead of equal:
  width = 4.5x planet radius, each orbit re-spaced to sit exactly
  at its band centre. A1/B1 radius 452, band 4950-6984, orbit 5967;
  A2/B2 radius 581, band 6984-9599, orbit 8291; A3/B3 radius 516,
  band 9599-11921, orbit 10760; A4/B4 radius 1290, band
  11921-17726, orbit 14823. Every planet disc and capture ring now
  fits entirely inside its own band (A4 disc radial 13533-16113,
  ring 13049-16597, inside 11921-17726). Spawn belt unchanged
  4200-4800 below band-1 inner 4950; A4/B4 nearest centre gap
  15515, band outer 17726 < half separation 22580.
- Both mode timers reset again: fresh instances
  ARENA-20261228-FIX135 / SIRIUS-20261228-FIX135, Solar back to
  6:00:00 and Sirius to a fresh 60:00 match. Old tabs need refresh.
- Leaderboard team row: board widened in Sirius (300px desktop)
  with slightly smaller anchor icons/planet dots, so the full team
  name ("SIRIUS A (YOU)") is visible on one line, never truncated.

## 2026-12-28-beta2-fix134

- Sirius planets re-distanced so every orbit sits exactly at its
  band centre, equal 3000 spacing: A1/B1 orbit 6450 band
  4950-7950, A2/B2 9450 / 7950-10950, A3/B3 12450 / 10950-13950,
  A4/B4 15450 / 13950-16950. Every planet disc is fully inside its
  band (A4 disc radial 14160-16740 inside 13950-16950). Spawn belt
  unchanged 4200-4800, inside band-1 inner edge 4950. A4/B4 nearest
  centre gap 14261, bands never overlap at the midpoint
  (16950 < 22580).
- Band boundary strokes: owned bands stroke both inner and outer
  boundary circles in owner colour (~1.8px screen-constant, alpha
  ~.58); a boundary shared by two same-owner bands is a fainter
  separator so bands stay countable; a boundary between different
  owners is a territory front (white core with both owner colours
  dashed over it); neutral bands have no tint or stroke. Planet
  orbit line is thinner/fainter than the boundaries. Contested
  boundaries pulse.
- Leaderboard team row compact horizontal: team name on one line
  (no vertical letter wrap), anchor icons/rings and planet dots
  inline, board widened in Sirius so the row fits.
- fix133 reached Pages before this correction; fix134 is the first
  build with client and Worker together on the rework.

## 2026-12-28-beta2-fix133

- Sirius Assault planet/anchor rework. Planets are vision territory:
  only A1/B1 start owned, all 8 planets capturable (no permanent
  lock). A captured planet reveals its whole orbit band to the
  owning team (bands 4950-7950 / 7950-10950 / 10950-13950 /
  13950-16950 from that star) and enemies inside the band lose 30%
  energy production (own band cancels, never stacks). Band 1 starts
  outside the spawn belt (4200-4800), so
  losing A1/B1 never reveals or debuffs spawning players. No
  forward respawn, planet score or refuel: join/respawn is always
  the home belt, at the position furthest from existing Earths.
- Capture: Earths only in the ring; contribution 1x at spawn mass
  rising to 3x at max mass, landed x1.5, teammates diminishing
  (full/half/quarter...), total cap 4x. Both teams in the ring =
  complete stall. Planet base times 75/90/120/180s at 1x; progress
  reversible (owner rewinds, empty ring decays, neutral progress
  is signed).
- Anchors are permanent siege, progression inward: Aegis outer
  3871 (300s), Lance 3226 (420s), Crown inner 2581 (600s). Only
  enemies progress them, progress never rewinds or decays, Crown
  is grey/invulnerable until Aegis and Lance are destroyed. At
  100% an anchor is destroyed for the match (Aegis pulse and Lance
  fire stop); destroying Crown wins immediately.
- Team score removed completely (header, team row, team-kill +25).
  Leaderboard team row shows anchor icons with progress rings
  (destroyed = dark + X, Crown locked = grey, contested = pulsing)
  plus planet dots. Timer header is Timer MM:SS only.
- Timeout at 60 minutes: weighted anchor progress decides
  (Aegis 100, Lance 200, Crown 300, max 600; destroyed = full
  weight; exact tie = draw; planets/kills do not count), with an
  animated ending calculation (rings, per-anchor points counting
  up, total bars, winner flare; click to skip), then a new match
  with players staying in the room. Worker computes the ending
  authoritatively; sandbox computes it locally.
- Both mode timers reset on deploy via fresh room instances
  (ARENA-20261228-FIX133, SIRIUS-20261228-FIX133): fresh Solar
  Arena 6h cycle and fresh Sirius 60-minute match. Old tabs stay
  on the old instance until refresh.
- Terminate/respawn freeze fix: Worker bot catch-up bounded to
  3s/90 sub-steps per request (was up to 30s/900 steps inside the
  first snapshot after an idle gap, blocking the room queue);
  lobby /arena/state and /sirius/state polls are read-only and the
  client only polls them while the menu is visible; presence
  broadcasts build the shared snapshot once instead of per socket;
  join/respawn/terminate flush skips the large bots blob (5s
  checkpoint still writes it); snapshots are mode-isolated
  client-side.

## 2026-12-28-beta2-fix132

- Sirius orbit lines no longer render inside either star disc:
  barycentre orbit dashes, anchor orbit rings, anchor/planet
  capture rings and progress arcs, planet orbit rings, the vision
  ring and the dashed trajectory are clipped out of both current
  star discs (even-odd clip), in both the dim shadow pass and the
  bright FOV pass. Trajectory segments outside the discs still
  show and resume after exit; the impact cross, ghost disc and
  label, star stroke, anchor art/labels and Solar mode are
  unchanged. Rendering only, no physics or capture change.

## 2026-12-28-beta2-fix131

- Sirius emergency sun-fall false alarm fixed: periapsis now
  integrates the true future path in the inertial frame with both
  Sirius stars at their future positions (90s horizon, segment
  closest approach), instead of a fixed nearest-star frame that
  ignored the other star and star motion. The close-range trigger
  is now star surface + margin instead of 4032 (the whole anchor
  zone), and the alarm clears once the future path is safe again.
  Emergency still unlocks 150% overdrive on a true collision risk.

## 2026-12-28-beta2-fix130

- Sirius star outlines now use the consistent flat stroke: line
  width 4, shade 0.81.
- Sirius A and Sirius B orbit paths are now drawn: both stars circle
  the barycentre on one shared circle (equal separation, opposite
  phase), shown as alternating blue/gold dashes. Shadowed outside
  FOV and bright inside, consistent with the stars and anchors.

## 2026-12-28-beta2-fix129

- Sirius Assault zoom-out now fits the whole map: minimum zoom is
  viewport-dependent, min(0.018, min(viewport W,H) x 0.92 / 100000),
  so the full 50000 boundary diameter fits the smaller screen
  dimension with margin, like seeing the whole Arena. Arena zoom
  unchanged.

## 2026-12-28-beta2-fix128

- Sirius Assault matches now last 60 minutes instead of 30, in the
  online Worker match, local/sandbox play, lobby preview timer, and
  in-game timer. The existing win rules are unchanged: capturing all
  3 enemy anchors ends the match early; otherwise the higher score
  (anchors x400 + kills x25) wins at 60 minutes, draw if tied.

## 2026-12-28-beta2-fix127

- Sirius Assault scaled proportionally x50000/15500 (3.226x): boundary
  15500 -> 50000, same as Solar Arena. Star separation, star radius,
  A1-A4/B1-B4 orbits and radii, anchor orbits/rings/art, spawn, capture
  rings, Aegis/Lance ranges, belt and collector distances all scale
  together, so the A4/B4 nearest-gap ratio is preserved. Gravity,
  thrust and orbital velocities scale with the map, keeping orbital
  periods and travel times unchanged.
- The two stars no longer draw closer: separation is fixed, rotation
  kept. At 30 minutes the higher score (anchors x400 + kills x25)
  wins, draw if tied.
- Emergency 150% thruster overdrive now works falling into Sirius A
  or Sirius B (it was Solar-only): emergency detection is relative
  to the nearest star.

## 2026-12-28-beta2-fix126

- Satellite vision raised: navigating 1100 -> 1200, stable captured
  orbit 1700 -> 1800. Moon Observatory vision is unchanged (total
  2200: 1000 base + 1200 moon Observatory contribution).

## 2026-12-28-beta2-fix125

- Satellite stable orbit raised from planet radius+260 to radius+500,
  so the orbit clears a landed max-size Earth (its top reaches
  radius+400) instead of cutting through it and crashing satellites.
  Stable acquire/retain inner edges (radius+430/+420) also stay above
  that top plus the satellite hitbox. Existing stable satellites
  migrate outward to the new ring.

## 2026-12-28-beta2-fix124

- Sirius leaderboard capped at top 5 per team, with your own row
  always shown inside that cap.

## 2026-12-28-beta2-fix123

- Sirius sandbox corrected to 10v10 total including the player
  (you + 9 bots vs 10 bots), not 9v9.

## 2026-12-28-beta2-fix122

- Rocket crashes into non-Earth targets are smooth: the proximity
  fuse no longer teleports the rocket to the target centre (up to
  160 units on an overshoot fuse); it keeps flying that step and
  detonates on its actual flown path. Rockets are now also solid
  against asteroids and moons, not only planets, drones, satellites
  and solar bodies, so they no longer pass through a rock and then
  suddenly detonate behind or inside it.
- Sirius sandbox is now 9v9 (you + 8 bots vs 9 bots). Online Sirius
  stays 5v5.

## 2026-12-28-beta2-fix121

- Laser beam origin exact on the blue orb: beam now starts at the orb
  centre (was its front edge) and the origin is recomputed from render
  geometry every frame for player, bot, remote, and Lance beams, so it
  no longer drifts off the orb as the planet moves or rotates.
- Laser sound remade softer: sustained sine 440 Hz + fifth 660 Hz +
  soft triangle octave through a 950 Hz lowpass, gentler attack/release
  and less reverb. No more 1200 Hz sawtooth (too sharp).

## 2026-12-28-beta2-fix120

- Trajectory impact ghost disc for planets and moons, like the Sirius
  star ghost: a dashed disc (green soft landing / red hard crash)
  shows where the body will be at impact, with the cross on its
  surface and the body name labelled on the cross. Solar sun is
  static, so no ghost there.

## 2026-12-28-beta2-fix119

- Gemini notification/Sirius audio audit implemented in full. Toasts use
  5 importance tiers (T0 mission brief 6.5s once per match, T1 urgent
  4.5s, T2 tactical 3.0s, T3 progression 2.2s, T4 trivial 1.5s) with
  tier queue/preemption and dedupe (T1 4s, T2 danger 6s / objective
  events 0s, T3 10s, T4 15s). Disposition applied across the audit:
  31 kept/rewritten/merged, 24 removed, 12 moved surface. Single
  surface: Sirius win/draw/reset is the 8s centre banner only, death
  cause is on the death sheet only, raw JS errors are console-only,
  capture checkpoints are HUD ring + anchor chime only, emergency
  sun-fall is the persistent banner only.
- Team-kill wording: contributors see "Team kill: {victim} — +25
  team, +{yourShare} you"; bystanders see "{Sirius A/B} +25 —
  {victim} down". Split math unchanged.
- Sirius unique audio: 124 BPM F# Phrygian-dominant music (approach
  F#m-E-D-C#, war F#-G-F#-E with 16th bass ostinato), war on crossing
  the mid-void (enemy star <5500) or intensity >=0.55 for 3 bars,
  victory/defeat/draw stinger (0.4s fade, 1-bar chord, 2.0s wait,
  exploration resumes at bar 0). Objective SFX recipes: Lance
  telegraph/fire, Aegis pulse, capture checkpoint ticks
  (440/554/659/880Hz, anchors only), anchor captured, Crown
  unlocked, forward respawn.

## 2026-12-28-beta2-fix118

- Sirius team kill shared reward: a credited kill's battle-score pool
  (300 + 8% of victim score) is split between the killer and every
  assistant on the killer's team with at least 25 contribution in the
  last 15s, proportional to contribution (rounding remainder to the
  killer, shares sum exactly to the pool). The team scores +25 once
  per credited kill. Online the Worker keeps the contribution ledger
  (human/bot damage events, bot projectiles/laser, collisions,
  environmental deaths) and announces the exact split, e.g.
  "Team kill: Victim down — Sirius A +25 team score; battle score
  split Leaf +280, BotA +140"; local Sirius sandbox applies the same
  split. Solar Arena kill/assist rewards unchanged.

## 2026-12-28-beta2-fix117

- Explosion fog clip: all effect particles, boom glow, shockwave rings
  and flashes are now rendered inside the owner+satellite FOV union
  clip. Centre culling alone let a big sun-crash glow centred just
  outside vision spill across the fog; now nothing shows outside FOV.

## 2026-12-28-beta2-fix116

- Trajectory first-impact cross now labels the body it will crash into
  in small text (Sirius A/B, Solar, Jupiter, A1, Moon), so a ghost-star
  cross in empty space reads as the moving star's future position.
- Locked Crown is just grey/desaturated with label "Crown" only;
  no "(locked)" text and no chain/shield icon.

## 2026-12-28-beta2-fix115

- In-game Changelog now has subheader navigation buttons Proto 9 /
  Beta 1 / Beta 2 (sticky tab row, selected highlighted), each era a
  condensed big-additions history (4/5/4 entries), default Beta 2.
  No rename entry.

## 2026-12-27-beta2-fix98

- **Beta 2 — Sirius Assault.** Sirius is a shared online match: humans join
  the same 30-minute twin-star war (Sirius A bright blue vs Sirius B gold),
  bots backfill both teams to 5v5, capture progress/score/announcements
  (25/50/75/90%) are Worker-authoritative, forward respawn at owned outer
  planets, leaderboard grouped by team, bot group-attack coordination.
  Anchors spaced exactly 0/120/240 degrees with outward labels; no giant
  gas-belt ring in Sirius; gamemode preview anchors use real art pointing
  up. Header reads Solar in Solar Arena, Sirius A/B by team in Sirius.
- Solar Arena refreshes every 6 hours; countdown shown in Solar preview.
- Chat bubble sits above Engineering planet icons above name/HP, never
  covering the nameplate; chat log/input fixed right-bottom. Own planet
  always renders in Sirius. Landing thrust arrowhead rebuilt as a filled
  triangle joined to the shaft.
- Version branding beta1 -> beta2 (build slug, README, docs, in-game
  changelog). Historical beta1 entries unchanged. Protocol stays 9;
  storage keys and Worker name unchanged, records survive.

## 2026-12-27-beta1-fix89

- Help redesign live (approved preview): Basics in 4 phases (12 icon
  buttons), Buildings category -> building options (29 buildings,
  Economy/Energy/Combat/Utility/Moon slots) with Back to categories
  button, Research interactable tree (19 techs, real costs/prereq
  lines), Combat 7, Exploration 7, Records stats + 21 achievements.
  Click icon/node opens pop-up description screen, selected
  highlighted, Close/Esc/outside click returns to list. Player-facing
  text, no arrows, priority as numbered lists, actual sprites.
  Portrait: grid wraps, tree scrolls sideways.
- Changelog button next to Settings (lobby + in-game, text only,
  hidden while panel open like Settings): pop-up panel listing ONLY
  big additions grouped by date, seeded with major history.
- Headless DOM test: counts, category/back navigation, pop-up
  open/Esc close, changelog toggle all pass. Syntax gate passed.

## 2026-12-27-beta1-fix88

- Lobby fighting-sound leak fixed. Root causes: openMenu only set
  mode='menu'/reset world for room games, so solo/sandbox kept
  simulating (bots fighting, loops running) behind the lobby; the
  initial menu world also has live bots and sfxInner had no menu
  gate; war music phase/intensity persisted and enemy proximity
  kept feeding it in the lobby.
- Now: openMenu always terminates room, sets mode='menu', resets
  world; sfxInner allows only UI click in menu; loops frame stops
  thruster/laser/refuel/capture loops in menu; in-flight voices
  killed on menu return; music reset to exploration phase
  (intensity/phase/mix cleared, no proximity feed in lobby) and
  reset again on game start.

## 2026-12-27-beta1-fix87

- Settings no longer overlaps Research panel: Settings button/panel
  hidden while build/research panel open (body.panelOpen, toggled in
  renderPanel/clearSelectionState, settings auto-closed on panel
  open); back in lobby/in-game when panel closed. Desktop+portrait.
- Removed "Asteroid shattered on impact!" toast (SFX/FX/shards kept;
  massive/collision damage messages kept).

## 2026-12-27-beta1-fix86

- Satellite launch SFX: removed low noise "foommph" (noise lowpass
  400->1100 g.14 + sine 330->660 g.06); clean rising triangle chirp
  520->1040 g.055 + sine harmonic 780->1560 g.022 + metallic tick
  bandpass 2400->3400 g.018 + gentle highpass air 3200->4200 g.012,
  wet .30 -> .22. Distinct from rocket whoosh and satStable chime.

## 2026-12-27-beta1-fix85

- Landing/takeoff PROCESS feel: settle compression into surface first
  then rebound (was lift-away clamped -3, invisible), anchor ease tied
  to settleProg 1.3-2.25s (was .625s), settle dust periodic, landed
  message only at attach complete, cyan settling arc + label;
  takeoff strain lift 14->22u, charge dust from prog .05 every .12s,
  spoolStrain pitch/vol rise with charge thr 450ms, orange liftoff
  charging arc + label, detach dust burst, stronger settle/charge shake.

## 2026-12-27-beta1-fix84

- Gemini SFX audit implemented: SFX_DEF/SFX_WET replaced with Gemini
  tables (52 kinds incl. new spoolStrain pre-liftoff strain, triggered
  thrusting while landed, thr 900ms); stereo panning for non-own
  positional sounds clamp((x-me.x)/900,-.75,.75) with dry fallback +
  cleanup disconnect; loop-stop setValueAtTime anchor (Safari pop);
  landing/liftoff low-mid harmonics for small speakers; war-phase
  stinger (timpani + dissonant low brass 38/45) + detuned unison
  exploration theme; laser loop .026/1450Hz, thruster .095 @100%.
  Preserved turret/rocket/explosion, drone piu, crash tiers, phases.
  Headless fake AudioContext: 52/52 kinds schedule, pan created,
  dry fallback true, loops start/stop balanced, war phase enters.

## 2026-12-27-beta1-fix83

- Landing/takeoff feel (triggers audited: touchdown wasLanded!==bd,
  liftoff charge-complete flag; both fired but quiet/masked):
  landSoft gains .30/.28/.10 -> .42/.40/.18 + low settle sine .16,
  vol floor .55 -> .85; landHard .45/.42 -> .58/.55, vol .8 -> .95;
  liftoff .32/.28 -> .45/.40 + body layer .16, vol .9 -> 1.1;
  landShake amp base 1.6 cap 7.5 -> 2.2 cap 8.5, takeoffShake
  1.3 cap 7 -> 1.8 cap 8; touchdown dust burst added. Soft vs hard
  distinct kept.

## 2026-12-27-beta1-fix82

- Music 2 phases: Phase 1 exploration (joyful epic) (108 BPM Dm Gm Bb A brass
  theme) crossfades to Phase 2 war (dark/heavy) (Dm Eb Gm A low
  register, low brass/choir, heavy timpani, denser percussion) on
  combat intensity >=.60 / enemy <900 (floor .65) / <1400 (.45);
  back at <=.25, hysteresis + min hold 4/8 bars, crossfade .25/bar
  (~8.9s) at bar boundary. Below effects, ducking kept.
- SFX polish (preserved turret/rocket/explosion untouched): UI click
  softer, drone piu metallic partials down/body up, hit Q10->6 softer,
  shield shimmer layer, deathSmall softer, collect ladder clearer,
  build metallic tick, satStable/reloadReady/chat less sharp,
  shieldBreak crackle, astBreak/denied softer.
- Laser too sharp / hurt ears (stable no-fluctuation kept): gain
  .045 -> .028, pitch 1500 -> 1200Hz (sub 750 -> 600), 3000Hz harmonic
  removed, bandpass Q8 -> lowpass 1600Hz Q1.2 soften. One-shot laser
  definition matched. No other changes.

## 2026-12-27-beta1-fix81

- Settings button could not open: it sits inside #hud
  (pointer-events:none) without pointer-events:auto, so clicks fell
  through to canvas. Fixed on button + panel; gear icon removed,
  text "Settings" only.

## 2026-12-27-beta1-fix80

- BUG Earth disappears landing/takeoff: landing-light `let col` was
  comment-swallowed, ReferenceError aborted draw before drawPlanet(me)
  whenever near a planet and not landed (visible while landed because
  block skipped). Fixed; state-machine draw test approach/landed/
  takeoff/far all draw Earth.
- Thruster volume .16/.24 -> .11/.165 (100%/150%), attack/release
  ~0.4s smooth ramps. Laser stable steady 1500Hz + 750/3000 harmonics,
  gain .07 -> .045, no sweep fluctuation. Drone piu heavier metallic
  partials + body (fighter 4200/2900/520, mining 3100/2150/390).
- Crash two tiers: light bump = delicate metallic scrape (soft attack,
  gains .10/.025/.07, throttle 350ms, vol scaled by impact); heavy
  screen-shaking crash (dmg>=40 <=> impact>=18.2 <=> shake>=6.3px) =
  distinct deep sub boom 62->24Hz g.62 + crunch + debris. Root of drum
  bump: crashFx lethal:true routed every collision to deathBig.
- Music recomposed epic + moving: 108 BPM (bar 2.22s, was 60 BPM/4s),
  Dm Gm Bb A | Dm F Gm A, original brass theme question/answer
  (D5 F5 A5... rises E6, resolves D), pulsing bass + strings ostinato
  eighths, strings pad, choir, timpani from bar 1. Default music vol
  30% -> 45%; motif peak .030 -> .072 (audible level ~3.6x, still
  below effects, ducking kept). Audit: old music ran but was buried
  (peak .0045 at defaults) and slow.

## 2026-12-27-beta1-fix79

- Settings button (approved preview): ⚙ Settings top-left in lobby,
  opens panel with Sound/Music toggles + sliders; lobby bottom
  Sound/Music rows removed. Same button in-game (below resources/room
  bar, no HUD/leaderboard overlap, portrait checked), right-stack
  Sound button removed. Panel closes on outside click / Esc / toggle.
  Stored keys planetarSfx/planetarMusic, volume floors, gesture-born
  audio and proof click unchanged. No gameplay/balance change.
- Gate catch: collector outermost-radius loop body was still
  comment-swallowed in client+Worker (loop dead, fix78 fallback
  masked it); brace moved before comment.

## 2026-12-27-beta1-fix78

Known-defects pack (audit + fix, no new systems/balance/art):
- Collector: spawn gain 0 by design, no zero-fuel lock (not-a-bug);
  fixed Worker extrapolation omitting collector gain (idle sunward
  drained to death), comment-swallowed bot collect fallback in both
  files (eff collapse = no target), respawn fuel forced 1800.
- Name/identity: left tombstone no longer reserves name (nameActive),
  restore window measured from leave time (full 2m), idle 5m grace
  holds after socket close.
- Armed build card: right/middle click disarms (never places/fires),
  disarms when build panel closes/switches, occupied-slot click no
  longer redirects placement to nearest empty slot.
- Room bots: visible ghost drones/satellites (deterministic F-M ring,
  visual only — Worker counts have no positions, honest limit);
  remote human satellites drawn at synced positions, no signal dot.
- Worker parity: owned-moon gravity for bots/projectiles, remote
  rocket reload synced, labUp/moonHp survive restore (moonPhase
  preferred), moonAng null no longer becomes 0 (ghost moon on every
  remote), Worker hp clamp 1000 -> maxHp formula (1250), kill ledger
  survives snapshots/resets on respawn, credit any cause.
- Portrait: compact leaderboard top5+you (was hidden <=700px),
  button stack guard, bars/converter/msg/help stacking.
- Labels: Solar card/help +60..260 (was +20), Electrolyser -50
  everywhere (no -60 in code; help states same on moon), boundary
  help 100 HP/s by 51,500 + zoom range, stale farDps comments.
  discovery claims marked design-only (3-team Arena is live, FFA is
  room-code only, as designed).
- Headless: Worker unit checks (hp1250, moonAng null, collector
  extrapolation fuel 940 -> 1055.8 over 60s idle at r2400, owned-moon
  gravity pull), syntax gate client+Worker.

## 2026-12-27-beta1-fix77

- Milestone SFX pack: build placed, upgrade complete, demolish,
  research complete, slot unlocked, planet discovered (pitch rises
  Mercury->Neptune), Engineering unlocked, achievement, satellite
  launch + stable-orbit confirmation, shield up/break, kill/assist
  confirm, rocket reload-ready tick, asteroid break, shard collect
  pitch ladder (rapid collects rise, resets after 1.2s), Gravity
  Tractor tether engage, Collector refuelling soft loop, denied
  buzz (can't afford/locked), low fuel/HP + sun proximity + energy
  deficit/battery-empty warnings hard-throttled 9-10s, chat blip.
  Own milestones clear; others' fog+distance gated and quieter.
  Headless fake AudioContext: 50/50 kinds schedule, loops balanced.

- Thruster sound: continuous loop only while thrusting (own planet
  prominent, nearest local bots distance-attenuated + fog-gated,
  hard cap 5 loops). Low rumble + filtered noise, gain/pitch scale
  with spool x power (100% gain .16 filter 680Hz sub 70Hz; 150%
  overdrive gain .24 filter 890Hz sub 85Hz), smooth attack/release,
  stops cleanly on death/menu/mute. Room bots/remotes have no
  thrust state synced, so no loop for them.
- Landing sounds: soft touchdown thud + settle rumble vs hard
  touchdown crunch + deeper sub, volume/pitch scaled by impact
  speed; liftoff whoosh/rumble on detach. Own planet (other
  players do not land in local sim).
- Moon capture sounds: tether hum while capturing, pitch 98->196Hz
  and gain .045->.12 rising with progress (own only); capture
  complete swell + resolve chime; knockout/release falling tether
  snap (knockout lower/louder, release higher/softer); other
  players'/room bots' moon gain/loss heard fog+distance gated.
- Laser sound: sustained high JIUUUU loop while firing, smooth
  sweep 2400->1300Hz (~0.9s cycle, bandpass Q6 + octave-below
  sine), gain .07 own (below turret firing, well below
  explosions), max 2 laser loops (own + nearest other),
  fog/distance gated, smooth start/stop. Per-tick one-shot removed.
- Drone firing raised to bright piu piu piu: fighter saw
  2600->900Hz g.09, mining 1900->650Hz g.075 (was 1500->380 /
  950->270 pow), echo kept, fighter higher than mining.
- Turret bullet / rocket / explosion sound character preserved.
  No gameplay/physics/balance change. Headless fake AudioContext:
  29/29 kinds schedule, thruster loop start/update/stop, cap 5,
  fog gate, hum rise, muted stop, all pass with convolver and
  compressor forced to fail (dry fallback).

## 2026-12-27-beta1-fix76

- Mining drones no longer crash into the asteroid they are shooting:
  steering is now in the asteroid frame (asteroid velocity
  feedforward, closing speed brakes to ~0 at the same surface+90
  standoff ring, tangential strafe while shooting), shard chase
  routes around a blocking asteroid via a surface+80 waypoint
  (shard inside/behind the disc: hold at ring, magnet pulls it
  out), and a keep-out braking curve + push-out inside
  surface+42 applies to all mining drones. Mining bullet now
  lead-aims the moving asteroid. Same mining rate/DPS/range,
  same drone AI otherwise (Earth-FOV recognition, 0.25s retarget,
  enemy avoidance/flee, distance decay, F-M ring). Worker mining
  is abstract (no physical drones), slug only.
  Headless sim (28 cases: r14/30/60/110 x stationary/toward/away/
  crossing/fast-orbital + shard behind/inside, 20s each):
  contacts 173 -> 0, shots 708 -> 760, hits 599 -> 745,
  yield 386.76 -> 419.19 minerals, shards collected 8/8 both.
- Moon art = original planetar home-page moon, exact exe palette:
  flat #666666 disc, #555555 irregular blobby maria clipped to
  disc, rim by the general m28 stroke rule (shade(fill) =
  shade('#666666') ~#525252, lw4 sprite units scaled 4/57 of
  radius, min 3px screen, centred on the disc boundary), no
  gradient/terminator. Roaming + owned moons;
  HP bar/label/slots/buildings/capture/fog unchanged.
- Rocket mouse control: player rocket target was frozen at
  launch (locked object or static cursor point), so moving the
  mouse did nothing and control felt lost at 1-3s when the
  rocket reached/passed that point. Now the cursor re-aims the
  rocket every step: cursor on/near a lockable object locks it,
  otherwise the rocket steers to the current cursor point;
  point fuse only when cursor held/still so a moving cursor
  keeps steering past the point. Controller/life/HP/splash/
  spike unchanged. No rocket hit/intercepted/destroyed messages.
  Own/team drones+satellites verified exempt on every rocket
  path (lock, body collision, splash; headless crossing test:
  own/teammate no crash no damage, enemy crashes). Fog-hidden
  enemy drone crash: your rocket explosion is now always
  visible to you (FX spawn+draw were fog-culled = ghost hit).
- SFX polish (palette/echo/music kept, turret+rocket character
  preserved): turret firing volume -30% (kinetic .28/.30/.08
  -> .20/.21/.06, twin .20/.20 -> .14/.14, defense .14/.12
  -> .10/.085); drone fire remade pew-pew (fighter zap saw
  1500->380Hz bandpass + 750->240 sine, mining 950->270 +
  470->170, echo send zap .26->.30 mineTick .18->.26);
  per-shot pitch jitter +-6% + gain jitter (UI stable);
  master compressor limiter (dry fallback); click quieter
  .16/.12->.13/.10, hit .16/.16/.14->.17/.17/.15, shield
  .12/.05->.14/.06, deathBig sub .65->.70; distance echo
  factor .25->.30; music duck .32->.38 smoother return.
- Music more composed + epic (original theme, below effects,
  ducking/toggle/slider preserved): 8-bar progression
  Dm Bb F C | Dm Bb Gm A->Dm, motif develops into a higher
  answer phrase, counter-melody off-beats in combat, bass
  root->fifth->octave movement, choir fifth + brass harmony
  fifth at high intensity, pad swell with combat, timpani
  extra hit, slower intensity decay for resolve arc.

## 2026-12-27-beta1-fix75

- Engineering icons: symbol icons rejected, panel now shows small
  actual planet discs (Mercury craters, Venus bands, Mars red,
  Jupiter bands + red spot, Saturn/Uranus rings, Neptune blue),
  one shared disc routine, same 54px card footprint, no background.
- Nameplate planets: engineered planets as small discs above each
  player's name, max 8, Mercury->Neptune order, no background,
  screen-space 11-14px, never bigger zoomed out. Name + HP bar
  moved to screen-space with it (name 15px, HP clamp 84-128 x 7).
  Worker now syncs labUp (whitelisted) so remote nameplates show.
- No gameplay/physics/balance change; fix74 rocket/SFX/trajectory
  untouched.

## 2026-12-27-beta1-fix74

- Trajectory: stop predicting collision. Curve drawn as if
  touching nothing except the sun: passes through planets,
  moons, players, asteroids; no bounce/landing/collision
  markers, no ghost outline, no green segment. Known-FOV
  bodies still bend the gravity curve, out-of-FOV do not.
  Sun remains the one terminal: red final segment + circled
  red cross exactly on sun surface. Horizon/far end fades.
  Landing light kept separate: close-range only, no longer
  uses trajectory landing prediction. Help/docs updated.
  Headless: sun dive fatal marker r=1400, orbit/escape no
  terminal marker. Also removes per-target ephemeris cost.

## 2026-12-27-beta1-fix73

- Rocket control lost briefly 1-3s after launch, smooth before.
  Audit: only hard discontinuities in that window were turn-rate
  omega stepping 2.4->1.8 rad/s at exactly 1.5s and jumping
  1.8->2.6 when surface distance <180, plus instant turn-rate
  onset/offset. Fix client+Worker: omega blends 2.4->1.8 over
  1.2-1.8s, terminal authority ramps in over surf 260->100,
  proportional turn demand with angular-acceleration limit
  10 rad/s^2. Headless sweep 90/90 hit, max omega step/frame
  .019 (was .6), max nose 321deg in 180deg-turn cases.
  Worker radial-exit floor parity with client (30, was 300*h push).
- Still no SFX on Safari after fix72. Causes fixed: AudioContext
  could be created outside a gesture by phys sounds (Safari
  suspended-born, may never resume) - now context is born only
  in a gesture, unlock listeners capture-phase (document click
  sound fired before window unlock), proof click retries every
  gesture until context truly running (once-flag was set while
  suspended), focus/visibility resume for interrupted state.
  Per-frame voice bucket counted own shots (busy sandbox dropped
  own kinetic/whoosh as 4th sound in frame) - now non-own only;
  own/priority sounds evict oldest voice instead of dropping;
  suspended context schedules own/priority (plays on resume).
  Stored near-zero volume floor .25 and master floor .25 when
  Sound On (label On but inaudible); click gain raised (peak
  .035 -> .196 at default). Stored-settings test: vol 0/invalid
  -> .5, .05 -> .25, muted stays muted.

## 2026-12-27-beta1-fix72

- Rocket control broken again + no SFX after fix71. Audit diff
  fix67 (dcc677ce) -> fix71 (2089dc58): rocket controller, launch,
  lock, steering, input paths byte-identical; only audio/music,
  drone FOV, moon capture, trajectory changed. Common cause =
  fix71 audio: sfx() called inside phys (whoosh/kinetic) could
  throw/hitch, 1.8s stereo convolver + 10 continuous music voices
  heavy on Safari, suspended-context voices piled to cap blocking
  later SFX, wet buses in critical path.
- Fix: sfx/sfxUnlock/music scheduler can never throw into
  phys/input; dry master->destination guaranteed first, reverb/
  delay optional (failure = dry SFX, never silence); IR .9s;
  music one pad voice/note, music gain to master; suspended
  context only priority click schedules, voice prune wall-clock;
  wet/echo gains only when wet. Rocket behaviour = last-good
  fix53/67 exactly, headless sweep 111/111 hit, max nose 192deg.
  Fake-AudioContext: click/whoosh/boom true with convolver
  throwing, dry master->destination verified.

## 2026-12-27-beta1-fix71

- SFX space/echo (user: too clear, lacking echo feel in a vacuum
  universe): generated stereo convolution reverb impulse (1.8s
  noise decay, darkened 2600Hz tail), wet send per kind
  (boom/deathBig .55, crash .50, laser .38, kinetic .28,
  click/UI 0 dry), subtle feedback delay (.24s, fb .30,
  lowpassed repeats), master lowpass 8200Hz. Distance muffling
  stronger: per-voice lowpass 10000Hz at source -> ~1100Hz at
  3400 out, far sounds relatively wetter (wet +.25 by distance,
  dry reduced). Fix69 scifi-war palette, fog/voice caps, Safari
  unlock, volume unchanged. Also fixed comment-swallowed
  _sfxLast assignment (per-kind throttle never recorded).
- Original generative ambient space-opera music (user asked
  Star Wars theme; that melody is copyrighted, NOT copied):
  synthesized slow string pads (Dm-Bb-F-C), sparse brass-like
  saw+filter original motif (D-F-A-G-F-E-D), choir-ish detuned
  octave saws, timpani + brighter pads as combat intensity
  rises, reverb send. Ambient, default gain 30% of SFX level
  (.15 vs .5), ducks to .32 under explosions with slow return.
  Separate Music toggle + volume slider in lobby, persisted
  (planetarMusic), starts after first gesture. No assets.
- Small bullet hits on drones/satellites silent (user): non-lethal
  kinetic/twin/defense/drone-bullet hits on fighter/mining/
  satellite make no sound; lethal/explosion, rocket, laser and
  planet/moon/asteroid hits stay audible. Less hit spam.
- Headless fake-AudioContext graph test: IR stereo 1.8s,
  click wet 0/dry 1, boom wet .55 echo .19, kinetic wet .31,
  far hit muffle 1099Hz vs near 8077Hz and wetter (.50 vs .33),
  delay .24s, music gain .15, duck targets [.32,1].

## 2026-12-27-beta1-fix70

- Trajectory red circled X in empty space (user screenshot zoomed
  out, X right of sun with no body): root cause classification,
  not sun math. Circled cross was drawn for any terminal crash,
  including prediction truncation after 3 bounces, separating
  contact (vn>=0) and gentle-normal/high-tangential contact, at
  the body's FUTURE surface position where nothing is drawn yet.
  Now circled cross ONLY fatal sun / soft landing; those cases =
  small red cross (or neutral dot if separating) + dashed ghost
  outline of the body at its future contact position, path ends
  at the marker, no red final segment. Horizon/far-boundary ends
  fade with no marker/red segment. Sun contact audited headless:
  1152 approaches (pr 50/125/200, r0 1800-8000), marker
  |r-1400| max 4.6e-13, centre |r-(1400+pr)| max 4.6e-13,
  overshoot past contact disc 0 (swept segRel entry interpolation
  exact); fatal marker additionally forced to r=SUN_R at render.
  Empty-space circled cases 3 -> 0 of 5 old circled cases.
- Drone refocus quicker (user): target leaves Earth FOV / dies ->
  drop + refocus-or-return same step (<=16.7ms at 60Hz), fighter
  pursuit smoothing cleared on drop so the turn is immediate;
  idle return correction cap 150 far from ring (was 90). Fighter
  commitment preserved: decide .5s, commit 3s vs valid target,
  attacker/left-FOV/death break immediately.
- Mining drones avoid enemies + retarget faster than fighters:
  enemy-proximity penalty in shard/asteroid score (enemy planet
  900 at surface, 331 at 460 out, 20 at 900; enemy fighter
  550/88/0 at 0/460/900; only enemies inside Earth FOV
  recognised), flee steering away+toward Earth at speed 185 when
  enemy within 380 of surface. Re-eval every .25s shard+asteroid
  with 150 switch hysteresis, no commitment; target
  died/collected/left FOV reseeks same step (shard collect now
  sets life=0: miners no longer chase a collected shard's stale
  position until the 14s ban).

## 2026-12-27-beta1-fix69

- SFX palette redesigned scifi-war (user: flashy cartoonish): sub
  thump + lowpass/bandpass filtered noise + metallic resonance
  (filter Q), pitch drops everywhere; high sine beeps 1250-2150Hz,
  highpass hiss and chirps removed. Kinetic heavy crack+thump,
  twin rapid punchy, defense sharp snap (was 2150Hz beep), laser
  deep filtered saw hum zap, rocket rumble+whoosh, explosion sub
  boom+debris, drone hit metallic clank, shield deep hum ripple
  (was 1560Hz), UI subtle low click. Fog/voice caps/throttle/
  volume unchanged. Audibility/feel = play verdict.
- Trajectory marker audit all bodies (solar/enemy planet/moon/
  asteroid): contact radius surfR+planetRadius(me) and surface
  point sx,sy were correct, but bounce markers plotted at own
  centre = offset planetRadius(me) (50-200u) from surface for
  every body type; now exact surface, offset 0 headless all
  kinds. Hard impact small red cross, soft bounce neutral dot,
  terminal larger circled cross (green landing/red fatal).

## 2026-12-27-beta1-fix68

- Drones recognise Earth body FOV only (user screenshot: drone went
  into satellite FOV): new earthVision = 1000 + Earth Observatory
  600 + exotic 300. Fighter excursion/leash/valid + opportunistic
  fire and mining seek/known/shoot-fallback all Earth-only; mining
  seek was max(1500, vision) + satellite-known, now earthVision
  (1000 base / 1600 Observatory), acquire hysteresis inside the
  boundary, drop on leaving. Moon Observatory and satellite FOV do
  not guide drones. Player fog/render/trajectory/discovery still
  owner + satellite. Headless: target at 1800 inside stable
  satellite FOV, outside Earth 1000, not acquired.
- Moon capture engage teleport fixed: capState now carries the
  moon's actual radial velocity + angular rate at engage, blended
  to orbit rate over 3s, radius derivative continuous, velocity =
  actual derivative. Headless first-frame speed 117.5 -> 8.0
  (actual moon speed; player 60). 9-18s duration preserved.
  Capture animation enriched, plain style: tether lines
  owner->moon tightening, ring contracting to orbit radius, dust
  stream along swing path (fog-culled, capped), glow pulse,
  progress arc kept.
- Trajectory during tractor capture: capturing moon excluded from
  prediction gravity+collision like owned moon (swing ephemeris is
  not ballistic; moonPos(capState) froze it at current position).
  Hard-impact marker red dot -> small red cross (soft bounce
  neutral dot, terminal larger circled cross), and bounce markers
  now plot at exact surface point sx,sy instead of own centre
  (was offset by planetRadius(me), 50-200u).

## 2026-12-27-beta1-fix67

- Emergency overdrive drain nonlinear squared (user: 101% ~0 to
  150% 500): 500*((power-1)/0.5)^2 mAs/s per thruster — 101%=0.2,
  110%=20, 125%=125, 140%=320, 150%=500 (was linear 125 at full).
  Player + client bots + Worker bots (bots full 150% = 500) +
  thruster-pad spike readout + Battery/Thruster cards + README.
  Per-thruster drain: Ultra Battery 12000mAs = 24s full overdrive
  with 1 thruster, 12s with 2 (thrust accel sqrt-scaled).

- Docs/achievements review: Buildings help gains an Effect column
  (was name/type/cost/energy only), Research help gains Unlocks
  building column (research = exactly one building). Achievements
  17 -> 21: Still Orbiting (10 min), Self-Sufficient (Electrolyser),
  Shielded (Shield Generator), Sun Skimmer (Collector refuel at/inside
  Mercury orbit). DOCUMENTATION Collector range corrected 2150 -> 3400
  (break-even Mercury 2800). Stale meta build-id synced to slug
  (workflow parity gate).

## 2026-12-27-beta1-fix66

- Battery-empty visual smoothing only (user: minimal gameplay
  effects, prevent flicker): powered building animations + HUD
  efficiency use hysteresis — powered visual off only after
  charge==0 in deficit sustained 2s, restores at charge>100mAs or
  surplus sustained .5s, trickle charge holds state; HUD/drill
  efficiency % EMA-smoothed (tau .4s). Gameplay efficiency, charge
  drain, rocket 800mAs spike and overdrive thresholds unchanged.
  Headless oscillation test: powered flips 31 -> 0 per 20s.

## 2026-12-27-beta1-fix65

- Rocket cost correction (user): Rocket Launcher /s drain reverted
  -50/s -> 0/s (client BLD + Worker energyUseOf + bot surplus guard
  removed for rocket; Collector guard kept). Per-launch battery
  spike 600 -> 800mAs, Battery required preserved, deducted on
  launch only, cannot launch below 800 stored charge; minerals/gas
  unchanged 30/15 (moon 18/9). Bots + Worker parity. No drone/shield
  changes. Moonbase preset net energy -1/s -> +49/s after revert.

## 2026-12-27-beta1-fix64

- Trajectory terminal classification: green segment/cross only for
  terminal soft landing on a discovered body (was: green segment on
  any solar contact incl. hard bounce, green dot for any soft bounce
  at the body's future surface point — read as a green ball ending
  in empty space/fog). Soft bounce dot is now neutral on the path
  point, hard impact red dot bounce continues, terminal crash red
  cross + red final segment, fatal sun unchanged.
- Prediction-horizon end fades to nothing (was abrupt stop at alpha
  floor); closed orbit / terminal impact / far-boundary ends keep
  full alpha. Surface-offset smoothing is arc-length based (700u)
  and terminal land/fatal only, removing the hook/kink into bounce
  dots when near-body steps are dense.

## 2026-12-27-beta1-fix63

- Collision fairness gaps fixed: satellite-satellite body
  collision (push+momentum, enemy damage both ways, own/team
  push only), drone-asteroid damage both ways, manual Laser
  hits drones (was planet/asteroid/satellite only).

- Correction: satellite rule is targeting only. Drones/Defense/
  satellites never target satellites; accidental projectile hits
  and body crashes still damage/kill satellites physically (fix62
  damage gate removed). Rocket crash into enemy satellite allowed.
  Manual Laser satellite beam hits kept.

## 2026-12-27-beta1-fix62

- No unconscious satellite kills: satHit gate requires conscious
  offense intent. Allowed: Kinetic/Twin bullets, manual Laser
  (satellite beam hits added), rocket locked onto that satellite
  (direct+splash), bot offense turret bullets. Blocked: Defense,
  fighter/mining/satellite bullets, drone body collision, stray
  rocket crash/splash not locked on satellite, planet/moon/
  asteroid/solar-body collision damage. Physical sun entry and
  far-boundary drain still destroy a satellite that flies there.

## 2026-12-27-beta1-fix61

- Defense Turret no longer targets satellites: priority rockets >
  fighters > mining. Only offense turrets (Kinetic/Twin/Laser/
  Rocket manual) destroy satellites. Help/docs updated; Worker
  bots have no Defense turret pool (abstract), no parity change.

## 2026-12-27-beta1-fix60

- Fighter drone hierarchy: intercept attacker > Earth > Moon >
  enemy fighter > enemy mining (mining lowest tier, was never
  targeted). Distance decay within tier, FOV-only, near/split/
  commitment preserved; close Earth (<=700) still shares tier0
  for squad split.
- Drones and satellites never target satellites (verified: fighter/
  mining candidate pools contain no satellites; satellite weapons
  target planets/drones/asteroids only). Rocket crash into enemy
  satellite (collision) and Defense anti-satellite unchanged.

## 2026-12-27-beta1-fix59

- Mining drone hesitation at FOV edge: acquire/drop used same FOV
  boundary, target oscillating at edge flip-flopped (headless: 21
  flips vs 0 with hysteresis). Now acquire inside FOV-80, retain
  until FOV+80, unreachable target dropped after 14s + 10s ban,
  return to ring via existing transit.
- Observatory FOV scaling: fighter attention already used
  vision(owner) (base 1000 caps 620/880/1000 clamp 960; Observatory
  1600 caps 992/1408/1600 clamp 1560; moon Observatory 2200).
  Mining seek was hard-capped 1500, now max(1500, vision): base
  1500 (satellite extension), Observatory 1600, moon 2200.
- Strong distance-decay target scoring (fighter within tier +
  mining): cost = 1000*(1-1/(1+(d/350)^2)) + load*300 (fighter
  +350 drone-dist term, tier*10000 dominates: decay never lets a
  close low-tier target beat an attacker-tier target; FOV-only
  knowledge, near/split/commitment preserved). Close 200 = 246 vs
  far 1400 = 941; Observatory expands known set, far targets
  heavily discounted, still taken if nothing close. Fighter
  switch hysteresis 200.

## 2026-12-27-beta1-fix57

- Rocket Launcher energy capacity cost 0 -> -50/s (was free; Kinetic
  -10, Laser -20, Defense -30, Fighter Factory -40, Shield/Tractor
  -60, Collector -100). Worker energyUse parity (+ Sampler -40 gap),
  bot build surplus guard (turbine first if surplus <50, client+Worker).
- Rocket crashes into enemy drones/satellites properly: lock
  candidates now include enemy drones/satellites (was asteroids/
  planets only, crash relied on 8-unit swept graze), splash range 100
  damages enemy drones/satellites (was planets/asteroids/moons only).
  Own/team exemption and premature-cause message preserved. Headless
  matrix: direct swept hit fighter/mining/satellite, splash fighter
  @50 killed, satellite @80 60->8 HP, own assets untouched.
- Moonbase/Sandbox player preset: Collector -> Mining Drone Factory,
  one Ultra Wind Turbine -> Shield Generator. Bots already field
  Mining+Shield, unchanged. Player preset energy cap 449 vs use 450
  (net -1/s, battery covers; was +174 before preset+rocket changes).

## 2026-12-27-beta1-fix56

- Moonbase/Sandbox FOV freeze (user: worse after fix54/55, UI buttons
  responsive, only FOV freezes; arena fine): root causes found by
  headless sandbox harness (20 maxed bots, real phys/draw) + CPU
  profile. (1) fix54 comment-swallow in collideAsteroid: the squared
  -reject comment ate the whole contact response (`contactlet nx=`),
  so phys threw ReferenceError on every asteroid-planet contact;
  advance() catch skipped draw that frame. Sandbox 21 planets x 282
  asteroids = constant throws = FOV freeze, UI alive. (2) Catch-up
  spiral: 15 phys steps/frame of slow sandbox sim. Now max 5 steps,
  frame clamp .12s (slow-mo beats freeze). (3) Trajectory recompute
  spiral: ephemeris per known player/asteroid in FOV, recompute
  slower than its 100ms interval so it recomputed every frame.
  Nearest caps (8 players/20 asteroids), coarser ephemeris steps,
  adaptive interval backoff to 400ms. (4) impactFx/addBurst spawned
  effects+SFX for combat under fog everywhere; now fog-culled before
  spawn (own anchor exempt), SFX max 3 non-own voices/frame.
- Big perf pass (universal, density/gameplay preserved): planetRadius
  mass cache, gravG sqrt-table (exact formula sampled), planetGrav
  squared reject + mu cache, accel/planetGrav reused output arrays,
  vision + own-satellite list .5s caches (seenByMe scanned all ~104
  satellites), bodyPos per-step cache, energyCap/botPeriapsis .25s
  caches, countsAt inline moon check, sameTeam inline, grid Map/
  bucket reuse (A/B clustered: grid ~equal/slightly faster than
  direct squared loops, kept), collidePlanets far reject, mining
  seek satellite-cache + no includes() scans, shield hex LOD by
  screen size, bot economy/upgrade/discovery staggered 15Hz dt*4.
- Tiered fog simulation (real outcomes under fog, coarse rate):
  far (>2600 from player) asteroids/shards 15Hz dt*4, far enemy
  drones/satellites 15Hz dt*2; own assets and everything in/near
  FOV full rate. Deaths/captures/economy still happen under fog.
- Headless VM-CPU measurements (Safari will differ): sandbox phys
  step avg 81-114ms -> 25ms early / 38ms steady-state full
  drones+satellites; draw JS 286ms -> ~53-76ms (trajectory-bound,
  adaptive interval in real 60fps play). No Chromium on VM, no FPS
  screenshot; Moonbase feel is user verdict after refresh.

## 2026-12-27-beta1-fix55

- Rocket exploding ~3s after launch (user: real bug; lifespan set
  15s once solved, superseding fix54 38s): cause audit. Life timer
  exact (fixed dt, no lag scaling); sandbox bots field no Defense
  Turret (kinetic->Twin only) and bullets/lasers/fighter fire never
  target rockets, so defense/bullet intercept is not the sandbox
  cause. Cheap/false causes fixed: (1) owner launch grace expired
  at 2.5s even if rocket still inside owner shell, and the radial
  safety push (300*dt) was nullified by velocity-set steering, so a
  rocket lingering/re-entering the shell exploded at ~2.5-3s: grace
  now until cleared R+90, radial exit velocity floor 30 inside
  R+70. (2) Own fighter ring at R+118 sits just past the cleared
  threshold R+90 on the exit path: own/team drones+satellites no
  longer solid to own rocket. (3) Lock scoring used centre distance,
  so an asteroid near the cursor beat the planet under the cursor
  and the rocket detonated on it ~3s out: scoring now surface
  distance. Enemy drone/satellite crash and genuine Defense
  intercept (HP 50, 3 hits) preserved. Own rocket now reports
  premature cause (planet/drone/satellite/solar/Defense + age) so
  any remaining cause is visible in play.
- Rocket lifespan 15s (range cruise 275 x 15 = ~4125), lock range
  4200, Worker parity + shot retention 16s, help/docs synced.
  HP 50, splash 100, 4s reload emergence preserved.

## 2026-12-27-beta1-fix54

- Lag (sandbox/Moonbase only, arena fine; user concern arena would lag
  too with more entities/FOV): fix53 entity growth (282 asteroids,
  346 shards) on top of sandbox 20 maxed bots (126 drones, 63
  satellites, bullet volume) hit O(n^2)/O(n*m) pair loops every 60Hz
  step: asteroid-asteroid 39.6k pairs, drone-asteroid 35.5k,
  miner-shard 21.8k, satellite-asteroid 17.8k, bullet-everything
  ~471/bullet, drone-drone 7.9k, shard-planet 7.3k with counts()
  per pair. Universal spatial-hash broadphase (384 cell, numeric
  keys, grids built once per step for asteroids/shards/drones/
  satellites/rockets): all pair loops query nearby cells only, cost
  bounded by nearby entities not totals, sandbox and arena alike.
  Squared-distance rejects, per-planet magnet/radius hoisting,
  squad/load maps counted once, mining seek grid + 0.25s retry
  stagger, defense pools from grid within range, solar positions
  cached per step, seenByOwner squared. Headless scaling bench
  (checks/step x1/x2/x4 entities): ast-ast 39621->40 / 158766->172
  / 635628->718; drone-ast 35532->26 / 142128->163 / 568512->585;
  miner-shard 21798->38; drone-drone 7875->158; bullet-all(100)
  47100->698. Density/gameplay preserved.
- Trajectory readability: post-bounce alpha fell to ~0.03 so the
  light core vanished and the dark underlay alone read as a
  black/green dashed curve; alpha floor 0.22, post-bounce 0.62x
  (was 0.32x), underlay narrower/weaker. Red/green balls were
  overlapping soft-impact (green) + crash (red) filled dot markers;
  bounce dot now small (4.5) outlined, cross 11/cam.z screen-
  consistent. Segment paint terminal only: green = soft landing,
  red = fatal; bounce gets dot only (green segment on a soft
  bounce was the mystery green dashes).
- Rocket range/lifespan far longer (user): life 19s -> 38s, range
  cruise 275 x 38 = ~10450 (was ~5225), lock range 1100 -> 9500,
  Worker shot retention 20s -> 40s, bot parity. HP 50, splash 100,
  4s reload emergence preserved; Defense still 3 hits. Long-range
  controller sim: target 6000 hit 23.1s, 9000 hit 34.5s, nose turn
  <=31deg, clean.

## 2026-12-27-beta1-fix53

- Rocket clean control (deep audit; user: still spinning/stuck).
  Reproduced headless: cursor point inside owner disc = rocket orbited
  owner forever (1300deg nose spin, 15s stuck); small/fast asteroid
  lock = PD steering oscillation (111-210 nose reversals, no hit in
  19s); lock also grabbed any target within 100deg of aim line even
  far from cursor. One controller now: boost straight .35s, then
  turn-rate-limited velocity steering to intercept (2.4/1.8/2.6
  rad/s), cruise 275 terminal 110, nose follows world velocity
  capped 3 rad/s, single radial safety push inside R+70, proximity
  fuse for point/small targets, cursor point clamped outside owner
  disc, lock must be near cursor or aim line. Sweep 111 cases
  (R50/125/200, aim 0-180, point/planet/drone/asteroid, owner speed
  to 150): before 97/111 hit, 7 spin>540deg, max nose 1455deg;
  after 111/111, max nose 173deg, zero stuck. Worker bot parity.
  Life 19s, HP 50, splash 100, reload emergence unchanged.
- SFX not playing (Safari): resume() may return undefined, .catch on
  it threw; sounds were also dropped while context state was not
  'running', and stored vol 0 parsed as silent with Sound On label.
  Unlock on pointerdown/touchend/click/keydown with audible click
  proof, schedule-while-suspended (plays on resume), invalid/zero
  stored volume falls back to 50%, first sound not throttle-eaten.
  Fake-Safari-context test passed.
- Drone orbit weak + sudden disappear: idle drones chased the moving
  slot point with no slot-velocity feedforward (104-unit lag at
  R200, chord-cutting cluster), phase fixed .28 rad/s (47 u/s at
  spawn ring), mining ring radius stale from spawn, mining ring
  inside surface-avoidance zone. Now slot feedforward + centripetal
  feedforward, phase scaled to ~95 u/s tangential at every radius,
  ring recomputed, F-M-F-M-F-M stagger preserved: sim slot error
  104 -> 2 at R200. Disappear root cause: 90s life expiry (and
  factory loss) removed drones silently; now explosion FX. Own
  drones always drawn after planet, death always explosion.
- Asteroids/free resources scarce outside one region: spawn radii
  were never rescaled and spawn() clamps r>=3800, so all 90
  asteroids + 180 shards + 3 massive sat on one ring at r=3800;
  zero at spawn lane/belt/outer, normal asteroids never respawned.
  Radial bands 1800-45000 maintained: 282 asteroids + 346 shards,
  belt richest density (72 ast / 84 shards at 10200-11800, gas-rich),
  size/hp/loot scale with radius (inner ~0.87x, belt ~1.9x, outer
  cap 2.6x; massive 5 distributed inner/spawn/belt/outer, loot
  scales with size). Per-band respawn maintains counts.

## 2026-12-27-beta1-fix52

- Help wording corrected (user: red cross is not necessarily a sun
  crash): Basics and Exploration now read "green cross = safe
  landing, red = crash (hard impact or sun)". Code semantics:
  cross is terminal only (green soft landing / red fatal crash),
  hard planet impact is a red dot and the trajectory bounce
  continues. DOCUMENTATION trajectory row synced. Wording only,
  no gameplay change.

## 2026-12-27-beta1-fix51

- Right-side button overlap fixed: Sound button was fixed at top:308
  while Focus/Invulnerable/Terminate were repositioned below the
  leaderboard, so a tall board covered Sound and Focus landed on it.
  Whole stack now anchored below the leaderboard in 38px steps:
  Sound, FOV: Focus/Free, Invulnerable (sandbox), Terminate — same
  width/height/font/radius, only colour semantics differ. Help tab
  buttons and red Close same size/alignment.

## 2026-12-27-beta1-fix50

- Research sequence rearranged by research position: Sample Analysis
  (needs Optics) now sits right after Optics in the TECH display order
  and in the tree exploration column under Satellites (630,370);
  Electrolysis (needs Gas Condensation) sits right after Fuel
  Collection in display order and in the tree gas column under Fuel
  Collection (210,370). Tech ids 19/20 unchanged (save/Worker
  compatibility), costs/prerequisites/bot sequence unchanged.
- How to play rewritten concise and easy: Basics wall of text
  (723 words) cut to 10 short icon rows (131 words); Combat and
  Exploration are icon bullet rows (7 icons each, one idea per line,
  bold key numbers); Buildings/Research intros shortened, tables
  kept; Records intro shortened. Essential numbers preserved
  (Collector Mercury break-even, rocket range 100 / 4s emergence /
  19s / 50 HP, Defense priority, shield -25%, satellite red/blue,
  drone FOV, moon 750 HP / knockout 225 / release, Engineering 5,
  landing green/red). Help Close button clear red (#d92b2b).

## 2026-12-27-beta1-fix49

- Universal SFX: WebAudio synthesized only, no assets/music. One helper
  sfx(kind,opts), 24 kinds from tone/noise layer primitives parameterised
  by pitch/volume/duration/filter, same weapon x entity matrix as
  impactFx (kinetic crack, twin tick, defense ping, laser hum-zap
  throttled 280ms, rocket whoosh/boom, fighter zap, mining tick, hit
  tick pitched by entity, Earth thump, shield ping, death tiers) plus
  events (landing thud, takeoff rumble, crash, research/build/upgrade
  chime, moon capture swell / lost descend, satellite stable blip,
  achievement chime, warning tone throttled 4s, demolish crunch, shard
  collect tick, UI click). Rules: own+satellite FOV only, distance
  attenuation 1/(1+d/850), per-kind throttle/merge, 12-voice polyphony
  cap (own priority evicts oldest), AudioContext only after user
  gesture, never blocks game. Default on at 50% master volume; Sound
  toggle + volume slider in lobby, Sound button in game, N mute,
  persisted localStorage planetarSfx. Gameplay numbers unchanged.
- Shield dome bottom hole closed: latitude hex rows stopped at
  +-75.6deg leaving polar holes (tilt puts front pole at dome bottom).
  Added sparse polar ring at +-85deg plus pole hex; shell continuous
  all around, pale shiny bright yellow / curvature / ripple unchanged.
- Rocket launch spin/explode fixed. Root cause: +-130deg launch head
  on R125-200 planets has closest approach inside the owner disc, so
  the rocket dived into its owner and exploded at 0.57-0.68s in sim
  (aim 130/170deg); owner-avoidance tangential side sign was inverted
  and scaled by a tiny weight near the muzzle, so steering won and
  the nose spun. Fix: launch head clamped by geometry so the launch
  line clears disc+22 (max ~116deg at R200, ~122deg at R125, ~120deg
  at R50), initial speed 60->95, boost 160->215, tangential launch
  waypoint steering around owner until clear, strong owner avoidance
  with correct side, owner/own-drone/satellite collision grace until
  cleared R+90 (genuine fly-back later still self-hits), head tracks
  owner-relative velocity with low-speed hold. Sim after: all
  R50/125/200 x aim 0/60/90/130/170 target hit, clear R+100 in
  0.39-1.20s, speed at 0.5s 190-202, min owner distance > R.
  Worker bot rocket parity (clamp/speed/boost/waypoint/grace).
- Rocket reload emergence: seated rocket visible when ready,
  disappears on launch, new rocket gradually rises from launcher
  base over the cooldown (4s/eff own, 4s bots; remote cooldown not
  synced so remote shows ready seated), ready glint. Earth+moon slots.
- Play-unverified: SFX feel/volume balance, shield dome look, rocket
  launch feel, reload emergence readability.

## 2026-12-27-beta1-fix48

- Universal impact animation: one patternisable system,
  impact = weapon signature x entity response, primitives only
  (flash, sparkCone, debris, shield ripple, laser meltGlow, coreRing
  for rocket/death tiers). Ordinary hit = flash + one weapon signature
  + one entity debris response; no generic ring/aura. Weapon table:
  kinetic yellow-white cone, twin smaller/faster, defense cyan-white
  pinpoint streaks, laser cyan-white melt glow, rocket explosion tier,
  fighter bullet blue-white, mining bullet red-orange, body grey-white,
  collision/asteroid/solar dust-flare. Entity table: Earth anchored +
  shield ripple, moon grey dust, fighter/mining/satellite unified
  zoom-aware flash with tinted debris, rocket, asteroid/massive chips.
  All hit paths routed through impactFx/deathFx; double FX removed
  (bullet+satHit, rocket impact+boom, defense ring+sparks+satHit,
  damagePlanet generic burst). Effects fog cull now own+satellite FOV
  (was vision+120). Gameplay numbers unchanged except rocket splash.
- Rocket explosion range 50 -> 100: splash 100 centre -> 25 at edge
  (d=50: 63, was 25; d=100: 25, was 0), asteroids 45->11, moons 90->23
  over same 100, both hit paths + Worker parity. Animation scaled
  proportionally (2x core/ring/spread/speeds, zoom-aware minimum):
  visual core radius ~66 -> ~132 world units at full expansion,
  matching splash. Sometimes-no-explosion root causes fixed: old
  rocketBoom silently returned when effects>180 (now lethal tier
  evicts oldest minor effects, guaranteed), core was 24 world units
  vs planet radius up to 200, render cull ignored satellite FOV,
  intercepted/expired/sun-entry rockets vanished silently (now
  smaller explosion / small flash).
- Play-unverified: impact readability, rocket explosion feel.

## 2026-12-27-beta1-fix47

- Rocket control/survival: launch no longer gated by the fixed-turret
  ±80° arc or first-in-arc launcher. Nearest launcher to aim fires, launch
  head clamped ±130° from its slot normal (never through own planet),
  homing steering turns it to target/cursor. Steering authority blends in
  0.12-0.55s (was 0.25-0.85), gain 2.2->3.0, accel cap 175-210 ->
  190-265 (client + Worker bot projectile parity). Headless sim: close
  off-axis (60°) hit 2.02s -> 1.77s; ahead/side/behind-ish/moving/cursor
  all hit. Life 12s -> 19s, HP 30 -> 50 (Defense 20dmg: 2 hits -> 3 hits,
  time-to-kill 1.0s -> 2.0s at 1.0s reload, still interceptable).
  Bot rockets same arc/life/HP logic client + Worker; room shot life 19s.
- Satellite hit animation: minimal white flash now zoom-aware
  (max(10, 9/cam.z), alpha .35, like drones; was 8 world units alpha .3,
  invisible zoomed out) plus small spark burst via central satHit() on
  bullet, Defense, rocket crash, drone impact, moon impact, solar grazing,
  asteroid and other-planet paths. No aura, no message. Laser does not
  target satellites.
- Play-unverified: rocket feel/survival, satellite flash visibility.

## 2026-12-27-beta1-fix46

- Collector range rescaled to the beta1 map (deliberate buff: at current
  scale sun-fall/crash risk is high, so collection range makes up for it;
  bots dive only as deep as their target gain needs): gain starts at Mercury's orbit
  (r=2800 break-even 1.0/s per Collector vs fuel drain, 1.9 at 2400,
  2.6 at 2150; inner gains unchanged from old curve: 3.0 at 2000, 5.7 at
  1900, 7.8 at 1750, 10.7 at 1600, 12.5 cap at 1500 — buff is outer range
  only, not general efficiency; taper to zero at 3400, no gain at
  spawn/belt). Was range 2150, dead at Mercury.
  Bot collect logic (client + Worker parity): projected balance at r=2600,
  dive only to outermost sufficient radius (search 3200..1900), return to
  3400. Bot target radius adjusts by need (1 Collector eff1 -> r2710,
  eff0.65 -> r2470, 3 Collectors -> r2990, urgent fuel -> r2330).
- Kill attribution ledger: hostile damage + impulse tags victim for 15s;
  sun/far/crash/fuel(>=150 contribution) death credits highest contributor
  (300+8% victim score, cause-named message), assist +100 for second
  meaningful contributor; no self/teammate/double credit. Room mode:
  client-predicted (Worker clamps battleScore, no award logic server-side).
- Other planets' sun death FX much bigger in own+satellite FOV: 220-particle
  flare plume, white core, shockwave ring, lingering glow, zoom-aware
  minimum size; fog-gated, no leak. Includes all fix45 changes below (fix45 was pushed but superseded
  before Worker deploy).

## 2026-12-27-beta1-fix45

- Satellites hugging a planet surface (red) now migrate out to the stable
  r+260 ring faster and stay blue: steering targets ONE body (captured, else
  deepest escape-energy fraction; Mercury conjunctions no longer fight Venus
  capture steering), radial drive gain .06->.12 cap 18->26, servo gain
  .55->.8 captured, target velocity capped at .92x local escape (far-out
  target exceeded escape, bound/captured flickered per frame), bound body
  chosen by escape-energy fraction. Acquire |d-dT|<140, |vr|<13, |vt-vc|<13
  held 2.5s; retain 260/18/20 with 4s sustained-out drop delay (was instant
  blue->red on one perturbed frame). Sim (Venus): hug 16.7s->6.8s,
  time-to-stable d380 14.8s->9.7s, d1100 30.6s->23.6s, cap flips 1113->1,
  3600s stable losses 4-5 -> 0.
- Spin/tangent-phase satellites are no longer unkillable on a planet surface:
  spin path slides clear of the surface (ring 302 at max size cut 118 deep
  through Mercury while landed), hard impact (owner velocity vs body
  vn<-125, scaled damage vn<-35) destroys/damages in every phase; capture
  crash vr<-160 destroys even beside owner. Satellite crash messages removed;
  only stable-capture report remains.
- Landed knock-off state machine: bot collision while landed with rel<28
  stays landed (slide, collision damage only, no phantom Mercury
  hard-crash); rel>=28 detaches once with shake/burst/'Knocked off X by
  collision!', 2.5s no phantom crash, re-landing only via normal soft
  touch + settle after grace. Sim bot40 head-on: was Crash landing +
  silent detach + instant reland, now stay landed.
- Engineering nerfs: Mercury Heat-Alloy crash damage -40% -> -20%
  (x.6 -> x.8), Venus Acid-Fuel thruster +25% -> +15% (9.9 -> 9.085),
  Saturn Cryo Ring battery +60% -> +40% (x1.6 -> x1.4), Neptune
  Deep-Exotic fuel drain -30% -> -25% (x.7 -> x.75).

## 2026-12-27-beta1-fix44

- Thruster alignment rotation corrected slightly slower than original
  (fix43 had made it faster): slew cap 0.50 rad/s in flight /
  0.78 rad/s landed (original 0.55 / 0.85), angular accel 1.5 rad/s^2.
- Fighter priority: intercept enemy fighters attacking own Earth/moon
  first (breaks commitment immediately); pursue enemy Earth when no
  attacker, or when Earth is close (<=700, squad splits via load);
  then enemy moon, then other fighters.
- Docs/achievements reconciliation: Wind Turbine +75/s in docs (code
  value), beta1 scale (sun 1400 / belt 11000 / boundary 50000) in
  DOCUMENTATION + BETA1_DESIGN orbit table, Shield as Shield Generator
  building (research = building, not passive), owned moon cannot be
  robbed in design doc, help adds moon knockout (<=225/750 HP),
  click-to-release and recapture cooldowns, README deploy grep matches
  beta1-fix slug. Moon Base achievement now requires all 3 moon slots
  filled with buildings (was true empty at capture).

## 2026-12-27-beta1-fix43

- Thruster alignment rotation slightly faster: slew cap
  0.55 -> 0.66 rad/s in flight, 0.85 -> 1.02 rad/s landed,
  angular accel 1.4 -> 1.75 rad/s^2, ease gain 1.4 -> 1.7.

## 2026-12-27-beta1-fix42

- Gradual landing attach: soft contact starts a settle phase
  (1.3-2.25s, longer for heavier planet / harder touchdown)
  with damped oscillation along the surface normal and settle
  shake decaying as attach completes; extraction/mineral bonus
  ramp with attach progress. Outward thrust during settle
  pauses it (no instant detach); takeoff gravity-PE charge
  only starts after settle completes.

## 2026-12-27-beta1-fix41

- No instant takeoff after thruster alignment: alignment gives
  a small rumble, then aligned outward thrust charges against
  planet gravity potential energy to climb clear
  (vReq = sqrt(2*mu*(1/d0 - 1/(d0+0.6R+30))), net thrust accel
  above surface gravity, thrust-work rate x4). Shake gains
  0.8 -> 5px / 16 -> 24Hz with charge, planet strains up to
  14u off the surface with contact dust, liftoff only at full
  charge with outward velocity vReq*0.6 plus takeoff shake.
  Sequence 0.6-2.6s by body/mass/thruster count (Jupiter max
  mass slowest, small planet 4 thrusters fastest). Releasing
  thrust decays the charge.

## 2026-12-27-beta1-fix40

- Defense Turret friendly fire fixed: all target pools
  (rockets/fighter/satellite/mining) team-filtered, was rockets
  only, so teammate drones/satellites were killed. Defense
  tracer is now visual-only in the bullet sim (dmg 0 fell
  through to default 12/25 ghost hits along its path).
- Rocket control natural: seeker-cone lock (target nearest aim
  line within ~100deg of launch, was nearest in any direction
  forcing U-turn around owner), boost motor straight along nose
  0.45s with steering authority blending in 0.25-0.85s,
  intercept lead by time-to-go, closing-speed profile 285
  cruise -> 75 at surface (was >=100+target velocity, orbit
  loops around small targets).
- Rocket ghost collision removed: owner-avoidance waypoint
  bubble (radius+110, side flipping; every launch started
  inside it) replaced by soft tangential push only when
  heading into owner disc+55, side locked; drone/satellite
  damage deferred to final earliest hit (was applied to every
  candidate during search); start-inside separating no longer
  detonates; hit margin 4 -> 2.
- Satellite vs enemy drone collision: all satellites solid to
  drones (was own only, enemy drones phased through); enemy
  impact >18 closing damages both (drone full, satellite 0.7x,
  cap 35), free satellite takes momentum kick, own/teammate
  push/bounce no damage.

## 2026-12-27-beta1-fix39

- Screen shake on successful landing and takeoff, physically
  scaled damped directional impulse (not generic jitter):
  landing amplitude from impact speed (closing radial full,
  tangential scrub 0.6) and planet mass (1x spawn -> 2x max),
  direction along the stopped impact velocity, heavier planet
  lower frequency (11Hz -> 6Hz) and longer ring-down
  (tau 0.21s -> 0.28s), cap 7.5px below crash shake 9px.
  Takeoff amplitude from actual thrust acceleration (thruster
  count/spool/throttle, mass via thrust inertia), direction
  opposite thrust (camera lag), 13Hz rumble tau 0.13s cap 7px.
  Both fire once on the landed<->liftoff transition only.

## 2026-12-27-beta1-fix38

- Trajectory through bounce: rendered curve now bends smoothly
  through the exact surface impact marker (offset blended over
  +-70 points around each impact, peak at contact), continuous
  curved line first red dot -> second red -> green landing
  cross, no branch/connector and no offside marker.

## 2026-12-27-beta1-fix37

- Moon knockout before destruction: owned moon at HP <=225/750
  is knocked out of capture (released, slots lost, HP floored
  120, recapture 15s) instead of exploding; weapon/solar damage
  previously only drained HP to explosion. Physical break
  thresholds lowered planet 55->40, massive 45->32, solar
  35->25, grace 20s->8s. Roaming moons still explode at 0 HP.
- Moon impact visuals bigger: moon-planet crash FX scale 2.4x
  (core/rings/debris, trigger imp>8 was >12) + shake;
  asteroid-moon burst 14->38; moon destruction 70->120.
- Release moon: click own moon disc (not a slot) shows
  "Release moon" option; frees it, slots/buildings lost,
  recapture cooldown 10s.

## 2026-12-27-beta1-fix36

- Drone rings staggered: fighters outer ring (radius+118) at
  phase + 0/120/240 degrees, miners inner ring (radius+82) at
  phase + 60/180/300 degrees; 6 evenly spaced angles total,
  same rotation rate/direction, stable per-drone slots.
- Trajectory: removed centre-to-surface connector line at
  impact marker (looked like a confusing branch off the red
  dot); single path + surface dot/cross only.

## 2026-12-27-beta1-fix35

- Mining drones better FOV: seek shards/asteroids known inside
  owner vision or own satellites' vision, up to 1500 from owner
  (was shard 500 / asteroid shoot-only 460 from drone, ungated);
  fly to asteroid standoff r+90 and mine, split targets between
  miners, sticky target while known.
- Fighter disappear audit: drones were drawn only within
  vision(me) of owner centre, so a fighter crossing the edge
  vanished instantly (satellite FOV ignored, own drones not
  exempt). Own drones always drawn, enemy drones drawn when
  seenByMe (owner + satellites). Fighter formation point
  clamped to vision-40 and target must be known in owner/
  satellite FOV, so it no longer seeks out past the fog edge.

## 2026-12-27-beta1-fix34

- Defense Turret reload 1.2s -> 1.0s per turret (aggregate
  cooldown 1.0/n, damage 20 unchanged): per-turret DPS
  16.7 -> 20.
- Docs/achievements patch: How to play no longer opens blank
  (click event was passed as section name), help scroll resets
  per section; achievements 8 -> 17 with locked dimming and
  unlock dates; Sandbox no longer counts toward records,
  achievements, games or deaths; help adds Sampler/Engineering,
  moon 750 HP + fighter priority, trajectory cross meaning,
  fog, fuller Combat/Exploration.

## 2026-12-27-beta1-fix33

- Fighter drones contribute no FOV/vision: seenByMe and fog
  punch are owner vision + own satellites (1100, stable
  captured 1700) only. Removed fighter 300 FOV from
  targeting knowledge, trajectory known-set, discovery and
  fog reveal. Fighter pursuit remains bounded by owner
  vision (fix32).

## 2026-12-27-beta1-fix32

- Rocket homing natural steering: PD velocity control
  (desired intercept velocity, full lead, speed profile
  min(260,100+dist*.35), accel gain 1.6 capped 70->150
  ramp) replaces thrust-along-head only, which never damped
  inherited lateral velocity (drifty sideslip). Nose tracks
  actual velocity. Worker projectile parity.
- Rocket solid vs drones/satellites: swept crash, explosion,
  100 drone damage. Own-body hit: real splash damage +
  explosion, warning message removed.
- Fighter drones regular ring: shared phase simTime*.28
  (same direction/rate as mining, was -.16 reverse),
  evenly spaced 120deg in 3 slots on outer adjacent ring
  planetRadius+118 (mining +82), no per-drone phase drift.
  Attention AI kept (earth>moon>fighter, near-first, split,
  commit) but excursion/leash hard-capped at owner vision:
  fighters never actively leave FOV (was 1.12x vision cap,
  leash vision+180, acquire beyond cap close-threat).

## 2026-12-27-beta1-fix31

- Moon capture slower + smoother initial swing: capture
  target 10 -> 18 at same field rate (2/s deep to 1/s edge),
  duration 5-10s -> 9-18s. Wobble envelope smoothstep ramp
  over first 3s (was full amplitude at t=0 with radial
  velocity derivative ~200 u/s instant), swing frequency
  2.1 -> 1.4 rad/s, angular modulation 0.38 -> 0.25, radius
  blend linear -> smoothstep. Heavy swing still peaks
  mid-capture via (1-progress)^2 decay. Camera sway max
  7 -> 4.5 screen px with same 3s ramp and 1.4 rad/s phase.
  Progress ring rescaled to /18.

## 2026-12-27-beta1-fix30

- Bot gas-farm / planet-explore audit + fix (client + Worker):
  bots spawned r5600-7200 then nav dived every bot to r1750;
  gas condenser farmed base 1.05/s inner only, never the gas
  belt (r11000, 2.1/s), never explored planets, no bot
  discovery state/score at all. Now role-staggered by name
  hash (0 inner / 1 gas farmer / 2 explorer): expedition
  starts fuel>50%, hp>450, gas>40, eff>=0.65, thruster built;
  gas farmer with condenser and gas<350 Hohmann-transfers to
  BELT_R and farms until gas>750; explorer transfers to
  nearest undiscovered planet orbit ring (Mercury..Jupiter,
  orbit<=15000) and laps into vision. Abort fuel<35% /
  hp<350 / gas<15; sun-escape, flee, collector dive and
  battle still outrank expedition. Bot discovery parity
  player: dist < vision + body radius, discScore += disc
  (500..2500 Mercury..Jupiter), counted in bot score.
  Limits: no bot landing/special-resource extraction, no
  Saturn/Uranus/Neptune expedition (orbit>15000), rendezvous
  is orbit-ring lap not phase-matched intercept.

## 2026-12-27-beta1-fix29

- Bot laser audit (tech/build/fire, client + Worker parity):
  tech sequence 1,2,3,10,16,19,5,4,6,7 reaches Lasers with
  prerequisites met; build wish [12,1] then [12,2] gated
  Turrets+Optics+Lasers, cost 200m/75g; fire arc-exact per
  slot, gas 0.1 per 0.1/eff s = 1 gas/s per laser, damage 5
  per tick = 50*eff DPS per laser, recoil 0.5 (moon zero).
  Bug fixed: client bot laser and remote/worker-bot laser
  shots set singular laserBeam, but renderer draws
  laserBeams[] and phys resets laserBeam same step — bot
  laser damage landed with no visible beam. Both now push
  laserBeams (life 0.14, blocked endpoint); client bot laser
  gains impactFx + hitMomentum queueKick parity with player
  manual laser; remote laser damage default 18 -> 5.
  Known limits, not changed: bot laser ignores asteroid
  blocking (player ray pierces light / blocked by massive),
  guaranteed hit inside fight range 620 if arc+gas+tech;
  sandbox bots carry no Laser Turret in preset slots.

## 2026-12-27-beta1-fix28

- Defense Turret reload nerf: aggregate cooldown 0.3/n -> 1.2/n
  seconds (n = Defense Turrets placed). Damage stays 20.
  Per-turret DPS 66.7 -> 16.7; aggregate DPS n=1/2/3:
  66.7/133.3/200 -> 16.7/33.3/50. One turret kills a 50hp
  fighter in 3 shots spanning 2.4s (was 0.6s), a 30hp rocket
  in 2 shots spanning 1.2s (was 0.3s). Sniper cadence, was
  machine-gun. Docs table updated 0.3s -> 1.2s per turret.
- Gemini trajectory audit residuals (each claim judged):
  * segRel start-inside: was null (marker vanished at grazing/
    touchdown), now immediate contact t=0 only when closing
    (B<0); unconditional 0 rejected — separating after push-out
    would terminate the line. Normal now unit-length even at
    depth<R (was /R: marker inside surface, vn scaled down).
  * Repeat-bounce state: already seeded fix27, verified
    (_bnState/_bnLastT, settle at >=2 within 14s).
  * Marker drift: linear bvx*age advance removed; marker and
    connector world-anchored like the path (predicted contact
    is a fixed future world point; advance detached it from
    the path end and drifted off orbiting targets).
  * Traffic light: sim me.x/me.y everywhere (was render rx/ry
    mixed with sim velocity); _predLand was always false
    (_im.land is boolean, compared to body name) — landName
    stored and compared.
  * Asteroid: .88 grazing suppression removed (exact segRel,
    real disc overlap bounces); normal dv now bumpKick-queued
    in prediction (tau 0.18 release, sunward softening r<1350,
    tangential instant — exact collideAsteroid split), pending
    me._kick seeded at recompute, same-asteroid cooldown
    0.12 -> 0.45s = real bumpCd.
  * Recoil ephemeris shift clamped to 75s post-bounce horizon
    (linear drift to 360s corrupted target orbit; prediction
    stops at horizon anyway).
  Headless: inside-closing t=0, inside-separating null,
  outside hit t=0.5 exact, grazing ca=0.95R hit, kick release
  63.2%/86.5%/95.0% at 0.18/0.36/0.54s. Syntax gate caught
  and fixed comment-swallows in these edits before push.

## 2026-12-27-beta1-fix27

- Docs Buildings order: Defense Turret right after Kinetic/Twin
  (its fork predecessors), Ultra Battery right after Battery.
  Display order only, building ids unchanged, 29/29 rows.
- Bounce trajectory accuracy audit (predicted vs actual headless,
  Venus, 16 scenarios): single solar bounce was already accurate
  (impact/tangential match, ~3-6 units error at +30-40s). Real
  inaccuracies were repeat/state cases, now fixed:
  * Repeat-bounce damping seeded from real bounce state with the
    14s window (prediction restarted at 0.7 restitution even right
    after real bounces; actual 0.45/0.25).
  * Third moderate contact settle predicted (soft-touch, no
    bounce) instead of a fake 0.25 bounce away.
  * Post-bounce same-body cooldown 30 steps (up to ~5s blind,
    repeat contact missed, line through planet) -> 0.12s.
  * Other-earth bounce exact: dv cap max(16, 0.75*impact),
    sunward softening r<1350, friction jt capped (was uncapped
    share + flat 0.95 tangential keep).
  * Asteroid bounce exact dv=(1+e)*impact*r^2/(r^2+Rme^2) capped
    6/8 + tangential impulse (was flat 0.15*impact); target
    recoil ephemeris shift is now the exact dv vector.
  * Close-pass step <=4 units (was 8); under thrust, trajectory
    recomputes at 30Hz on dv>2.5 (cached ballistic line lagged
    the bounce point while steering).
  Remaining known diffs: prediction is ballistic (no thrust term),
  fog-gated gravity, asteroid dv instant vs bumpKick tau 0.18
  smoothing, other players' thrust unknowable.

## 2026-12-27-beta1-fix26

- Fighter drones smoother/consistent/commit (was ADHD sway):
  target decisions on a staggered 0.5s tick instead of every
  frame (per-frame re-scoring + squad load penalty flip-flopped
  targets), 3s commitment window (only higher tier or 500-score
  better target breaks it after expiry, was 260 any time),
  stable per-drone slot index (excursion cap/idle/formation no
  longer jump when a squadmate dies/spawns), desired velocity
  low-passed (tau 0.35s), steering gain 2.2 -> 1.4 and thrust
  cap 160 -> 120 for fighters, gentler approach (110 cap, 0.9
  arrival), formation angle ease 2.5 -> 1.2/s, separation push
  95 -> 55, committed fighters shoot only their pursuit target
  (opportunistic fire only when uncommitted). Headless commit
  sim: better target at diff 300 during commitment ignored,
  diff 600 after expiry switches once.
- Rocket not launching fixed: (1) no homing target within 950
  silently ate the launch — now launches toward the cursor
  point; (2) rocket-only loadout was blocked by the kinetic/
  laser "no turret" gate; (3) arc gate now from barrel mouth
  like kinetic (was planet-centre cursor angle). Sandbox
  battery starts full (5000) so the 600 spike is ready.
- Ultra Battery same design as Battery, colour only: one shared
  drawBatterySprite(coreColour) for both sprites; card overlay
  core was Battery-only (card geometry differed), now identical
  rect, green vs bright yellow.
- Sandbox upgrades: Super and Ultra Wind Turbine no longer
  appear together — only the next tier (Super first, Ultra
  after Super done). Headless: []->[2,5,7,10,14],
  [7]->[2,5,8,10,14], [7,8]->[2,5,10,14].
- Sandbox: NO starting moon. Loadout 15 earth slots
  [9,9,21,21,14,6,18,17,19,20,10,22,15,30,31] incl. exactly
  1 Gravity Tractor, full battery; capture a roaming moon
  yourself (+3 moon slots on capture, 15 -> 18).
- Gemini trajectory audit packet prepared (one Markdown file,
  code inline, exact logs, questions): trajectory code itself
  unchanged since fix25.

## 2026-12-27-beta1-fix25

- Trajectory contact-point audit: yes, radius targeting
  was the bug. Predicted centre stops at surfR +
  planetRadius(me), and the landing/crash marker was
  plotted at that centre point, floating 50-200 units
  (own radius) above the true surface. Marker now at
  exact surface point centre + normal*surfR (sun,
  solar, moon, other earth, asteroid), with a short
  connector from centre-contact point to surface point.
  Headless Venus: centre dist 465.0 = 340+125 exact,
  old marker 125 above surface, new 0.
- Bounce restitution per body kind, matching real
  collision (was solar 0.7/0.55-scrub for everything):
  solar first 0.7, repeats 0.45/0.25, tangential
  retained 0.55 then 0.3; other earth e 0.22/0.08
  impulse shared by compressed mass (relative vn
  after impact 60: 13.2, was 42) with target recoil
  applied to its ephemeris; moon 0.4, no scrub
  (24, was 42); asteroid planet dv capped 6/8
  (was 42 bounce) with asteroid recoil in ephemeris.
- Contact velocity interpolated at hit time t instead
  of end-of-step velocity (soft/hard classification
  and bounce direction). Soft solar contact no longer
  predicts a bounce when undiscovered (real _softTouch
  press/slide). Moon near-distance now refines steps.

## 2026-12-27-beta1-fix24

- Owned moon orbit slowed: omega 0.5 -> 0.22 rad/s
  (period 12.6s -> 28.6s, tangent at max size 190 -> 84).
  Restore prefers synced moon angle, so no angle jump.
- Message audit: removed broadcast/minor/routine toasts
  (other/roaming moon destroyed or knocked out, moon
  respawn, other planet sun-crash/destroyed, drone or
  satellite kill, drone sun crash, massive asteroid
  destroyed, shield recharged, building built/moved/
  swapped, satellite self-destruct, camera/invulnerable
  toggle, mode/room/spawn entry, thruster aligning,
  takeoff, Gravity Tractor off-while-landed nag).
  Kept meaningful only: own moon capture/loss/warnings,
  own satellite stable/crash, planet kill + score,
  damage/collision/landing/discovery, research/upgrade/
  engineering/achievement completion, build/research/
  weapon errors explaining why an action failed,
  shield down, sun-fall/leaving-system/no-gas warnings,
  demolish refund, respawn/rejoin/link-copied, errors.
- Slingshot audit (no physics change): sun+planet gravity
  is real central gravity shared by physics and trajectory
  prediction, so a tangential dive gains speed at
  periapsis (headless: 49.9 -> 84.8, periapsis 3526 from
  6000 at 0.72x circular) and thrust there is Oberth-
  boosted; net speed at the same radius is conserved.
  Moving-planet assist is weak by design numbers:
  scripted planet speeds 3-10 vs player circular 65-92,
  so planets deflect/capture more than they slingshot.

## 2026-12-27-beta1-fix23

- Removed the satellite cyan triangle steering flame.
  Orbit-insertion steering physics unchanged; own satellite
  signal remains red navigating / blue stable only.

## 2026-12-27-beta1-fix22

- Fighter drones can target enemy-owned moons. Priority is
  earth > moon > enemy fighter drone for both pursuit and
  shooting; satellites and mining drones are never targeted,
  and roaming/own/same-team moons are never targeted.
- Own satellite signal restored: red dot while navigating or
  capturing, blue dot only in stable captured orbit. Other
  players' satellites emit no red or blue signal.

## 2026-12-27-beta1-fix21

- Fighter drones fight earths and enemy fighter drones only;
  satellites and mining drones are never pursuit or shooting
  targets. (Defense Turret interception unchanged.)

## 2026-12-27-beta1-fix20

- Fighter FOV/target balance: near-the-earth targets first,
  squad splits targets by load instead of all chasing one,
  a much nearer target pre-empts a far chase (hysteresis),
  staggered excursion caps so not all fighters fly to the far
  edge (close threats still pull everyone), tighter pursuit
  leash, idle fighters spread in moving orbit slots around
  the earth (not guard posts).

## 2026-12-27-beta1-fix19

- Fighter drones prioritize earths over enemy drones over
  satellites, both for pursuit target (an earth entering vision
  pre-empts a satellite target) and shooting. Pursuit uses a
  formation arc on the owner side (~64 units apart, staggered
  radius, eased slot angles), friendly-fighter separation
  steering, and target-velocity matching.

## 2026-12-27-beta1-fix18

- Rocket explosion bigger and slightly fancier: white-hot core,
  two thin staggered shock rings, fast sparks plus slower
  embers, on both target and solid-body hits. Clean, no aura;
  splash damage unchanged.

## 2026-12-27-beta1-fix17

- Satellite/drone birth circle burst removed; units emerge
  from the building with no creation effect.

## 2026-12-27-beta1-fix16

- Moon slot accounting: earth slots by mass (max 15) PLUS moon
  3 separate slots (max 18 total). Previously moon slots sat
  inside the 15 cap, so a max planet had only 12 earth slots,
  capture at 15 added 0 moon slots, and moon death left 3 empty
  earth slots. Capture always adds 3; sandbox preset is 15 earth
  + 3 moon; Worker cleanSlots/cleanMoonSlots accept 18.
- Free camera: click (no drag) selects/builds/recycles slots
  normally at any zoom; drag still pans.
- Fighter drones seek persistently like mining drones seek
  shards: acquire nearest enemy planet/drone/satellite inside
  owner vision, keep target until dead or beyond vision+300
  leash, shoot it within 430 (same-team excluded).

## 2026-12-27-beta1-fix15

- Satellite signal: own satellite emits the blue dot only in a
  stable captured orbit (no red dot, no dot while capturing);
  other players' satellites emit no blue/red signal and no
  steering flame. Remaining blue aura/burst colours removed;
  hit flash is tiny, destroyed satellite explodes small.
- Captured satellite visibly orbits: station-keeping now targets
  a fixed r+260 orbit (~140s period) instead of its capture
  distance (up to r+1200, ~500s period, looked stationary).
  Stable = within 140 of target radius, radial speed <8,
  tangential within 10 of circular, held 2.5s; only then the
  "stable orbit" message, blue dot and achievement.
- Stable captured satellite FOV 1100 -> 1700 (fog punch, vision
  clips, discovery, trajectory known-bodies all use satVision).
- Satellite crashing into another planet (earth) is destroyed
  on contact; owner planet and same-team planets only deflect
  it. Previously it bounced off other earths with scaled damage.

## 2026-12-27-beta1-fix14

- Satellite hit/capture blue aura circles removed (screen-constant
  radius ballooned when zoomed out); hit is a tiny white flash,
  capture keeps only the small cyan beacon dot. Destroyed
  satellites get one small explosion on every death path.

## 2026-12-27-beta1-fix13

- Gravity Tractor disabled while landed: capture field off,
  in-progress capture released, no field ring drawn, tractor
  energy draw refunded while landed. Re-enables on takeoff.

## 2026-12-27-beta1-fix12

- Video audit (39s, Neptune): aligning 0-4s dead wait, satellite
  crashed Neptune at ~18s/~31s despite fix11, repeated hard
  touchdown, landed ~36s. Causes: spin-orbit satellites around a
  landed/taking-off owner release toward/into the body and the
  solid push-out killed scripted spin satellites; aligning killed
  thrust and spool so takeoff was wait-then-lurch; hard bounce
  restitution 0.7 looped under gravity; alternating messages
  bypassed 6s dedupe.
- Satellite: launch direction rejects headings into a nearby
  solar body, spin release holds while the launch ray hits a
  body, no crash within owner landed/takeoff range (deflect),
  scripted spin satellites never killed by push-out.
- Aligning/takeoff: faster landed slew, spool builds while
  aligning, partial creep thrust above align 0.3, threshold
  0.85 -> 0.75, takeoff message once per landing.
- Landing: repeat bounces within 14s damped 0.7/0.45/0.25 with
  stronger tangential scrub; third moderate contact settles and
  lands instead of bouncing loop.
- Messages: dedupe 6s -> 15s, no duplicate queued, queue max 2,
  hard-touchdown/aligning messages cooldown-gated.

## 2026-12-27-beta1-fix11

- Satellite solid collision push-out against all solar bodies in
  every state (spin-orbit/captured/free): spin-orbit satellites
  around a landed owner skipped solar collision and were drawn
  inside Neptune. Now pushed to surface+16, inward velocity
  reflected, extreme closing >125 still destroys. Capture orbit
  target r+180..r+900 is always outside the surface.
- No satellite production while landed (timer pauses, drones
  unaffected).

## 2026-12-27-beta1-fix10

- Green soft light now guarantees landing if held. Causes of
  green-but-fail: thrusting to hold the approach broke capture
  (video frame: green at 82% thrust), 4s crash lockout blocked
  capture while light ignored it, trajectory hysteresis painted
  green up to closing22/tang31 which actually crashes, soft
  contact bounced before capture, and green showed far out
  where gravity hardens a ballistic approach before contact.
  Fix: strict unified soft thresholds (closing 1-20, tang<28)
  in light/trajectory/crash/capture; soft contact does not
  bounce and captures regardless of crash lockout; only outward
  takeoff thrust breaks landing; green only when close or
  trajectory predicts soft landing.
- First predicted hit point: marker snapped to prediction and
  advances with the moving planet between recomputes (was
  0.35-ease lag, world-anchored stale); impact time exact.

## 2026-12-27-beta1-fix9

- Satellites auto-adapt into planet orbit: orbit-insertion
  thruster steering near a solar body (accel capped 16 u/s^2
  toward circular-orbit velocity, visible cyan correction
  flame), replacing the velocity-blend capture assist and
  station-keeping. Grazing surface contact deflects (push-out,
  reflect, scaled damage) instead of instant crash; crash only
  on extreme closing speed >125. Extreme approaches (rel speed
  > max(230, 4.2x surface escape), or near head-on at speed with
  authority cut to 4) can still crash/escape.
- Headless balance (Mercury/Venus/Jupiter, rel 60/110/150/200/
  260, impact offsets 0/.4/.8/1.2 radii): old captured only
  rel60 reliably and crashed most rel>=110; new captures all
  rel<=150, rel200 except Mercury head-on, rel260 crashes/
  escapes at Mercury/Venus and captures at Jupiter.

## 2026-12-27-beta1-fix8

- Trajectory fog rule now covers gravity, not just collision:
  Neptune (or any solar body/moon) outside own/satellite FOV no
  longer bends the predicted line (its gravity at 3000 units bent
  the line ~200 units over 60s while invisible). Sun always
  applies; ephemeris gravity likewise known-bodies only. Real
  physics unchanged.
- Drone/satellite spawn emergence: satellites spawn at the
  launcher gate surface and spiral out to the spin ring over
  1.6s (moon launcher 1.2s), was +26 above the building then
  teleport to ring+46. Drones emerge at factory surface +8 with
  scale .45->1 over ~0.5s, was +30 above building full-size
  pop-in. Bot moon-launcher satellites now spin around their
  moon (was me-only, bots teleported to planet ring). Spawn
  render position initialised (no first-frame pop).
- Audit note: room-mode worker bots' drones/satellites are
  abstract counts with no client entities (damage can arrive
  without a visible unit); syncing those is a protocol change,
  not in this fix.

## 2026-12-27-beta1-fix7

- Own moon was the trajectory flicker (user-confirmed: flicker
  gone after moon exploded). Prediction collided with own moon
  (40/40 recomputes predicted an impact, place moving every
  recompute) although real physics owner-exempts that collision,
  and own-moon gravity in prediction was anchored at the start
  point. Fix: own moon excluded from trajectory gravity+collision
  (tradeoff: its real gravity on owner is <=0.011, zero at max
  size where orbit 380 > influence 336). Enemy/roaming moons
  still predicted, with analytic future centre.
- Other-planet crash prediction accuracy: moving targets were
  extrapolated in a straight line (p0+v*t), deviating ~1400 units
  by 60s / ~18000 by 240s from their gravity-curved path, so
  predicted crashes missed real ones and vice versa. Now known
  planets/asteroids/enemy-moon owners get ballistic ephemerides
  (verlet, sun + relevant solar/moon gravity, Hermite interp)
  and collision uses relative-motion swept segments. Headless
  27 scenarios: actual hits 12, old linear FP3/FN3, new FP0/FN0;
  target centre deviation at 240s 18057 avg -> 0.6 avg.
- Moon destroyed/knocked loose removes only moon-slot indices
  (spliced out); earth buildings stay intact (5/5 headless cases
  incl. sandbox 12-14 and early-capture middle slots).

## 2026-12-27-beta1-fix6

- Trajectory flicker (user video, thrusting 100%): line/red dot
  toggled wildly. Causes: velocity-change trigger recomputed
  every frame while thrusting, cached path translated by own
  movement each frame, known-body set flipping at vision edge,
  grazing asteroid impacts flipping. Fix: recompute max 10Hz
  (material change 50ms floor), cached path anchored in world
  with connector from planet, known-set +220 margin, asteroid
  impact needs deep approach (<0.88R closest), classification/
  marker/horizon hysteresis kept.
- Moon HP bar world-scaled small (64x5 world units, was 84 wide
  with screen-constant 7/cam.z height = huge when zoomed out).
- Drones avoid own satellites: steering push within 90, solid
  push-out at 22, no self damage/phasing.
- Satellite capture middle ground: assist range r+650->r+1100,
  entry rel<max(90,1.6vesc) (cyan flash easier), blend .18->.30,
  bound r+1200/1.9vesc. Headless: rel<=80 captured 3/3 Mercury/
  Venus/Jupiter at +200/500/900, rel150+ escapes (not vacuum).

## 2026-12-27-beta1-fix5

- URGENT black-world fix: comment-swallow on the droneBoom line
  (`// ... explosion on deathconst STARS=...`) commented out the
  whole rest of that line: STARS, trajPts/trajObj, effects,
  shakeAmp/shakeT/shakeDur, dead, addBurst, addShake. draw()
  threw `STARS is not defined` after the background fill and
  phys() threw `shakeT is not defined`, so HUD (DOM) rendered
  over a black canvas with no planet/stars/fog. Newline restored;
  sweep found no other comment-swallowed declarations.

## 2026-12-27-beta1-norob

- Moon robbery banned (user decision, reversing beta1-rob1):
  Gravity Tractor contested capture of an enemy-owned moon
  removed client + Worker (moonRobWarn/moonRobbed events no
  longer accepted), rob progress arc/swing/grace sync gone.
  Owned moons cannot be robbed; roaming moon capture
  unchanged. All beta1-fix4 fixes retained.

## 2026-12-27-beta1-fix4

- Drones explode small on death (bullet/defense/collision/sun).
  Hitbox recalibrated to sprite: visual hex circumradius
  42/256*34=5.6, hitbox 14 -> 6; bullet swept 18 -> 10,
  drone-drone 28 -> 12, body contact +14 -> +6.
- Fighter drone FOV recalibrated: seek range 900 -> 500, small
  own-fighter vision contribution 300 (satellite 1100); mining
  drone no vision, shard search vision+200 -> local 500.
- Trajectory fog leak fixed: known bodies gated by CURRENT
  position in vision union (future position crossing current
  vision disc leaked dead-end cross in fog); asteroids were
  ungated, now fog-gated like planets. Sun always predicted.
- Trajectory flicker/lag: prediction capped 30Hz with cached
  path anchored to planet (material velocity change recomputes
  immediately), known-body set precomputed per recompute (no
  per-step vision scans / player spread / full asteroid scan),
  soft/hard classification hysteresis, persistent impact-marker
  state, quantized horizon. Headless scan-portion benchmark
  2000 steps: 9.87ms -> 0.29ms; cached shape deviation between
  recomputes is zero by construction.

## 2026-12-27-beta1-rob1

- Gravity Tractor can rob an enemy-owned moon: robber needs Gravity
  Manipulation research + Tractor, no moon of their own, and must hold
  the victim moon inside the gravity field. Contested capture builds
  at half the roaming rate, the heavy moon swings in the field
  (settling as progress rises), red progress arc on the moon, owner
  warned ("Moon being robbed!"). On success the moon, its 3 slots
  and their buildings transfer intact to the robber (+750 score);
  victim loses moon and slots. Fresh captures keep the 20s
  capture-break grace (synced as moonGraceLeft), so no instant
  rob-back ping-pong. Local bots rob rarely (25% intent re-rolled
  each minute, only when already in field range); room Worker bots
  do not rob. Remote-human robbery is relayed through Worker events
  (moonRobWarn/moonRobbed) validated for research, Tractor, moon
  limit, grace, team and field range; Worker strips victim moon
  state server-side and the victim client applies the same loss.
  Headless harness: deep-field rob 8.7s (half rate), buildings and
  moon HP transferred, grace blocked rob-back, bot rob-back with
  warnings verified. Not yet play-verified.

## 2026-12-27-beta1-fix3

- Trajectory cross means terminal only: green cross = soft
  successful landing (trajectory stops there), red cross = sun
  crash (fatal, stops there). Hard planet crash keeps red approach
  segment with a red dot marker, no cross, and the bounce
  trajectory continues after it. Soft non-landing impacts (moon /
  other earth / undiscovered planet) are a green dot, bounce
  continues.

## 2026-12-27-beta1-fix2

- Trajectory planet coloring binary: approach segment + impact marker
  green when soft (closing<20 and tangential<28, same definition as
  landing light), red when hard crash, neutral otherwise; sun fatal
  red. Coloring only for planets known inside own/satellite FOV
  (vision union); outside FOV trajectory passes through unknown
  position neutral. Color bounded to final approach segment of first
  impact, post-bounce line back to neutral faint. Soft undiscovered
  planet = green soft bounce; actual landing capture still requires
  discovery.

## 2026-12-27-beta1-fix1

- Satellite capture strict: assist only close (r+650) and rel speed
  near escape (max(55,1.25*vesc)), blend .18/s; bound only r+900 and
  rel<1.6*vesc. Old assist (whole r*7 influence, rel<240, .4/s)
  vacuumed every satellite passing Venus. Fast flybys escape.
  Captured/capturing satellite flashes cyan itself; big capture
  circle + planet name removed.
- Drone spawn at factory slotGeom position +30 outward (moon +16);
  old centre-angle/R+94 spawn was inside slot ring, wrong offset.
  Drone-drone solid: push apart, bounce, damage both on hard closing.
- Rockets solid vs every planet incl. owner + solar bodies after
  .35s arm delay; bad control = self splash damage.
- Trajectory: recompute every frame from sim state, no render-offset
  shift, no index-blending with previous path (that invented wrong
  path = flicker), timestep cap matches real verlet subdivision,
  bounce scrub matches real crash (.55 only hard impact). Single
  neutral dashed color, alpha fade; red only fatal sun / planet
  crash final segment + marker, green landing marker, no amber.
  Fog rule: planet/moon/player bounce predicted only inside vision
  union (own FOV or own satellite FOV); outside, line passes through
  unknown position until it enters FOV. Sun always predicted.
  Headless audit predicted-vs-actual error 10s/30s: earth-orbit
  0.00/0.01 -> 0.000/0.000, venus-graze 0.01/0.09 -> 0.000/0.007,
  sun-dive 0.01/0.82 -> 0.002/0.043, eccentric 0.00/0.01 -> 0/0.
- Landing: traffic-light pill only (red/yellow/green), no numbers
  in panel or landing/takeoff/crash/discovery messages; clear cyan
  thrust-direction guide arrow when not safe, 'thrust this way'.
- Messages: single pill queue, dedupe same-shape 6s, routine
  throttled, max 3 queued; repetitive numeric/spam toasts removed
  (shard/mining absorb, hit hp, rocket launched/hit, satellite/
  drone produced, defense intercepted, moon capture counts).

## 2026-12-27-beta1-moon13

- Trajectory uncertainty treatment: alpha fades exponentially with
  prediction progress (near solid, far faint), post-first-bounce
  segment much fainter (x0.32, later bounces fainter still), impact
  markers hysteresis-smoothed (jitter <6 ignored), horizon shortens
  after bounce (75s, grazing/chaotic 28s). Readable uncertainty,
  not fake stability.

## 2026-12-27-beta1-moon12

- Removed floating 'ballistic trajectory - no thrust' world label
  (overlapped moon/labels); trajectory assumes no thrust input,
  stated in help/docs only.

## 2026-12-27-beta1-moon11

- Empty message placeholder hidden: #msg pill no longer renders its
  padded alpha background when it has no text; empty/whitespace chat
  bubbles are filtered before drawing. Audited other placeholders
  (netBanner, haltOverlay, destroyBox, slotTip already display:none
  until active).

## 2026-12-27-beta1-moon10

- Kinetic fork lock-in permanent: after choosing Twin or Defense the
  fork leaves the upgrade list (normal and sandbox), selection
  cleared, build menu only chosen path, existing converted. Worker
  enforces stored upgChoice (later switch payloads ignored, other
  path slots converted back), persisted/restored via player state;
  respawn resets. Empty upgrade target box replaced with labelled
  placeholder / completion message.

## 2026-12-27-beta1-moon9

- Owned moon single label + health bar only (750/750 number removed,
  duplicate Moon/HP stacked text fixed: one draw source).
- Shield dome hex visibility raised (pale yellow fill/stroke/shimmer)
  with delicate thin rim, curvature preserved, no flat sheet.
- Trajectory: bounce cooldown only blinds the body just bounced off
  (line no longer passes through other masses); red only final
  approach to fatal sun, amber bounce / green landing / red sun
  markers one per real impact, sun marker at surface. Flicker
  stabilized: quantized timestep ladder, landing hysteresis
  (enter 18/26, exit 22/30), grazing-bounce hysteresis, displayed
  path blended with previous frame. Headless frame deviation
  8.613 -> 3.413 units.
- Gravity field: single dashed ring + label (triple strain rings and
  arc streams removed).
- Satellite Launcher hazard gate stripes full gate width, period
  11.5 divides 46 gate / 23 halves, aligned ends in card sprite and
  in-game gate overlay.

## 2026-12-27-beta1-moon8

- Moon capture break by heavy collision: closing speed >=55 enemy
  planet, >=45 massive asteroid, >=35 solar body (or >60 deep solar
  overlap) knocks an owned moon out of gravity capture. Moon released
  with orbital tangent velocity + 35% impact velocity, blending back
  to roaming over 6s; owner loses moon slots and moon buildings are
  destroyed. Warnings near threshold (40/32/25). 20s post-capture
  grace (damage only, capture holds) and 15s recapture cooldown so
  break/recapture is not instant or trivial. Normal small collisions
  only HP damage as before. Headless threshold cases 9/9 PASS
  (below/at each threshold, grace, roaming, slot/building clearing,
  release velocity, cooldown).

## 2026-12-27-beta1-moon7

- Moon HP 750 (roaming and owned), health bar when owned or damaged,
  capture does not reset HP. Regen 1/s owned after 10s without damage;
  Mass/Quantum Converter heal shared: planet full rate (15/22 per s),
  owned moon same rate capped 750 — converter is main repair.
  Destroyed at 0: explosion, moon slots+buildings lost, owner loses
  moon, respawns roaming at its orbit after 120s at full HP, toast.
  HP synced via moonHp (Worker clamped 0-750).
- Moon collisions universal: asteroids bounce/shatter and damage moon
  scaled by closing speed; enemy planets push-out/bounce, both take
  closing-speed damage with crash FX (owner exempt, orbit clears);
  solar bodies grind heavy damage with warning (scripted moon cannot
  be pushed out), sun 60/s; drones/satellites push-out/reflect and
  damage moon on hard impact; bullets hit moon hitbox (friendly fire
  exempt), rocket splash damages moon. Moon body indestructible in
  position, HP/buildings vulnerable.
- Trajectory physics audit: prediction shares accel() with real
  physics (sun gravity, solar+moon gravity, momentum-inertia division,
  body positions advancing with prediction time, own moon moving).
  Fixed gaps: asteroid bounce predicted, safe-landing stop at surface
  (green marker), far-boundary danger stop, adaptive substeps near
  bodies, ballistic/no-thrust label while thrusting. Satellite/moon
  capture assist does not apply to player trajectory (flagged).
- Trajectory vs mass bodies: line stops at sun surface (fatal, red
  impact marker), never through sun. Solar bodies, moons and enemy
  planets: predicted crash bounce (restitution .7 normal, tangential
  scrub to .45) applied in prediction, line continues only with
  calculated post-crash velocity, impact point marked, max 3 bounces.
- Drone factory on moon transit: deploy at moon factory just outside
  surface, initial velocity owner + moon orbital tangent + slot spin,
  velocity-field steering with centripetal feedforward blends to
  planet orbit ring, moon/planet avoidance, seamless handoff to
  fighter idle/seek or mining work; return transit re-engages when
  far from ring with no external target. Headless 8 phases x both
  kinds: settle 1.0-6.3s, min planet centre 277 (surface 200),
  min moon centre 64 (collision 62).

## 2026-12-27-beta1-moon6

- Defense Turret damage 20 (supersedes moon5's 15 before it deployed),
  reload unchanged: fighter hp50 = 3 hits, satellite hp60 = 3, mining
  hp40 = 2. Priority verified/extended: rockets > fighter drones >
  satellites > mining drones.
- Mining drone absorption: shards within 190 are dragged toward the
  drone by an accelerating mini-magnet pull with tangential damping,
  shrink as they near, and are absorbed on contact (<18) with a small
  clean burst. No instant vacuum vanish at 70 / collect at 26.

## 2026-12-27-beta1-moon5

- Defense Turret damage 10 -> 15, reload unchanged (0.3s per turret
  aggregate). Fighter drone hp50: 5 hits -> 4; satellite hp60: 6 -> 4.
- Defense animation alignment: tracer now spawns at the barrel tip
  (tip offset corrected 52 -> 64 sprite units: barrel top y-36 vs ball
  centre y+28; was spawning at ball centre), barrel angle computed from
  the muzzle to the lead point so barrel = aim, muzzle flash at the tip,
  impact ring/sparks timed to tracer arrival.
- Orange effects cleaned: fighter drone muzzle is a small clean burst at
  the nose (was orange burst at drone centre), drone hit flash is a small
  white flash (was orange circle), and impactFx globally (planets,
  asteroids, drones, satellites, rockets) is small white/yellow sparks +
  small flash scaled by damage, no orange ring/aura. Shield ripple stays
  pale yellow.

## 2026-12-27-beta1-moon4

- Sandbox upgrades list bug: completed instant upgrades stayed as options
  because the sandbox list was hardcoded to all six upgrade bases. Now
  completed non-fork upgrades leave the list immediately (selection
  cleared, panel re-renders); Wind chain keeps Super->Ultra available
  after Wind->Super and completing Super->Ultra also completes Wind.
  Kinetic fork stays listed and switchable, current Twin/Defense choice
  marked "current" with a white outline.

## 2026-12-27-beta1-moon3

- Sandbox owned moon was invisible from spawn: a comment-swallow on the
  preset line ate moonSlots/myMoon/camera setup, so no owned moon existed
  and capturing a moon at 15 slots added 0 moon slots, leaving the captured
  moon drawn nowhere (owned moons are skipped in the roaming loop and the
  disc was gated on moonSlots). Fixed the swallow; owned moon disc now
  renders whenever a moon is owned, moonSlots or not; capture limit toast
  is deterministic and no capture progress starts while a moon is owned.
- Drones deploy immediately at full size on the factory side, just outside
  the surface, first steering target outward to the orbit ring (was: spawn
  at factory, orbit angle unrelated to factory, straight steering chord
  through the planet disc = immediate own-surface crash). Propulsion thrust
  capped at 160 u/s^2 against full sun+planet gravity (sun g ~1.0 at Earth
  band, planet surface g <=4.7); own-surface avoidance propulsion inside
  radius+84; own planet impact no longer damages the drone. No growth
  phase, no tangent-orbit script, no anti-gravity.
- Gravity Tractor field: removed the 3 straight blue pull lines; field is
  dashed boundary + rings pulsing inward + curved arc streams sweeping
  tangent-ward.
- Shield dome: animated spherical hex shell (radius planet+16, orthographic
  projection, cells foreshorten toward rim, one consistent bend, slow
  rotation), delicate thin lines, low-alpha base, brightness at rim/glow/
  shimmer, pale shiny bright yellow palette (#fff8c9/#fff3a6/#ffe45e/
  #f5c518, no cyan in generator/dome/ripple), impact ripple rings expand
  from hit point. Buildings protrude above dome.
- Moon gravity: roaming + owned moons join planetGrav, same
  mu=density*r^3*0.0125 formula, density 1.1 (rocky, Venus-like), mu 1518,
  surface g 0.66, escape 7.9, influence 336. Owned moon at max size orbits
  380 away, outside its own influence on the owner; at spawn size pull on
  owner ~0.02, negligible. Worker parity for roaming moons; owned-moon
  gravity client-side only.
- Capture swing: heavy moon enters tangent capture orbit with damped
  oscillation (radius wobble up to 95, angle-rate wobble, both decaying
  with progress squared to stable orbit at capture, no teleport); tractor
  field rings distort/strain with the swing and relax as it settles.
  Satellite capture: no swing (too light); swing + screen sway moon-only.
- Capture camera sway: subtle low-frequency screen swing during moon
  capture, max 7 screen px at full instability, damping to zero at
  capture, Focus camera only (Free pan untouched).
- Satellite capture strengthened: assist over whole influence (r*7),
  ceiling rel speed 240 (realistic launches 70-200; old ceiling was 51
  Mercury / 65 Venus, never triggered in play), capture radius r+1200,
  toast on entering influence. Headless intercepts: Mercury rel 70/150/200
  captured in 10/6/7s, Venus 34/27/20s; >240 flybys escape. Clean capture,
  no swing (light object).
- Fog: enemy satellites clipped to vision union like bodies, no red
  beacon/label for other players' satellites; own always visible.
- Verified: node --check client+worker, comment-swallow grep, headless
  drone release sim (8 angles x mining/fighter, min distance 257/293 vs
  collision radius 214 over 10s). In-play feel unverified.

## 2026-12-27-beta1-moon2

- Owned moon orbit radius is now planetRadius+180 (380 at max size; was fixed
  190, inside a 200-radius sandbox planet — moon sat on the ground). Moon
  tangent velocity = orbitR*0.5, satellite moon-spin escape uses it.
- Moon-slot buildings physically sit on the moon: 3 slots 120 degrees apart
  at ring 62 from the moon centre, outward orientation, rotating with the
  moon orbit; moon disc occludes their bases. One central slotGeom helper
  routes rendering, click/build/armed-card, hover, drag/swap, demolish box,
  turret ball/muzzle/arc, collector beam, satellite launcher emerge, drone
  factory spawn and defense range. Planet slot angles now use planet-slot
  count only (no gap). Remote moons sync via moonAng/moonPhase (Worker
  passthrough + slotGeomOf parity for muzzle/arc validation).
- Building 34 renamed Ultra Battery; static green/yellow cores painted into
  b14/b34 sprites so upgrade/build cards show the core (in-world dynamic
  charge fill unchanged).
- Sandbox: no upgrades pre-done (preset Kinetic, fork is user's choice),
  upgrade jobs instant and free, every upgrade base selectable regardless of
  placed tier, fork switchable; converts placed buildings of any chain tier.
  Research techs remain unlocked in sandbox.
- Drones: mining shot no longer flashes the whole drone (small nose muzzle
  burst); fighter drones seek nearest enemy planet within 900 of owner and
  hold a ring at enemy radius+90 (were orbit-only, shooting only if an enemy
  came within 430 of the drone); drone-planet impact at closing speed >18
  damages both drone and enemy planet (was >35, drone only).

- Bots field rockets/drones: BOT_WISH moves Battery→Rocket Launcher up and
  Fighter Drone Factory before Mining; BOT_TECH_SEQ researches Rockets right
  after Lasers and Mining/Fighter before Shields/Geo/Gravity (client+Worker
  parity); upgrade-saving no longer blocks rocket/fighter builds. Sandbox
  bots start with a full loadout incl. Rocket Launcher + Fighter/Mining
  Drone Factories, charged battery, staggered rocket cooldowns, so Defense
  Turret interception is testable. Fixed comment-swallow that skipped bot
  rocket battery-spike deduction.

- Planet stroke loss: damage flash was drawn after buildings/overlay with a
  white fill + white rim stroke, washing out the segmented rim and building
  base strokes on other planets. Flash now draws under the overlay at alpha
  .30 with the segmented rim redrawn on top (planetRim). Fog-clip boundary
  still cuts strokes by design (fixed fog logic); no shield bubble/team ring
  exists in drawPlanet.
- Sandbox bot respawn restores maxed state via sandboxBotMax (mass 271854,
  15 slots, full tech, rocket + fighter/mining factory loadout, 99999
  resources, HP1250, fuel 3600, charged battery). Sandbox is local-only;
  Worker arena/room bots keep normal respawn.

- Moon capture tangent motion: once progress starts, the moon leaves its
  roaming orbit and spin-orbits the player tangentially (omega 0.5, like a
  satellite), spiralling from capture distance to owned orbit radius
  (planetRadius+180) as progress goes 0->10; completion is seamless (phase
  set from capture angle). Leaving the field releases it with a 2s smooth
  blend back to the roaming orbit, no teleport. Rendering, collision and
  field distance share the capture state position.

- Satellite planet capture was practically impossible: launch 150 + owner
  velocity vs escape 25-78 in the capture zone, bound-energy only, station
  keeping 0.18. Capture assist now: inside r+700 and relative speed under
  2x escape, velocity blends toward circular orbit at 0.4/s until bound;
  faster flybys still escape. Captured station-keeping 0.35, dashed ring +
  planet label on captured satellite, capture toast already existed.
  Headless sim (entry at r+500, tangential): before assist 1.2-1.9x escape
  never bound (Mars/Jupiter/Venus); with assist bound in 1.0-3.5s and held
  orbit. Escape at capture edge: Mars 24.6, Venus 32.2, Jupiter 63.1;
  assist ceilings 49/64/126.

- Uniform planet gravity audit: accel() already applied mu=density*r^3*0.0125
  (tapered, influence r*7) to every verlet entity — player, client bots,
  remotes, asteroids, shards, bullets incl. defense, rockets, satellites.
  Satellites were double-counted (verlet + explicit mu add); explicit add
  removed. Drones had no gravity: now sun+planet gravity via accel(), steering
  is propulsion on top, drone velocity is real dvx/dvy. Worker bots and
  projectiles had sun-only gravity: planetGravOf parity added. Roaming moons
  remain scripted solar orbits (exception: they are bodies, not entities).

- Verified: node --check client+worker, comment-swallow grep, headless
  geometry + moon-slot click test. Not yet user-verified in play.

## 2026-12-27-beta1-moon1

- Moon slots: the +3 captured-moon slots are tracked by index (`moonSlots`,
  synced + restored; mass growth appends planet slots after them), marked
  with a dashed pale ring + crescent. Sandbox starts with an owned moon,
  moon slots 13-15, Gravity Tractor on a planet slot, energy 574 vs 450.
- Moon building modifiers (moon slots only): Extractor 2.8→4.2, Ultra
  7.5→11.25 minerals/s; Gas Condenser 1.05→0.63 (belt 2.1→1.26);
  Observatory vision 1600→2200; Wind 75/100/125→25/35/45; Geothermal
  marginals halved (planet plants take first marginals, moon plants later
  ones halved); Solar ×1.5; Kinetic/Twin/Laser zero recoil; Rocket launch
  30/15→18/9; Satellite launch 40/10→24/6 and spin-orbits the moon
  (moon.r+40) before escape, inheriting moon orbital velocity (owner +
  95 tangent) + 150, escape paths crossing the owner disc rejected;
  Collector +50%; Battery capacity −20%. Gravity Tractor banned on moon
  (build, armed-card and drag-swap blocked).
- Battery upgrade: Battery → High-Capacity Battery (building 34), upgrade
  450 minerals/100 gas, capacity 12000mAs (9600 on moon), build cost
  150/75, same tank art with bright yellow `#ffe600` charge core. All
  battery sites count 14+34 (client + Worker).
- Moon capture fix: field radius is now surface-relative
  (planetRadius+260, was centre 260 leaving a 12-unit shell at max size);
  rate by surface distance, clamped ≥0.5/s inside the field; field visual
  boundary/rings match.

## Current: proto8 (almost finished)

**Latest build:** `2026-12-26-proto8-fuelcap`, protocol 8.
Proto8 is the long balance/polish generation: projectile bodies, equal
player/bot weapons, production costs, entity mass/density, emergency thruster
overdrive, drones actually producing, shield upkeep with hysteresis, and fuel
capacity scaling 30 → 60 minutes. Beta 1 preparation (8-planet Arena + Solar
Conquest) is documented in `docs/BETA1_DESIGN.md`; it is not implemented yet.

### Proto8 detailed builds, 2026-12-26

| Build slug | Change |
|---|---|
| `proto8-emergency` | Emergency thruster overdrive to 150% when sun-falling, battery spike drain, expanded thruster pad with 100%/150% rings, Collector range 1750 |
| `proto8-botname` | Bot display names get `(bot)` suffix |
| `proto8-muzzle` | Worker bot turret muzzle at actual slot position; client rotation-phase correction |
| `proto8-fogtraj` / `proto8-trajfix` | Fog culls bullets/rockets/laser/effects; trajectory closes smoothly with no kink/gap |
| `proto8-bulletzoom` | Bullets are world-sized and scale with zoom like Earth |
| `proto8-mass` | Vanilla mass scale: spawn 15626, converter 320/s, Quantum 416/s, slot thresholds `(25×slots)²`, max 140625 |
| `proto8-spin` | Thruster Earth spin smoother/slower: max 0.55 rad/s with angular acceleration limit |
| `proto8-mouth` / `proto8-aim` | Bullets/laser/rocket spawn at calculated barrel mouths; twin machine-gun mouths alternate; barrel facing solved mouth → clicked target |
| `proto8-peace` | Bots peaceful near sun with recoilable weapons; Collector buffed globally |
| `proto8-round` / `proto8-short` | Energy HUD integers; capacity HUD shortened to battery icon + mAs |
| `proto8-flash` | Muzzle flash traces barrel opening; other planets crashing into sun explode |
| `proto8-hpfix` / `proto8-geo` | HP deduct→readd→deduct flicker fixed with predicted ceiling; Geothermal id21 sanitizer fix |
| `proto8-coll3` | Collector buffed again (rate > range); thruster panel text one line |
| `proto8-kill` | Bot-won't-die fixed: damage rate buckets raised to legitimate DPS; predicted kill explosion |
| `proto8-hp0` (earlier) | Converter heal cannot resurrect hp≤0; enemy projectile bodies relayed |
| `proto8-sway` | Barrel sway starts from last in-arc angle, no jump back to centre |
| `proto8-hp1000` era | HP cap unified player=bot; weapons nerfed; Machine Gun bullet raised step by step |
| `proto8-spike` | Emergency spike drain 75 → 125mAs/s per thruster |
| `proto8-respawn` | Respawn button respawns directly, never reloads to menu; dead/sun-crashed cache cannot restore |
| `proto8-equal` / `proto8-equal2` | Exact weapon stats player=bot: Kinetic 15/0.20s, Machine 12/0.12s, Laser 5/0.10s tick, Rocket 100/4s, Satellite 10/0.8s; bots fire every in-arc turret per slot |
| `proto8-hpscale` | HP cap 1000 at 5 slots → 1250 at 15 slots |
| `proto8-laserpierce` | Laser sweeps through light asteroids, blocked by large masses |
| `proto8-mass` entity era | Every entity gets mass/density: `radius²/100 × density`; Earth 25→225; laser blocks above mass 25 |
| `proto8-splash50` | Rocket splash radius 50, damage 100 centre decaying to 25 at edge |
| `proto8-heal` era | Converter heal tuned 5 → 12/18 → final Mass 15 HP/s, Quantum 22 HP/s; no base heal |
| `proto8-laserfx` / `proto8-rocketfx` / `proto8-satfx` | Laser pierce/block endpoint FX; rocket explosion rings + burst; satellite launch burst, scale-in, beacon, muzzle flash |
| `proto8-geo20` | Geothermal output reaches 0 at 20% HP, not 0% |
| `proto8-shield20` → `proto8-shield4` | Massive asteroid density 1.0; blue-core/cyan-glow thin laser; shield blocks 25%, upkeep 4 minerals/s |
| `proto8-thinlaser` | Laser thinned to vanilla-like 6px glow / 2.5px core / 1px centre |
| `proto8-costs` | Production costs: Satellite 40m+10g, Mining Drone 30m, Fighter Drone 45m, Rocket 30m; Laser 1 gas/s; drones implemented (were dead tech); bot shield upkeep parity |
| `proto8-rocketgas` | Rocket +15 gas, capacity spike 1000 → 600mAs; shield hysteresis off at 0 minerals, recharge at 20 (extractor income cannot flicker it) |
| `proto8-fuelcap` | Fuel capacity 30 min at 5 slots → 60 min at 15 slots (+3 min/slot), player and bots |

### Proto8 foundation builds, 2026-12-25 → 2026-12-26 early

| Area | Change |
|---|---|
| Projectile bodies | Damage/knockback/FX only when the projectile body actually hits the surface; no pre-launch estimation |
| Manual turrets | Player guns manual; every in-arc turret fires; no auto-shoot |
| Collision | Planet/asteroid swept collision, impulse, restitution, crash flash/explosion, worker same-time substeps |
| Momentum | Gravity accumulation with inertia, recoil opposite exact shot, smooth knockback |
| Rocket spike | Rocket launch needs Battery + stored charge spike (later 600mAs + 30m + 15g) |
| Battery | Capacity 5000mAs per Battery (OVERRIDE, vanilla 1500) |
| Dead state | Dead player economy/guns/thrust frozen; leaderboard excludes dead; 8 bots |
| Earth flicker | Own-Earth missing/flicker root-caused and fixed; user-confirmed fixed 2026-12-26 |
| Respawn | Slots `5+round((death-5)/3)`, retained mass formula, unlocks at death 10/13 slots |
| Upgrades | Upgrade job costs 4.5× minerals / 1.5× gas, converts all placed; building upgraded tier costs base price |

## Proto7 — collector balance

- Collector profitable only in the unstable near-sun zone; exponential falloff.
- Fuel drain/capacity scale with planet mass (30:00 endurance at every size;
  superseded in proto8 by 30→60 min capacity by slots).
- Massive asteroid art locked to body rotation.

## Proto6 — gravity, turrets, impact, inertia

- Turret barrels rotate to aim with a firing arc from the slot normal; bullets
  spawn at muzzle; outside arc = no fire.
- Bullet surface impact with mass-scaled momentum and recoil.
- Thruster spool and mass inertia.

## Proto5 — balance, gravity, bots

- Bot battle AI: fight/truce/flee by strength, turret arc, aim lead.
- Massive asteroids with HP, large drops, weapon bonus damage.
- Upgrade job cost experiments (later settled at 4.5×/1.5× in proto8).

## Proto4 — research zones and safe respawn

- Sun radius 525 hidden outside field of view; trajectory visible outside FOV.
- Research/build cards with divided icon/text zones, icon dominant.
- Safe respawn lanes with tangential circular velocity.

## Proto1–3 — first remake, multiplayer, audits

- Original `client.exe` received 2026-12-25; runs on Muse VM Wine/Xvfb.
- Decompilation passes extracted gravity, spawn, building/research tables,
  converter rates, camera zoom, drop totals (about 88% of target constants).
- First browser remake: gravity/orbit/trajectory/fog/build/research/slots/
  timers/physics/recoil in m28 flat-polygon style.
- Cloudflare Pages website + Worker rooms API; later Durable Object WebSockets
  with hibernation, identity/session restore, server bots and score.
- Gemini audit rounds: connection/auth/validator/SQLite/logs, identity races,
  termination, protocol incompatibility handling, deploy workflow.
- Single-source rule established 2026-12-25 after website/Muse fork defects:
  GitHub repo is the only codebase; website is the benchmark; Muse artifact is
  an iframe wrapper.

## Next: Beta 1 (preparation, not implemented)

- Arena: full 8-planet solar system, Earth orbit reserved for spawns,
  Uranus/Neptune genuinely far, fuel navigation, satellite/observatory planet
  discovery.
- Solar Conquest: two solar systems, two teams, capture the opponent system;
  defenders force attackers into their own star.
- Protocol bump to 9 when Beta 1 ships.

Design: [`docs/BETA1_DESIGN.md`](docs/BETA1_DESIGN.md).

## Appendix: full commit history

Every commit in the repository, oldest first. Commit subjects are the raw
working log; the milestone sections above are the readable history.

| Commit | Date | Subject |
|---|---|---|
| `f58fbc6` | 2026-12-25 21:02 HKT | Initial commit |
| `2f5ef7e` | 2026-12-25 21:02 HKT | planetar.io replica: single source (client + worker, Gemini fixes) |
| `12c13cb` | 2026-12-25 21:16 HKT | planetar.io-remake: Gemini box-model patch, centred words, Muse visuals |
| `9e52f3e` | 2026-12-25 21:17 HKT | planetar.io-remake: compact demolish/upgrade, no distorted layout |
| `a67104d` | 2026-12-25 21:17 HKT | planetar.io-remake: vanilla upgrade panel, drag demolish refund quarter |
| `94c2c4c` | 2026-12-25 21:18 HKT | planetar.io-remake: upgrade types only, not per-slot |
| `508e039` | 2026-12-25 21:18 HKT | planetar.io-remake: vanilla extractor drill, choose-upgrade panel |
| `e40f99a` | 2026-12-25 21:18 HKT | planetar.io-remake: research lab iron mesh dome, turbine kept |
| `c804d3b` | 2026-12-25 21:20 HKT | m28 extractor, thruster 92x42 specificity, green planet segmented rim, smaller asteroids |
| `b32ed56` | 2026-12-25 21:24 HKT | unify pass: category-colour cards, segmented earth rim, feathered belt, uniform spacing, unclipped selection stroke |
| `3a55647` | 2026-12-25 21:26 HKT | room UI: show create join copy share link URL persist |
| `87d39c1` | 2026-12-25 21:28 HKT | simple polygonish m28 building sprites, longer trajectory dashes |
| `2e3ea04` | 2026-12-25 21:29 HKT | gap between category and build cards for selection outline |
| `c18ff15` | 2026-12-25 21:31 HKT | fix black world duplicate poly, m28 shade strokes, stable asteroid rotation |
| `e360ab2` | 2026-12-25 21:38 HKT | symmetrical smooth m28 buildings, vanilla trajectory dashes, circular fog, main menu modes arena/solo/room, layout safe area |
| `f46889a` | 2026-12-25 21:39 HKT | UI stroke audit: thick menu/category buttons, no near-black borders |
| `6458ff2` | 2026-12-25 21:40 HKT | building animations, research tree orthogonal reroute, UI scaling, sticky tabs |
| `90f35e5` | 2026-12-25 21:42 HKT | upgrade sprite fit, m28 stroke gain 0.81 measured, build panel transparent |
| `c27ad52` | 2026-12-25 21:46 HKT | grey polygon m28 buildings: hollow lab frame, refined extractor drill, observed converter ring and condenser wedge |
| `7399cee` | 2026-12-25 21:48 HKT | background tab heartbeat: worker timer sim+sync hidden, server extrapolation |
| `734dfbb` | 2026-12-25 21:50 HKT | reload rejoin restore: persistent playerId per room, session replace, server-authoritative state and host bots |
| `075f3ee` | 2026-12-25 21:54 HKT | simple vanilla polygon buildings: ball turret, pole+3 blade turbine, hollow lab, extractor holding strand |
| `6009017` | 2026-12-25 21:56 HKT | tab identity: reload restores same player, new tab distinct Commander 2 no takeover |
| `45762fd` | 2026-12-25 21:57 HKT | vanilla flat polygon redesign b1-b20 and square sharp UI corners |
| `2ee1b7c` | 2026-12-25 22:01 HKT | sprite fixes: extractor strand, turret barrels, laser housing, curved magnet, battery tank |
| `7cba280` | 2026-12-25 22:03 HKT | solar navy grid double-foot; collector strand ball + animated orange beam to sun |
| `063beaa` | 2026-12-25 14:05 HKT | sprites: rocket red triangle head, ultra extractor metal stand wider drill, turbine 4/5 blades |
| `d740155` | 2026-12-25 14:10 HKT | sprite fix4: turret dark base visible, battery dynamic, satellite navy panels, solar full base, collector trapezoid, magnet thick strand, thruster orange, turbine leaf blades |
| `eeabfde` | 2026-12-25 14:11 HKT | sprite fix5: magnet rounded longer heads, turbine big leaf same colour thin stand, turret base continuous ball |
| `8f46a43` | 2026-12-25 14:13 HKT | sprite fix6: turbine leaves vanilla proportion, turret ball+barrel only same colour |
| `cfb9f97` | 2026-12-25 14:15 HKT | sprite fix7: quantum purple lightning, magnet heads cover corners, shorter turret barrels |
| `5d520e5` | 2026-12-25 14:17 HKT | sprite fix8: balanced turbine leaves, magnet heads cover legs, shorter turret barrels |
| `747b833` | 2026-12-25 14:19 HKT | sprite fix9: turret barrel roots deep into ball, continuous |
| `8c3e38b` | 2026-12-25 14:22 HKT | rounded buttons/bars, empty-slot frame only, grounded buildings |
| `5454847` | 2026-12-25 14:26 HKT | sprite fix10: turret dark base restored, vibrant converter lightning, even lab grid |
| `66a528f` | 2026-12-25 14:29 HKT | multiplayer sync authoritative: server names/bots/score, idle extrapolation, resilient sync |
| `3e6652f` | 2026-12-25 14:32 HKT | connection audit fixes: name escape/sanitize, damage clamp, leave beacon, realtime board |
| `a67d6f5` | 2026-12-25 14:36 HKT | scale audit: earth R50 grows with mass, buildings under earth, cannon junction stroke |
| `a5afd66` | 2026-12-25 14:39 HKT | boundary strokes: converter ring/base, turret barrel/ball/base, quantum purple aura match |
| `3e0845c` | 2026-12-25 14:45 HKT | gemini phase1: auth token, validator, logs, sqlite, clean join, turret redraw |
| `b8775a8` | 2026-12-25 14:50 HKT | turret/converter fix: shorter barrels, continuous ball stroke, laser emitter restored, converter ring/base boundary |
| `58cc8bf` | 2026-12-25 14:53 HKT | turbine/turret/converter fix2: symmetrical teardrop blades, ball stroke matches barrel shade, converter base overlaps ring |
| `d10b68e` | 2026-12-25 14:59 HKT | connection termination: no stale name suffix, converter ring above base uniform grey stroke |
| `73ec960` | 2026-12-25 15:03 HKT | gemini audit2 + websocket hibernation: solo be fix, alarm cache, claim race, no hijack, reset gate, bot smoothing |
| `0d1ecc9` | 2026-12-25 15:08 HKT | audit3 phase1b + leaf turbines, satellite station/logic, observatory sway/vision |
| `d9eea24` | 2026-12-25 15:11 HKT | phase1b audit3 gaps: proto426 banner halt auth-window wakeAge watermark joinedAt ranges deploy workflow |
| `afadac7` | 2026-12-25 15:13 HKT | strip ?room from address bar so refresh after room lands on menu |
| `e2bdb33` | 2026-12-25 15:17 HKT | connect timeouts anti-infinite-connecting + big sun/map scale |
| `ea9cd4a` | 2026-12-25 15:21 HKT | audit4 part1: SESSION_ID P0 + identity/idle/termination diff |
| `0d0cb11` | 2026-12-25 15:21 HKT | slot select/recycle, leaderboard stroke, research cards, upgrade arrow/reason/path |
| `f811978` | 2026-12-25 15:22 HKT | Merge branch 'audit4-part1' |
| `eee994f` | 2026-12-25 15:25 HKT | vanilla upgrade choosing, research no descriptions all visible, turbine L2 angle, two-line build names |
| `09552cb` | 2026-12-25 15:30 HKT | converter base grounding, compact upgrade, leaderboard full name, drag move/swap |
| `7919f9d` | 2026-12-25 15:34 HKT | upgrade icon costs, left scroll, super gate, energy %, drill animation, red insufficient costs |
| `e12c59d` | 2026-12-25 15:41 HKT | trajectory decompile form ejection/sun death, thruster panel contained light red, no text selection, drone icons |
| `9b88cdd` | 2026-12-25 15:45 HKT | earth flicker fix (no own-planet alpha interp, centred camera, drag DOM once), thruster short flat two-layer trapezoid outward proportional flame |
| `742d100` | 2026-12-25 15:48 HKT | upgrade card layout: icon up, consistent 10px two-line titles, centred positioning |
| `c9c0ab1` | 2026-12-25 15:51 HKT | converter bar text centred, upgrade timer inside panel, arrow blue fill progress |
| `1a413e3` | 2026-12-25 15:54 HKT | quantum choose card icon/costs, no building health (vanilla), cancel research no refund, thruster panel button colour |
| `fb07cdb` | 2026-12-25 15:57 HKT | stronger thrust, nonblocking update pill, idle tab stays in arena |
| `45cf5e3` | 2026-12-25 16:00 HKT | card harmony natural text, earth flicker interp+device-pixel camera, thruster panel reset, far-sun parity |
| `bf4dc14` | 2026-12-25 16:03 HKT | bot name variety, upgrade msg inside panel, cache-bust reload banner, un-swallow death check |
| `1e280f4` | 2026-12-25 16:16 HKT | flicker root fixes, collision physics, one-cycle trajectory, sun 2.5x, death screen |
| `cd13ba0` | 2026-12-25 16:19 HKT | spawn annulus lanes with separation scoring |
| `1df7122` | 2026-12-25 16:21 HKT | gemini audit: bot tech break, extrapolated death, idle eviction, proto3, CI gate |
| `a91ddfd` | 2026-12-25 16:22 HKT | own-body blank guards, simplify extractor and drones |
| `6b927d0` | 2026-12-26 00:26 HKT | rrot hit testing and 1024 planet texture |
| `fbf178d` | 2026-12-25 16:32 HKT | perf: chunked trajectory strokes, revert planet1024, trim atlas |
| `0aa7331` | 2026-12-25 16:40 HKT | direct vector planet disc, no offscreen drawImage |
| `5f6833c` | 2026-12-25 16:43 HKT | isolate extractor effects, no globalAlpha, disc state reset |
| `0026ba4` | 2026-12-25 16:46 HKT | card icon/text zones centred |
| `1aea0c8` | 2026-12-25 16:49 HKT | persist upgrade job server-side across refresh |
| `dce2f0f` | 2026-12-25 16:54 HKT | sun525 gravity profile, fog/trajectory split, asteroid momentum, respawn guard |
| `fb3fce3` | 2026-12-25 16:56 HKT | research card icon/text zones |
| `28acb87` | 2026-12-25 17:12 HKT | balance upgrades gravity massive asteroids bot battle respawn slots12 |
| `879df69` | 2026-12-25 17:18 HKT | turret aim arc muzzle bullet collision massive facets |
| `b8b669a` | 2026-12-25 17:20 HKT | impact fx surface normal shield ripple projectile momentum |
| `3ba7892` | 2026-12-25 17:22 HKT | thruster spool inertia mass-scaled momentum collision |
| `b89e94b` | 2026-12-25 17:22 HKT | collector falloff hard cutoff 2200 beam range bot use |
| `6ab8245` | 2026-12-25 17:23 HKT | gravity buff proto6 thrust collector rebalance |
| `6cec042` | 2026-12-26 01:25 HKT | collector balance unstable zone mass fuel proto7 |
| `f4a567c` | 2026-12-26 01:27 HKT | massive asteroid art locked to body rotation |
| `296e3a9` | 2026-12-25 17:32 HKT | PREPARE bullet hitboxes impact anchor momentum nerf (deploy freeze) |
| `a91eafd` | 2026-12-25 17:38 HKT | PREPARE planet contact separation, converter aura centre, upgrade-job-only cost, single turret aim owner (deploy freeze) |
| `7192327` | 2026-12-25 17:38 HKT | PREPARE thruster burns gas instead of minerals (deploy freeze) |
| `6d3baeb` | 2026-12-25 17:43 HKT | PREPARE steeper exponential gravity loosened collector fuel (deploy freeze) |
| `8403ade` | 2026-12-25 17:46 HKT | PREPARE death screen icon rows, nerfed respawn retention (deploy freeze) |
| `3baaee3` | 2026-12-25 17:46 HKT | PREPARE fixed respawn mass-threshold tech unlocks (deploy freeze) |
| `d9ec3fa` | 2026-12-25 17:47 HKT | PREPARE max slots 15 respawn slot formula (deploy freeze) |
| `980f471` | 2026-12-25 17:49 HKT | PREPARE respawn unlock slots 10/13 death15 respawn9 (deploy freeze) |
| `f7795ba` | 2026-12-26 01:50 HKT | proto8 held batch deploy |
| `5d5b4d4` | 2026-12-26 01:51 HKT | leaderboard refresh on death |
| `f99016c` | 2026-12-25 17:54 HKT | upgrade panel proportional scaling left text zone |
| `c396be5` | 2026-12-26 01:54 HKT | panel scale proto8 |
| `d026a75` | 2026-12-25 17:56 HKT | bot retarget hittable, impact FX same frame, upgrade costs 4.5x/1.5x |
| `466208b` | 2026-12-26 01:56 HKT | retarget impact upgrade costs proto8 |
| `797a41b` | 2026-12-25 17:59 HKT | bot AI gun thruster collect upgrade tech |
| `578f7d1` | 2026-12-26 01:59 HKT | proto8 final bot brain docs |
| `655af74` | 2026-12-25 18:02 HKT | PREPARE massive asteroid art stable seed no bubbling (held) |
| `c0665db` | 2026-12-25 18:03 HKT | PREPARE revert left upgrade boxes 80 square text centred (held) |
| `27dc591` | 2026-12-26 02:03 HKT | proto8 asteroid box |
| `23b019e` | 2026-12-25 18:05 HKT | unified card scaling system |
| `32996dd` | 2026-12-25 18:05 HKT | white highlight selected build card |
| `4f735a3` | 2026-12-26 02:05 HKT | proto8 cards highlight |
| `39e58aa` | 2026-12-25 18:07 HKT | fix left upgrade card square proportional border |
| `7b36e19` | 2026-12-26 02:07 HKT | proto8 cards2 square stroke |
| `bd27cb5` | 2026-12-25 18:13 HKT | hide recycle overlay while panel open |
| `6b77dc9` | 2026-12-26 02:13 HKT | proto8 overlay |
| `65b2874` | 2026-12-25 18:15 HKT | square build cards thin selected ring |
| `e83694b` | 2026-12-26 02:15 HKT | proto8 square |
| `6c92acf` | 2026-12-25 18:18 HKT | collector close-only strong beam scales gain |
| `deb145c` | 2026-12-26 02:18 HKT | proto8 collector |
| `dd4726a` | 2026-12-25 18:20 HKT | redesign geo shield observatory bot sun leash phantom recoil |
| `b87ed61` | 2026-12-26 02:20 HKT | proto8 redesign bot sun |
| `82a77a7` | 2026-12-25 18:22 HKT | concise wider death screen |
| `cde36fe` | 2026-12-26 02:22 HKT | proto8 death concise |
| `991b67e` | 2026-12-25 18:24 HKT | collector balance 1 slow 2 close 3 regain earth death icons |
| `edf7d92` | 2026-12-25 18:24 HKT | collector practical start 2 balance less close |
| `f867c15` | 2026-12-26 02:24 HKT | proto8 collector2 |
| `ed9b118` | 2026-12-25 18:32 HKT | fix selection panel gating initial state |
| `e5bbd66` | 2026-12-26 02:32 HKT | proto8 selection |
| `7bb94da` | 2026-12-25 18:37 HKT | fix collector beam eff swallowed by comment killing planet draw |
| `ce004a3` | 2026-12-26 02:38 HKT | proto8 collectorbug |
| `3b36c16` | 2026-12-25 18:40 HKT | buff collector gain ~2x close, steeper falloff |
| `80b158a` | 2026-12-25 18:40 HKT | sun true circle radius525 clipped vision |
| `9ae690a` | 2026-12-26 02:40 HKT | proto8 suncollector |
| `3cc17e8` | 2026-12-25 18:42 HKT | close gravity drag collector balance |
| `f36bc9f` | 2026-12-25 18:42 HKT | capacity battery icon hud spacing |
| `f50eddf` | 2026-12-25 18:43 HKT | sun surface touch death exact radius |
| `24c0956` | 2026-12-26 02:43 HKT | proto8 balance |
| `b39df2a` | 2026-12-25 18:45 HKT | steeper exponential gravity collector buff |
| `e3e7eb3` | 2026-12-26 02:46 HKT | proto8 exp |
| `77fed15` | 2026-12-25 18:49 HKT | buff magnet range pull |
| `cfe046f` | 2026-12-26 02:49 HKT | proto8 magnet |
| `3a68717` | 2026-12-25 18:51 HKT | increase free mineral gas spawnrate maintain counts |
| `6fab230` | 2026-12-26 02:51 HKT | proto8 spawn |
| `6acff06` | 2026-12-25 18:55 HKT | loosen collector wider safer range |
| `f7cb22d` | 2026-12-26 02:55 HKT | proto8 collector3 |
| `732aa97` | 2026-12-25 19:00 HKT | slight collector buff +18% |
| `8c1c892` | 2026-12-26 03:00 HKT | proto8 collector4 |
| `1d6c4b9` | 2026-12-25 19:01 HKT | capacity icon segmented equal resource spacing |
| `8cadc8d` | 2026-12-25 19:02 HKT | surface-only bullet hits, delayed bot projectile arrival, smooth knockback |
| `99af74a` | 2026-12-26 03:02 HKT | proto8 knockback |
| `49cbc4c` | 2026-12-25 19:05 HKT | bot self-recoil exact arc gate, no phantom |
| `a11cefd` | 2026-12-26 03:05 HKT | proto8 recoil |
| `daaebf9` | 2026-12-25 19:11 HKT | slight gravity nerf collector buff |
| `5f8c86e` | 2026-12-25 19:11 HKT | massive asteroids substantially larger |
| `d4058b9` | 2026-12-26 03:11 HKT | proto8 smooth |
| `bf7ae51` | 2026-12-25 19:13 HKT | respawn unlocks buff mass gas thruster collector |
| `6349872` | 2026-12-26 03:13 HKT | proto8 respawn |
| `6c08160` | 2026-12-25 19:15 HKT | momentum inertia slower accumulation g unchanged |
| `29311e6` | 2026-12-26 03:15 HKT | proto8 inertia |
| `fbfecc7` | 2026-12-25 19:17 HKT | trajectory ghost-continue through sun, contrast over disc |
| `52a525e` | 2026-12-26 03:18 HKT | proto8 traj |
| `8646a54` | 2026-12-25 19:19 HKT | escape favored gravity inertia thruster full |
| `2001b8e` | 2026-12-26 03:19 HKT | proto8 escape |
| `100e63c` | 2026-12-25 19:24 HKT | arc target drop, exact barrel recoil, thruster facing, idle sway, proportional shake |
| `c7aa41c` | 2026-12-26 03:24 HKT | proto8 arc |
| `b742c74` | 2026-12-25 19:25 HKT | geothermal health scaling, heal audit keep 6 |
| `8664427` | 2026-12-26 03:25 HKT | proto8 geo |
| `d48db06` | 2026-12-25 19:26 HKT | battery capacity 5000 |
| `87432b2` | 2026-12-26 03:26 HKT | proto8 battery |
| `cc275bc` | 2026-12-25 19:27 HKT | capacity icon same as battery sprite |
| `4aff867` | 2026-12-26 03:27 HKT | proto8 capicon |
| `8a40f94` | 2026-12-25 19:32 HKT | rocket battery spike charge |
| `fe7f861` | 2026-12-26 03:32 HKT | proto8 rocket |
| `33096c4` | 2026-12-25 19:36 HKT | planet collision swept deep entry-side, worker same-time substeps |
| `d371139` | 2026-12-25 19:37 HKT | upgrade right panel thicker proportional strokes |
| `a748206` | 2026-12-26 03:37 HKT | proto8 collide |
| `9598962` | 2026-12-25 19:39 HKT | planet bump softened sqrt mass dv cap smooth sunward, worker bot integration restored |
| `38e2d42` | 2026-12-25 19:40 HKT | bot twitch snapshot preserve render state nav slew hysteresis |
| `36e6552` | 2026-12-25 19:40 HKT | far damage smoothstep ramp per-frame hp bar |
| `c850532` | 2026-12-25 19:41 HKT | buildings no hitbox/hp audit, remove vestigial bldHp |
| `cc53323` | 2026-12-26 03:41 HKT | proto8 stable |
| `c526f92` | 2026-12-25 19:46 HKT | collision actually runs: un-swallow client loop/worker null-return/asteroid friction, crash explode + white flash, impulse cancels closing |
| `18b2b45` | 2026-12-26 03:46 HKT | proto8 crash |
| `6c1e563` | 2026-12-25 19:53 HKT | projectile bodies actual-hit damage, manual dual turrets, bot hp authority, white flash |
| `44f8851` | 2026-12-26 03:53 HKT | proto8 bullet |
| `fb7b229` | 2026-12-25 19:59 HKT | hp0 death heal-resurrect fix, snapshot shot queue enemy projectile bodies tracer |
| `f8c2216` | 2026-12-26 03:59 HKT | proto8 hp0 |
| `d7542f8` | 2026-12-25 20:01 HKT | dead stop economy phys fuel leaderboard |
| `dd353ce` | 2026-12-25 20:02 HKT | 8 bots arena and solo |
| `8ad2a4b` | 2026-12-26 04:02 HKT | proto8 bots8 |
| `401bc97` | 2026-12-26 12:31 HKT | proto8 emergency thruster overdrive collector1750 |
| `22940e9` | 2026-12-26 12:34 HKT | proto8 bot name suffix |
| `8cec3d7` | 2026-12-26 12:38 HKT | proto8 turret muzzle actual slot position |
| `eee9250` | 2026-12-26 12:44 HKT | proto8 fog cull bullets rockets laser effects, trajectory close gap |
| `12871ca` | 2026-12-26 12:50 HKT | proto8 bullet world size zoom scaling |
| `e4e2481` | 2026-12-26 12:50 HKT | proto8 trajectory full closure no chord kink |
| `0208c88` | 2026-12-26 12:52 HKT | proto8 vanilla mass scale spawn 15626 converter 320 |
| `7fd4fc2` | 2026-12-26 13:07 HKT | proto8 thruster earth spin smooth slow |
| `31020b7` | 2026-12-26 13:15 HKT | proto8 bullets from calculated barrel mouths twin alternate |
| `4b3af63` | 2026-12-26 13:20 HKT | proto8 barrel facing calculated mouth to clicked target |
| `b660404` | 2026-12-26 13:22 HKT | proto8 peaceful sun bots and global collector buff v2 |
| `73a1cd9` | 2026-12-26 13:25 HKT | proto8 energy HUD rounded integer |
| `a4ffb59` | 2026-12-26 13:27 HKT | proto8 capacity HUD shorter no label |
| `e5f2282` | 2026-12-26 13:30 HKT | proto8 muzzle flash traces barrel mouth sun crash fx others |
| `a83c936` | 2026-12-26 13:32 HKT | proto8 hp predicted ceiling no flicker collector buff2 |
| `4eda112` | 2026-12-26 13:33 HKT | proto8 geothermal slot21 sanitizer fix hp ceiling harden |
| `10fc99f` | 2026-12-26 13:38 HKT | proto8 collector buff3 rate over range thruster info one line |
| `dd403f5` | 2026-12-26 13:41 HKT | proto8 bot kill rate buckets legit dps death fx |
| `a3fa417` | 2026-12-26 13:43 HKT | proto8 player hp 1500 bots 1000 |
| `36dfd80` | 2026-12-26 13:45 HKT | proto8 barrel sway from last in-arc angle |
| `8f61f51` | 2026-12-26 13:46 HKT | proto8 hp cap 1000 consistent weapon damage nerf sway |
| `b00ecc7` | 2026-12-26 13:47 HKT | proto8 emergency spike drain 125 per thruster |
| `3f64c1a` | 2026-12-26 13:48 HKT | proto8 respawn direct no reload dead restore guard |
| `4d65c60` | 2026-12-26 13:49 HKT | proto8 weapon nerf2 machine separate multi attacker |
| `db9e0c3` | 2026-12-26 13:51 HKT | proto8 bot player same damage machine 10 laser continuous tick |
| `99cf6c2` | 2026-12-26 13:52 HKT | proto8 rocket damage 80 |
| `abcfa47` | 2026-12-26 13:53 HKT | proto8 rocket homing predictive owner avoid |
| `9478547` | 2026-12-26 13:57 HKT | proto8 equal weapons laser5 tick01 kinetic02 machine12 rate012 |
| `7b7355f` | 2026-12-26 13:58 HKT | proto8 bot per slot turrets equal player |
| `cbbbfa5` | 2026-12-26 14:00 HKT | proto8 rocket100 hp cap 1000 to 1250 by slots |
| `b9a3137` | 2026-12-26 14:01 HKT | proto8 laser pierces light asteroids blocked large |
| `3310e66` | 2026-12-26 14:02 HKT | proto8 entity mass laser block rocket splash decay |
| `d51919c` | 2026-12-26 14:04 HKT | proto8 asteroid mass same density scale planet |
| `db8e87f` | 2026-12-26 14:05 HKT | proto8 entity mass scale spawn earth 25 |
| `1b8b3c2` | 2026-12-26 14:05 HKT | proto8 massive asteroid radius cap spawn earth |
| `c279c06` | 2026-12-26 14:09 HKT | proto8 density mass laser block 25 splash 50 |
| `de10a80` | 2026-12-26 14:11 HKT | proto8 converter heal 12 quantum 18 asteroid density |
| `369c996` | 2026-12-26 14:12 HKT | proto8 massive asteroid density slightly above normal |
| `adfcf2a` | 2026-12-26 14:13 HKT | proto8 laser pierce block fx rocket explosion |
| `2bebe42` | 2026-12-26 14:14 HKT | proto8 satellite launch beacon muzzle animation |
| `851961d` | 2026-12-26 14:15 HKT | proto8 geothermal zero at 20 percent hp |
| `fc002ef` | 2026-12-26 14:20 HKT | proto8 asteroid density1 blue laser shield20 heal15-22 |
| `5626b8b` | 2026-12-26 14:21 HKT | proto8 shield block25 mineral upkeep |
| `fa55c32` | 2026-12-26 14:22 HKT | proto8 shield upkeep point2 mineral |
| `b8164c4` | 2026-12-26 14:22 HKT | proto8 shield upkeep 4 mineral per sec |
| `3ca7c16` | 2026-12-26 14:25 HKT | proto8 thinner laser vanilla |
| `5f1b7cb` | 2026-12-26 14:30 HKT | proto8 production costs drones laser gas shield parity |
| `25bf849` | 2026-12-26 14:36 HKT | proto8 rocket gas lower spike shield hysteresis |
| `061b783` | 2026-12-26 14:39 HKT | proto8 fuel capacity 30 to 60 minutes by slots |

## 2026-12-26 beta1-sandbox1
- Sandbox mode (password-gated, local): 20 bots, player+bots max mass/15 slots, all 19 researches unlocked, 99,999 minerals/gas, all planets discovered.
- Achievements (8) + play records (games/deaths/best score/longest survival) in localStorage; Records button in lobby.
- How to play help panel in lobby explaining buildings/research/mechanics.
- Satellite launch: emerges from launcher gate, close spin-orbit, leaves on tangent at non-overlapping angle; satellites persist server-side across refresh.
- Fix: star-hash inline comment swallowed trajCache/boardCd/effects/addBurst (Connecting bug); syntax check now mandatory per deploy.

## 2026-12-26 beta1-scale3 (help/drones/scale)
- Lobby 4 equal-width rows: Play / Singleplayer+Room / Sandbox / How to play+Records.
- Help/Records popup: sidebar sections Basics/Buildings/Research/Combat/Exploration/Records, tables with building/research icons, Close pinned bottom red.
- Factory icons show real hexagon drone; fighter drones planets-only, mining drones red bullets (no beam), damped homing movement, slower orbits; satellite spin-orbit 0.45 rad/s.
- Build cards 4 per row, cost top / energy above name, no icon overlap. Trajectory dash scales at zoom-out, red only on sun crash.
- Sandbox planet draw fixed (sandbox mode was excluded from planet rendering); belt canvas square clipping fixed.
- World scale: Sun r1400; Mercury 2800/r260, Venus 4000/r340, Earth spawn 5600-7200, Mars 9000/r300, belt 11000 w1600, Jupiter 15000/r900, Saturn 22000/r800, Uranus 30000/r620, Neptune 40000/r600, boundary 50000.
