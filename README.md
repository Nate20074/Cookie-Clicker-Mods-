# Cookie-Clicker-Mods-

Working on Cookie Clicker Mods for the browser version.

## Cosmic Bakery Mod

A Cookie Clicker mod that adds **3 new space-themed buildings**, **12 new upgrades**, **8 new achievements**, and a **Cosmic Events** system to the game.

### Features

#### New Buildings (3)

| Building | Description | Base Price |
|---|---|---|
| Cookie Nebula | Condenses interstellar cookie dough from vast cosmic clouds. | ~71 quintillion |
| Galactic Bakery | A bakery the size of a galaxy, baking cookies from pure starlight. | ~85 sextillion |
| Reality Oven | Bakes cookies by rewriting the fundamental constants of reality. | ~100 septillion |

#### New Upgrades (12)

**Building Doublers** — each one doubles the output of a specific building:

| Upgrade | Building Boosted | Price |
|---|---|---|
| Quantum Ovens | Grandma | ~100 billion |
| Dark Matter Fertilizer | Farm | ~1 trillion |
| Neutron Star Drill Bits | Mine | ~10 trillion |
| Antimatter Assembly Lines | Factory | ~100 trillion |
| Wormhole Delivery Network | Shipment | ~1 quadrillion |
| Cosmic Compiler | Alchemy Lab | ~9 quadrillion |

**Global Multipliers** — boost all cookie production:

| Upgrade | Bonus | Price |
|---|---|---|
| Stellar Frosting | +10% CPS | ~9 trillion |
| Hyperdimensional Sprinkles | +15% CPS | ~900 trillion |
| Singularity Sugar | +25% CPS | ~9 quadrillion |

**Click Power** — make each click more powerful:

| Upgrade | Bonus | Price |
|---|---|---|
| Cookie Nebula Clicking | +5% of CPS per click | ~9 trillion |
| Temporal Click Surge | +10% of CPS per click | ~9 quadrillion |

**Cosmic Event Enhancer:**

| Upgrade | Effect | Price |
|---|---|---|
| Cosmic Event Amplifier | Events give 3x instead of 2x, happen 50% more often | ~900 trillion |

#### New Achievements (8)

| Achievement | Condition |
|---|---|
| Cosmic Baker | Bake 1 trillion cookies in one ascension |
| Interdimensional Mogul | Own 500 buildings |
| Click Singularity | Click the big cookie 10,000 times |
| Cookie Multiverse | Reach 1 billion CPS |
| Stardust Collector | Trigger 10 Cosmic Events |
| Galactic Overlord | Reach 1 trillion CPS |
| Event Horizon | Trigger 50 Cosmic Events |
| The Final Cookie | Bake 1 sextillion cookies in one ascension |

#### Cosmic Events

Every **5-10 minutes**, a Cosmic Event triggers that **doubles** (or triples with the Cosmic Event Amplifier upgrade) your CPS for **30-60 seconds**. A notification pops up when an event starts and ends.

### Installation (Browser Version)

1. Open [Cookie Clicker](https://orteil.dashnet.org/cookieclicker/) in your browser.
2. Press **F12** to open the developer console.
3. Paste the following and press **Enter**:

```javascript
Game.LoadMod('https://nate20074.github.io/Cookie-Clicker-Mods-/cosmic-bakery.js');
```

> **Note:** For the URL to work, GitHub Pages must be enabled for this repo. Alternatively, you can copy-paste the entire contents of `cosmic-bakery.js` directly into the console.

### Compatibility

- Works with the **browser version** of Cookie Clicker at [orteil.dashnet.org/cookieclicker](https://orteil.dashnet.org/cookieclicker/).
- Uses `Game.registerMod` for proper mod registration.
- Save/load compatible — your Cosmic Event count persists across saves.
