export const frostSkills = {
  // ---------------------------
  // CORE FROST DAMAGE SKILLS (BLUE)
  // ---------------------------

  frost_ice_spike: {
    id: "frost_ice_spike",
    name: "Ice Spike",
    faction: "Frost",
    icon: "https://gateway.pinata.cloud/ipfs/bafkreigqnzutrwmob56odcht4iyfoxuf34eks7xuqgtrqnqmgw4gog7cd4",
    desc: "Launches a sharp ice shard at a single target.",
    cooldown: 2,
    power: 35,
    active: false
  },

  frost_frost_nova: {
    id: "frost_frost_nova",
    name: "Frost Nova",
    faction: "Frost",
    icon: "https://gateway.pinata.cloud/ipfs/bafkreidq5bkfo7xwjxmmwygnc7kul7mcylhucdmi45t7aaqzkt7uhdear4",
    desc: "A burst of freezing energy that damages all nearby enemies.",
    cooldown: 3,
    power: 30,
    active: false
  },

  frost_cold_snap: {
    id: "frost_cold_snap",
    name: "Cold Snap",
    faction: "Frost",
    icon: "https://gateway.pinata.cloud/ipfs/bafkreihcnfrkfyvzvutwcb5r3ky2muxj4fnbmfbsjj6waajee6uyrxeipy",
    desc: "A quick frost strike that reduces the enemy’s speed.",
    cooldown: 2,
    power: 25,
    active: false
  },

  frost_shiver_burst: {
    id: "frost_shiver_burst",
    name: "Shiver Burst",
    faction: "Frost",
    icon: "https://gateway.pinata.cloud/ipfs/bafkreiedbho2bel4ez5z4he46n52ajeanxa7goad2ctg52smft5jlo4lmi",
    desc: "A mid-range frost explosion dealing moderate AOE damage.",
    cooldown: 3,
    power: 32,
    active: false
  },

  frost_piercing_chill: {
    id: "frost_piercing_chill",
    name: "Piercing Chill",
    faction: "Frost",
    icon: "https://gateway.pinata.cloud/ipfs/bafkreifq2jtedlftxfq6e7o75finexftntmrennc5kcxs3agwkgscu6eui",
    desc: "A narrow beam of cold that pierces through multiple enemies.",
    cooldown: 3,
    power: 38,
    active: false
  },

  // ---------------------------
  // UTILITY / CONTROL SKILLS (CYAN)
  // ---------------------------

  frost_arctic_slow: {
    id: "frost_arctic_slow",
    name: "Arctic Slow",
    faction: "Frost",
    icon: "https://gateway.pinata.cloud/ipfs/bafkreiaifygoadre5bjz7g6odf5bmwtjelbhtxrrgau2eobh4gwpobus3m",
    desc: "Greatly slows the target’s movement for two turns.",
    cooldown: 2,
    power: 0,
    active: false
  },

  frost_icebind: {
    id: "frost_icebind",
    name: "Icebind",
    faction: "Frost",
    icon: "https://gateway.pinata.cloud/ipfs/bafkreiegplkj3exgj7jngond3l74a4j27tgzcwinbjsl3cs5oy62k66xim",
    desc: "Freezes the enemy in place, rooting them for one turn.",
    cooldown: 3,
    power: 0,
    active: false
  },

  frost_frostbite_mark: {
    id: "frost_frostbite_mark",
    name: "Frostbite Mark",
    faction: "Frost",
    icon: "https://gateway.pinata.cloud/ipfs/bafkreiccwpypztmvqavt3fofmmv3a4tan4fyadv2ugtqq3nucvinu7z3se",
    desc: "Marks an enemy, increasing all frost damage they take.",
    cooldown: 2,
    power: 0,
    active: false
  },

  frost_crystal_focus: {
    id: "frost_crystal_focus",
    name: "Crystal Focus",
    faction: "Frost",
    icon: "https://gateway.pinata.cloud/ipfs/bafkreigkr3vxp2kadexoygw22koib2hcmr7dd4eu3fknjinpzz2pdexwtu",
    desc: "Sharpen’s the caster’s mind, boosting accuracy and crit chance.",
    cooldown: 3,
    power: 0,
    active: false
  },

  // ---------------------------
  // DEFENSIVE / SUPPORT SKILLS (CYAN)
  // ---------------------------

  frost_frozen_barrier: {
    id: "frost_frozen_barrier",
    name: "Frozen Barrier",
    faction: "Frost",
    icon: "https://gateway.pinata.cloud/ipfs/bafkreigkpnbdns6rrt4mvuvb2in7wquhmxpumnaofxzpoca5v4bymb2lau",
    desc: "Creates a defensive ice shield around the caster.",
    cooldown: 3,
    power: 0,
    active: false
  },

  frost_glacial_armor: {
    id: "frost_glacial_armor",
    name: "Glacial Armor",
    faction: "Frost",
    icon: "https://gateway.pinata.cloud/ipfs/bafkreif3cyiho6g5vjggdsrxe76xzrqsv4sskcpnwhku7rczmtdrckupcy",
    desc: "Hardens the beast’s body with glacial plating, increasing defense.",
    cooldown: 3,
    power: 0,
    active: false
  },

  frost_ice_mend: {
    id: "frost_ice_mend",
    name: "Ice Mend",
    faction: "Frost",
    icon: "https://gateway.pinata.cloud/ipfs/bafkreieckbhjd47mwnxgbol6zvlqm6aeootp6gxv3wjuwy4fc27vly6txu",
    desc: "Uses frost energy to restore health over time.",
    cooldown: 3,
    power: -20, // heal
    active: false
  },

  frost_winters_resilience: {
    id: "frost_winters_resilience",
    name: "Winter’s Resilience",
    faction: "Frost",
    icon: "https://gateway.pinata.cloud/ipfs/bafkreif7ztd35d2cdawghxssv5ewosul4p3c77qeijnxz2pgmkujkg5dmu",
    desc: "Temporarily boosts resistance to all incoming damage.",
    cooldown: 3,
    power: 0,
    active: false
  },

  // ---------------------------
  // ULTIMATE SKILLS (YELLOW)
  // ---------------------------

  frost_blizzard_surge: {
    id: "frost_blizzard_surge",
    name: "Blizzard Surge",
    faction: "Frost",
    icon: "https://gateway.pinata.cloud/ipfs/bafkreih2c523bxn23bgoyit4w4lqeg7txm6wecvgffj4uxm77voapiyofq",
    desc: "A massive blizzard that damages all enemies and applies frostbite.",
    cooldown: 4,
    power: 60,
    active: false
  },

  frost_absolute_zero: {
    id: "frost_absolute_zero",
    name: "Absolute Zero",
    faction: "Frost",
    icon: "https://gateway.pinata.cloud/ipfs/bafkreihiwdpw7b4pgoltowkyobpzcqewogc7whr2ebeiregkvzzfikzdbu",
    desc: "Drops the battlefield temperature to zero, dealing heavy AOE damage and a stun chance.",
    cooldown: 5,
    power: 70,
    active: false
  },

  frost_aurora_cataclysm: {
    id: "frost_aurora_cataclysm",
    name: "Aurora Cataclysm",
    faction: "Frost",
    icon: "https://gateway.pinata.cloud/ipfs/bafkreigzxolelxiukdvvfn7lum5lwppxz7palymqbwbfx7cmy64tjqxzla",
    desc: "Unleashes aurora magic in a devastating burst of frost energy.",
    cooldown: 5,
    power: 65,
    active: false
  },

  // ---------------------------
  // SIGNATURE SKILLS (PURPLE)
  // ---------------------------

  frost_glacial_tremor: {
    id: "frost_glacial_tremor",
    name: "Glacial Tremor",
    faction: "Frost",
    icon: "https://gateway.pinata.cloud/ipfs/bafkreicnu3ycpmgvrz3rek4dpwo3zo42lhkizshqsfdowod7tocg66ll3i",
    desc: "A ground slam releasing frost shockwaves only this beast can create.",
    cooldown: 3,
    power: 40,
    active: false
  },

  frost_horn_of_winter: {
    id: "frost_horn_of_winter",
    name: "Horn of Winter",
    faction: "Frost",
    icon: "https://gateway.pinata.cloud/ipfs/bafkreihcxfzryjraulxoyaa4xiwxgkv2fjmbhf526zckl5zal4toiotqee",
    desc: "A freezing horn charge unique to this creature.",
    cooldown: 3,
    power: 42,
    active: false
  },

  frost_arctic_howl: {
    id: "frost_arctic_howl",
    name: "Arctic Howl",
    faction: "Frost",
    icon: "https://gateway.pinata.cloud/ipfs/bafkreie5zwczmt2nbwyg6krlesme5uo3dxkdjnhygym33uvage4cewj6tu",
    desc: "A chilling roar that weakens the enemy’s offense.",
    cooldown: 3,
    power: 28,
    active: false
  },

  frost_crystal_burst: {
    id: "frost_crystal_burst",
    name: "Crystal Burst",
    faction: "Frost",
    icon: "https://gateway.pinata.cloud/ipfs/bafkreiaspkva6u3savhx2b524irh3slieoedfgvf26nm57dk3trfd4my6e",
    desc: "Exploding frost crystals unique to this creature.",
    cooldown: 3,
    power: 34,
    active: false
  },

  frost_polar_beam: {
    id: "frost_polar_beam",
    name: "Polar Beam",
    faction: "Frost",
    icon: "https://gateway.pinata.cloud/ipfs/bafkreicyyah7ifyfklhybbj4o4sl4veyo3ottmnygk36nxm2gkd6oqd2la",
    desc: "A concentrated frost laser unique to this beast.",
    cooldown: 4,
    power: 45,
    active: false
  },

  frost_avalanche_slam: {
    id: "frost_avalanhe_slam",
    name: "Avalanche Slam",
    faction: "Frost",
    icon: "https://gateway.pinata.cloud/ipfs/bafkreie3aqrxmvzzskjokx6vqywkuqttvwcvez5vfafc7ekanp4223vmne",
    desc: "Leap attack calling down snow boulders.",
    cooldown: 4,
    power: 48,
    active: false
  },

  frost_soul_freeze: {
    id: "frost_soul_freeze",
    name: "Soul Freeze",
    faction: "Frost",
    icon: "https://gateway.pinata.cloud/ipfs/bafkreiaappxhykyfsjpq7esblc7q2czsxrvc7nyxbcrpjjgp3xvrrpoatu",
    desc: "Freezes the enemy’s spirit, draining energy.",
    cooldown: 4,
    power: 30,
    active: false
  },

  frost_chill_devour: {
    id: "frost_chill_devour",
    name: "Chill Devour",
    faction: "Frost",
    icon: "https://gateway.pinata.cloud/ipfs/bafkreicoqfau3ut2ge52x2hzob5xt2xbgksf466cgs6vgdu74cwpaj243a",
    desc: "A freezing bite that drains enemy health.",
    cooldown: 4,
    power: 40,
    active: false
  },

  frost_hailstorm_edge: {
    id: "frost_hailstorm_edge",
    name: "Hailstorm Edge",
    faction: "Frost",
    icon: "https://gateway.pinata.cloud/ipfs/bafkreig65cjr5ghdsp7jiabzbqkh34nj6p6uwsods7wkfhmqf2tvxityzm",
    desc: "Summons icy blades raining down on the target.",
    cooldown: 4,
    power: 44,
    active: false
  }
};
