/**
 * Cosmic Bakery Mod for Cookie Clicker
 * =====================================
 * Adds new buildings, upgrades, achievements, and cosmic events to Cookie Clicker.
 *
 * Features:
 *   - 3 new space-themed buildings with unique CPS mechanics
 *   - 12 new upgrades that boost buildings, clicking, and overall CPS
 *   - 8 new achievements with unique unlock conditions
 *   - Cosmic Events: periodic bonus cookie bursts
 *   - Fully compatible with save/load system
 *
 * Installation:
 *   Open Cookie Clicker in your browser, press F12 to open the console, and paste:
 *     Game.LoadMod('https://nate20074.github.io/Cookie-Clicker-Mods-/cosmic-bakery.js');
 *
 * Author: Nate20074
 */

Game.registerMod('CosmicBakery', {

  /*==========================================================================
   * INIT — called once when the mod loads
   *========================================================================*/
  init: function () {
    var mod = this;

    // ── Mod State ──────────────────────────────────────────────────────────
    mod.cosmicEventTimer  = 0;            // ticks until next cosmic event
    mod.cosmicEventActive = false;        // is a cosmic event happening now?
    mod.cosmicEventEnd    = 0;            // tick when event ends
    mod.cosmicMultiplier  = 1;            // current event multiplier
    mod.totalCosmicEvents = 0;            // lifetime cosmic events triggered

    mod.resetCosmicTimer = function () {
      // next event fires in 5–10 minutes (at 30 fps logic ticks)
      mod.cosmicEventTimer = Math.floor((300 + Math.random() * 300) * Game.fps);
    };
    mod.resetCosmicTimer();

    // ── Helper: quick-create an upgrade ─────────────────────────────────
    function addUpgrade(name, desc, price, icon, buyFunc) {
      var up = new Game.Upgrade(name, desc, price, icon);
      if (buyFunc) up.buyFunction = buyFunc;
      up.order = 40000 + Game.UpgradesN; // keep them grouped at the end
      return up;
    }

    // ── Helper: quick-create an achievement ─────────────────────────────
    function addAchievement(name, desc, icon) {
      var ach = new Game.Achievement(name, desc, icon);
      ach.order = 40000 + Game.AchievementsN;
      // Set ddesc so the tooltip renders the description correctly.
      // Cookie Clicker's LocalizeUpgradesAndAchievs sets ddesc for vanilla
      // items but doesn't re-run for mod-added achievements.
      var plainDesc = desc.replace(/<q>.*/, '');
      var quoteMatch = desc.match(/<q>(.*?)<\/q>/i);
      ach.ddesc = plainDesc;
      if (quoteMatch) ach.ddesc += '<q>' + quoteMatch[1] + '</q>';
      return ach;
    }

    // ====================================================================
    //  NEW BUILDINGS  (3 space-themed buildings)
    // ====================================================================

    // --- Cookie Nebula ---------------------------------------------------
    new Game.Object(
      'Cookie nebula',
      'cookie nebula|cookie nebulae|condensed|' +
        '[X] more light-year|[X] more light-years',
      'Condenses interstellar cookie dough from vast cosmic clouds.',
      21,  // icon row (Idleverse-area icon)
      21,  // icon column
      {base: 'prism', xV: 8, yV: 8, w: 64, rows: 1, x: 0, y: 0},
      7.1e19,  // base price (~71 quintillion)
      function (me) {
        var mult = 1;
        mult *= Game.GetTieredCpsMult(me);
        mult *= Game.magicCpS(me.name);
        return me.baseCps * mult;
      },
      function () {
        Game.UnlockTiered(this);
      }
    );
    Game.last.locked = 0; // unlock immediately so players can see it

    // --- Galactic Bakery -------------------------------------------------
    new Game.Object(
      'Galactic bakery',
      'galactic bakery|galactic bakeries|baked cosmically|' +
        '[X] more galaxy|[X] more galaxies',
      'A bakery the size of a galaxy, baking cookies from pure starlight.',
      22,
      22,
      {base: 'chancemaker', xV: 8, yV: 8, w: 64, rows: 1, x: 0, y: 0},
      8.5e22, // base price (~85 sextillion)
      function (me) {
        var mult = 1;
        mult *= Game.GetTieredCpsMult(me);
        mult *= Game.magicCpS(me.name);
        return me.baseCps * mult;
      },
      function () {
        Game.UnlockTiered(this);
      }
    );
    Game.last.locked = 0;

    // --- Reality Oven ----------------------------------------------------
    new Game.Object(
      'Reality oven',
      'reality oven|reality ovens|reality-baked|' +
        '[X] extra dimension|[X] extra dimensions',
      'Bakes cookies by rewriting the fundamental constants of reality.',
      23,
      23,
      {base: 'fractalEngine', xV: 8, yV: 8, w: 64, rows: 1, x: 0, y: 0},
      1e26,  // base price (~100 septillion)
      function (me) {
        var mult = 1;
        mult *= Game.GetTieredCpsMult(me);
        mult *= Game.magicCpS(me.name);
        return me.baseCps * mult;
      },
      function () {
        Game.UnlockTiered(this);
      }
    );
    Game.last.locked = 0;

    // ====================================================================
    //  NEW UPGRADES  (12 total)
    // ====================================================================

    // --- Building boosters (each doubles the CPS of one building) -------
    addUpgrade(
      'Quantum Ovens',
      'Grandmas bake cookies across parallel universes, doubling their output.' +
        '<q>One batch here, one batch in dimension C-137.</q>',
      99999999999,       // ~100 billion
      [0, 14]            // grandma-style icon
    );

    addUpgrade(
      'Dark Matter Fertilizer',
      'Farms grow cookies infused with dark matter, doubling their yield.' +
        '<q>Tastes like the void — delicious.</q>',
      999999999999,      // ~1 trillion
      [2, 6]
    );

    addUpgrade(
      'Neutron Star Drill Bits',
      'Mines bore through spacetime itself, doubling their output.' +
        '<q>Warning: may cause localized gravity anomalies.</q>',
      9999999999999,     // ~10 trillion
      [3, 6]
    );

    addUpgrade(
      'Antimatter Assembly Lines',
      'Factories harness antimatter reactions, doubling their production.' +
        '<q>Quality control is… explosive.</q>',
      99999999999999,    // ~100 trillion
      [4, 6]
    );

    addUpgrade(
      'Wormhole Delivery Network',
      'Shipments now travel through wormholes, doubling their output.' +
        '<q>Same-planck-instant delivery, guaranteed.</q>',
      999999999999999,   // ~1 quadrillion
      [5, 6]
    );

    addUpgrade(
      'Cosmic Compiler',
      'Alchemy labs decode the source code of the universe, doubling their output.' +
        '<q>printf("cookies");</q>',
      9e15,
      [6, 6]
    );

    // --- Global multiplier upgrades ------------------------------------
    addUpgrade(
      'Stellar Frosting',
      'All cookies are frosted with stardust. Cookie production multiplier <b>+10%</b>.' +
        '<q>Now with 100% more supernova.</q>',
      9e12,
      [29, 7]
    );

    addUpgrade(
      'Hyperdimensional Sprinkles',
      'Sprinkles from the 11th dimension. Cookie production multiplier <b>+15%</b>.' +
        '<q>They vibrate in ways science can\'t explain.</q>',
      9e14,
      [19, 8]
    );

    addUpgrade(
      'Singularity Sugar',
      'Sweetness compressed to infinite density. Cookie production multiplier <b>+25%</b>.' +
        '<q>One grain sweetens the entire observable universe.</q>',
      9e16,
      [19, 7]
    );

    // --- Click-power upgrades ------------------------------------------
    addUpgrade(
      'Cookie Nebula Clicking',
      'Each click channels the power of a cookie nebula.' +
        ' Clicking gains <b>+5% of your CPS</b>.' +
        '<q>Click once, create a galaxy.</q>',
      9e13,
      [12, 0]
    );

    addUpgrade(
      'Temporal Click Surge',
      'Your clicks ripple backwards and forwards through time.' +
        ' Clicking gains <b>+10% of your CPS</b>.' +
        '<q>Every click echoes for eternity.</q>',
      9e15,
      [0, 7]
    );

    // --- Cosmic Event enhancer -----------------------------------------
    addUpgrade(
      'Cosmic Event Amplifier',
      'Cosmic Events grant <b>3x</b> the bonus instead of 2x.' +
        ' Also, events happen <b>50% more often</b>.' +
        '<q>Turn the dial to eleven.</q>',
      9e14,
      [29, 6],
      function () {
        // after buying, shorten the timer
        mod.cosmicEventTimer = Math.floor(mod.cosmicEventTimer * 0.5);
      }
    );

    // ====================================================================
    //  NEW ACHIEVEMENTS  (8 total)
    // ====================================================================

    addAchievement(
      'Cosmic Baker',
      'Bake <b>1 trillion</b> cookies in one ascension.' +
        '<q>The universe is your oven.</q>',
      [0, 7]
    );

    addAchievement(
      'Interdimensional Mogul',
      'Own <b>500</b> buildings.' +
        '<q>Real estate across the multiverse.</q>',
      [1, 7]
    );

    addAchievement(
      'Click Singularity',
      'Click the big cookie <b>10,000</b> times.' +
        '<q>Your finger has transcended mortal limits.</q>',
      [12, 0]
    );

    addAchievement(
      'Cookie Multiverse',
      'Reach <b>1 billion</b> cookies per second.' +
        '<q>A billion CPS — each one a universe of flavor.</q>',
      [19, 8]
    );

    addAchievement(
      'Stardust Collector',
      'Trigger <b>10</b> Cosmic Events.' +
        '<q>You can smell the cosmos.</q>',
      [29, 7]
    );

    addAchievement(
      'Galactic Overlord',
      'Reach <b>1 trillion</b> cookies per second.' +
        '<q>Galaxies bow before your bakery.</q>',
      [19, 7]
    );

    addAchievement(
      'Event Horizon',
      'Trigger <b>50</b> Cosmic Events.' +
        '<q>At this point you ARE the event.</q>',
      [29, 6]
    );

    addAchievement(
      'The Final Cookie',
      'Bake <b>1 sextillion</b> cookies in one ascension.' +
        '<q>Was it worth it? Absolutely.</q>',
      [0, 14]
    );

    // ====================================================================
    //  HOOKS
    // ====================================================================

    // --- CPS hook: apply building doublers & global multipliers --------
    Game.registerHook('cps', function (cps) {
      var mult = 1;

      // Building doublers — each owned upgrade doubles the matching building
      var doublers = [
        ['Quantum Ovens',            'Grandma'],
        ['Dark Matter Fertilizer',   'Farm'],
        ['Neutron Star Drill Bits',  'Mine'],
        ['Antimatter Assembly Lines','Factory'],
        ['Wormhole Delivery Network','Shipment'],
        ['Cosmic Compiler',          'Alchemy lab']
      ];

      for (var i = 0; i < doublers.length; i++) {
        var upgradeName  = doublers[i][0];
        var buildingName = doublers[i][1];
        var up  = Game.Upgrades[upgradeName];
        var obj = Game.Objects[buildingName];
        if (up && up.bought && obj && obj.amount > 0) {
          // add a full copy of that building's base contribution
          cps += obj.storedTotalCps * Game.globalCpsMult;
        }
      }

      // Global multipliers
      if (Game.Has('Stellar Frosting'))           mult *= 1.10;
      if (Game.Has('Hyperdimensional Sprinkles')) mult *= 1.15;
      if (Game.Has('Singularity Sugar'))          mult *= 1.25;

      // Cosmic event active multiplier
      if (mod.cosmicEventActive) mult *= mod.cosmicMultiplier;

      return cps * mult;
    });

    // --- Click hook: apply click-power upgrades ------------------------
    Game.registerHook('cookiesPerClick', function (cookies) {
      var cps = Game.cookiesPs;
      if (Game.Has('Cookie Nebula Clicking'))  cookies += cps * 0.05;
      if (Game.Has('Temporal Click Surge'))    cookies += cps * 0.10;
      return cookies;
    });

    // --- Logic hook: cosmic events & achievement checks ----------------
    Game.registerHook('logic', function () {

      // ── Cosmic Event timer ──────────────────────────────────────────
      if (!mod.cosmicEventActive) {
        mod.cosmicEventTimer--;
        if (mod.cosmicEventTimer <= 0) {
          // start a cosmic event (lasts 30–60 seconds)
          mod.cosmicEventActive = true;
          var duration = Math.floor((30 + Math.random() * 30) * Game.fps);
          mod.cosmicEventEnd = Game.T + duration;
          mod.cosmicMultiplier = Game.Has('Cosmic Event Amplifier') ? 3 : 2;
          mod.totalCosmicEvents++;

          Game.Notify(
            'Cosmic Event!',
            'A wave of cosmic energy washes over your bakery! ' +
              'All CPS <b>x' + mod.cosmicMultiplier + '</b> for ' +
              Math.round(duration / Game.fps) + ' seconds!',
            [29, 7],
            6    // display for 6 seconds
          );
        }
      } else {
        // check if event is over
        if (Game.T >= mod.cosmicEventEnd) {
          mod.cosmicEventActive = false;
          mod.resetCosmicTimer();
          // shorten next timer if amplifier owned
          if (Game.Has('Cosmic Event Amplifier')) {
            mod.cosmicEventTimer = Math.floor(mod.cosmicEventTimer * 0.5);
          }
          Game.Notify(
            'Cosmic Event ended',
            'The cosmic energy fades… until next time.',
            [29, 7],
            4
          );
        }
      }

      // ── Achievement checks ──────────────────────────────────────────
      if (Game.cookiesEarned >= 1e12 && !Game.HasAchiev('Cosmic Baker')) {
        Game.Win('Cosmic Baker');
      }

      var totalBuildings = 0;
      for (var key in Game.Objects) {
        totalBuildings += Game.Objects[key].amount;
      }
      if (totalBuildings >= 500 && !Game.HasAchiev('Interdimensional Mogul')) {
        Game.Win('Interdimensional Mogul');
      }

      if (Game.cookieClicks >= 10000 && !Game.HasAchiev('Click Singularity')) {
        Game.Win('Click Singularity');
      }

      if (Game.cookiesPs >= 1e9 && !Game.HasAchiev('Cookie Multiverse')) {
        Game.Win('Cookie Multiverse');
      }

      if (mod.totalCosmicEvents >= 10 && !Game.HasAchiev('Stardust Collector')) {
        Game.Win('Stardust Collector');
      }

      if (Game.cookiesPs >= 1e12 && !Game.HasAchiev('Galactic Overlord')) {
        Game.Win('Galactic Overlord');
      }

      if (mod.totalCosmicEvents >= 50 && !Game.HasAchiev('Event Horizon')) {
        Game.Win('Event Horizon');
      }

      if (Game.cookiesEarned >= 1e21 && !Game.HasAchiev('The Final Cookie')) {
        Game.Win('The Final Cookie');
      }
    });

    // --- Reset hook: clear cosmic state on ascension -------------------
    Game.registerHook('reset', function (hard) {
      mod.cosmicEventActive = false;
      mod.cosmicEventTimer  = 0;
      mod.cosmicMultiplier  = 1;
      mod.resetCosmicTimer();
      if (hard) mod.totalCosmicEvents = 0;
    });

    // --- Ticker hook: add fun news messages ----------------------------
    Game.registerHook('ticker', function () {
      var messages = [];
      if (Math.random() < 0.05) {
        var pool = [
          'Scientists discover cookies are the fifth fundamental force.',
          'Astronomers report a cookie-shaped nebula in the Andromeda galaxy.',
          'Breaking: local baker accidentally opens portal to cookie dimension.',
          'Time travelers confirm: cookies are the universal currency in 3024.',
          'Philosophers debate: if a cookie bakes in space, does it make a crumb?',
          'Cookie futures trading hits all-time high on the Galactic Exchange.',
          'Quantum physicists observe cookie existing in both eaten and uneaten states.',
          'Deep space probe returns with evidence of cookie-based alien life.',
          'New study: 9 out of 10 parallel universes prefer YOUR cookies.',
          'The Great Cookie Nebula expands; astronomers blame your bakery.'
        ];
        messages.push(pool[Math.floor(Math.random() * pool.length)]);
      }
      return messages;
    });

    // Log load confirmation
    Game.Notify(
      'Cosmic Bakery loaded!',
      '3 buildings, 12 upgrades, 8 achievements, and Cosmic Events are now active. Happy baking!',
      [29, 7],
      8
    );
  },

  /*==========================================================================
   * SAVE — serialize mod data for the game's save system
   *========================================================================*/
  save: function () {
    return JSON.stringify({
      totalCosmicEvents: this.totalCosmicEvents
    });
  },

  /*==========================================================================
   * LOAD — restore mod data from a save string
   *========================================================================*/
  load: function (str) {
    if (!str) return;
    try {
      var data = JSON.parse(str);
      if (typeof data.totalCosmicEvents === 'number') {
        this.totalCosmicEvents = data.totalCosmicEvents;
      }
    } catch (e) {
      // silently ignore corrupt data
    }
  }
});
