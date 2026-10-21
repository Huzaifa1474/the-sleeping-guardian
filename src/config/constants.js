export const CHAPTER_NAMES = {
  1: 'Chapter 1: The Sleeping Guardian',
  2: 'Chapter 2: The Missing Sky & Windmills',
  3: 'Chapter 3: The Forgotten Makers',
  4: 'Chapter 4: The Garden Above the World',
  5: 'Chapter 5: The Last Star'
};

export const WEATHER_PRESETS = [
  {
    name: '☀️ Warm Afternoon',
    top: 0x0c347a, mid: 0x3278cf, hor: 0xdcf0ff,
    cloudCrown: 0xfffef5, cloudSun: 0xfff5d6, cloudLav: 0x9ec5f8, cloudMid: 0x588fd1, cloudDeep: 0x2f598f,
    sunInt: 1.45
  },
  {
    name: '🌅 Golden Sunset',
    top: 0x3b1d5e, mid: 0xc2410c, hor: 0xfde68a,
    cloudCrown: 0xfff7ed, cloudSun: 0xfed7aa, cloudLav: 0xfb923c, cloudMid: 0xc2410c, cloudDeep: 0x7c2d12,
    sunInt: 1.25
  },
  {
    name: '🌌 Starlit Twilight',
    top: 0x020617, mid: 0x1e293b, hor: 0x38bdf8,
    cloudCrown: 0xe0f2fe, cloudSun: 0xbae6fd, cloudLav: 0x475569, cloudMid: 0x334155, cloudDeep: 0x0f172a,
    sunInt: 0.58
  },
  {
    name: '🌫️ Morning Cloud Mist',
    top: 0x334155, mid: 0x64748b, hor: 0xe2e8f0,
    cloudCrown: 0xffffff, cloudSun: 0xf1f5f9, cloudLav: 0xcbd5e1, cloudMid: 0x94a3b8, cloudDeep: 0x475569,
    sunInt: 0.98
  }
];

export const SECRETS = [
  {
    id: 'biplane',
    isCoreStar: true,
    starIndex: 1,
    title: '1. Crashed Biplane',
    region: 'The Sunlit Hilltop',
    x: -7.5, z: 10.5,
    found: false,
    desc: 'Your weathered cream-and-crimson biplane resting nose-down in the clover.'
  },
  {
    id: 'hat_stone',
    isCoreStar: true,
    starIndex: 2,
    title: '2. Hat-Shaped Stone',
    region: 'The Sunlit Hilltop',
    x: 8.2, z: 9.2,
    found: false,
    desc: 'Grown-ups see only a hat, yet it is clearly a boa constrictor digesting an elephant.'
  },
  {
    id: 'baobab',
    isCoreStar: true,
    starIndex: 3,
    title: '3. Baobab Sprout',
    region: 'The Sunlit Hilltop',
    x: -11.2, z: 1.8,
    found: false,
    desc: 'A stubborn sprout that can be tended carefully and grown into a majestic landmark.'
  },
  {
    id: 'fox',
    isCoreStar: true,
    starIndex: 4,
    title: '4. The Quiet Fox',
    region: 'The Sunlit Hilltop',
    x: 11.8, z: 1.2,
    found: false,
    desc: 'A russet fox sitting in the wildflowers who asks to be tamed across three patient visits.'
  },
  {
    id: 'rose',
    isCoreStar: true,
    starIndex: 5,
    title: '5. Rose Under a Glass Dome',
    region: 'The Sunlit Hilltop',
    x: -5.2, z: -7.8,
    found: false,
    desc: 'A single crimson rose sheltered beneath a crystal bell jar.'
  },
  {
    id: 'sheep',
    isCoreStar: true,
    starIndex: 6,
    title: '6. The Little Sheep',
    region: 'The Sunlit Hilltop',
    x: 6.4, z: -8.5,
    found: false,
    desc: 'A woolly cloud-colored lamb grazing near the clover.'
  },
  {
    id: 'empty_box',
    isCoreStar: true,
    starIndex: 7,
    title: '7. Box with Three Air Holes',
    region: 'The Sunlit Hilltop',
    x: 9.5, z: -6.0,
    found: false,
    desc: 'A joined wooden crate pierced with three breathing holes for whatever you hold dear.'
  },
  {
    id: 'tapir',
    isCoreStar: true,
    starIndex: 8,
    title: '8. Dream-Eating Malayan Tapir',
    region: 'The Sunlit Hilltop',
    x: -10.8, z: -8.8,
    found: false,
    desc: 'A gentle black-and-white tapir that dines on heavy dreams and leaves light ones behind.'
  },
  {
    id: 'shoebill',
    isCoreStar: true,
    starIndex: 9,
    title: '9. Contemplative Shoebill',
    region: 'The Sunlit Hilltop',
    x: 0.6, z: -13.5,
    found: false,
    desc: 'A tall slate-blue bird that has been standing still thinking one deep thought for three days.'
  },
  {
    id: 'guardian_hand',
    isCoreStar: true,
    starIndex: 10,
    title: '10. The Sleeping Guardian’s Hand',
    region: 'The Sunlit Hilltop',
    x: 1.75, z: 3.15,
    found: false,
    desc: 'The moss-covered stubby hand of the ancient robot resting on the summit grass.'
  },
  {
    id: 'sheep_bell',
    isCoreStar: false,
    title: 'Lost Silver Flock Bell',
    region: 'The Sunlit Hilltop',
    x: 14.8, z: -4.2,
    found: false,
    desc: 'A tiny silver bell chiming softly in the eastern grass for the little sheep.'
  },
  {
    id: 'pilot_compass',
    isCoreStar: false,
    title: 'Pilot’s Brass Compass & Logbook',
    region: 'The Sunlit Hilltop',
    x: -14.2, z: 8.2,
    found: false,
    desc: 'A brass sky-compass suggesting you have flown toward this hill in an older dream.'
  },
  {
    id: 'whisper_tree',
    isCoreStar: false,
    title: 'The Tree That Forgot a Name',
    region: 'The Whispering Forest',
    x: -36.0, z: 4.0,
    found: false,
    desc: 'An ancient emerald-barked tree whose leaves hum with a half-remembered lullaby.'
  },
  {
    id: 'forest_dream',
    isCoreStar: false,
    title: 'The Tapir’s Lost Forest Dream',
    region: 'The Whispering Forest',
    x: -43.0, z: -4.0,
    found: false,
    desc: 'A floating orb of silver-emerald mist holding a forgotten dream of rain and starlight.'
  },
  {
    id: 'windmill_1',
    isCoreStar: false,
    title: 'First Sky-Windmill',
    region: 'The Windmill Valley',
    x: 34.0, z: 5.5,
    found: false,
    desc: 'An old timber windmill whose cloth sails govern the eastern cloud currents.'
  },
  {
    id: 'windmill_2',
    isCoreStar: false,
    title: 'Second Sky-Windmill',
    region: 'The Windmill Valley',
    x: 42.5, z: -2.0,
    found: false,
    desc: 'The middle windmill overlooking the rolling sea of cumulus clouds.'
  },
  {
    id: 'windmill_3',
    isCoreStar: false,
    title: 'Third Sky-Windmill',
    region: 'The Windmill Valley',
    x: 36.5, z: -9.0,
    found: false,
    desc: 'The southern windmill that anchors the high cloud bridges.'
  },
  {
    id: 'observatory_scope',
    isCoreStar: false,
    title: 'The Great Brass Telescope',
    region: 'The Broken Observatory',
    x: -24.0, z: -32.0,
    found: false,
    desc: 'An ancient brass telescope aimed at the constellations of the Guardian’s makers.'
  },
  {
    id: 'village_gardener',
    isCoreStar: false,
    title: 'Lina & Soren of the Cloud Village',
    region: 'The Cloud Village',
    x: 24.0, z: -31.0,
    found: false,
    desc: 'The cloud gardener and the old musician tending wind chimes above the cloud sea.'
  },
  {
    id: 'ruins_mural',
    isCoreStar: false,
    title: 'Ancient Mural of Ten Stars',
    region: 'The Undercloud Ruins',
    x: 28.5, z: -38.0,
    found: false,
    desc: 'Carved stone arches revealing that the ten stars are living memories left for the Guardian.'
  },
  {
    id: 'dream_altar',
    isCoreStar: false,
    title: 'Core Memory Altar',
    region: 'The Guardian’s Dream World',
    x: 0.0, z: -4.0,
    found: false,
    desc: 'The luminous heart of the Guardian’s dream where its final memory and future await.'
  },
  {
    id: 'lighthouse_beacon',
    isCoreStar: false,
    title: 'The Starfall Lighthouse Beacon',
    region: 'The Starfall Lighthouse',
    x: -34.0, z: 40.0,
    found: false,
    desc: 'An ancient rotating brass lantern casting a warm beam across the cloud peaks.'
  },
  {
    id: 'keeper_astrolabe',
    isCoreStar: false,
    title: 'The Sky-Keeper’s Astrolabe',
    region: 'The Starfall Lighthouse',
    x: -36.5, z: 43.5,
    found: false,
    desc: 'An engraved brass astrolabe tracing the flight paths of ancient cloud-ships.'
  },
  {
    id: 'radiant_lotus',
    isCoreStar: false,
    title: 'Radiant Cloud Lotus',
    region: 'The Glass Conservatory',
    x: 34.0, z: 40.0,
    found: false,
    desc: 'A luminous indigo-and-gold lotus floating peacefully in the conservatory fountain.'
  },
  {
    id: 'botanist_log',
    isCoreStar: false,
    title: 'Botanist’s Log & Star-Seed Press',
    region: 'The Glass Conservatory',
    x: 36.5, z: 37.5,
    found: false,
    desc: 'Pressed celestial flora and notes explaining how the islands bloom without soil.'
  },
  {
    id: 'celestial_skiff',
    isCoreStar: false,
    title: 'The Celestial Skiff “Zephyr”',
    region: 'The Sky-Barge Docks',
    x: -2.5, z: -61.0,
    found: false,
    desc: 'A slender timber sky-boat with folded crimson canvas sails moored over the clouds.'
  },
  {
    id: 'station_gramophone',
    isCoreStar: false,
    title: 'Stationmaster’s Horn Gramophone',
    region: 'The Sky-Barge Docks',
    x: 3.5, z: -57.5,
    found: false,
    desc: 'A polished brass horn gramophone playing gentle waltzes across the empty pier.'
  },
  {
    id: 'resonant_bowl',
    isCoreStar: false,
    title: 'Resonant Bronze Cloud-Bowl',
    region: 'The Cloud Hermit’s Pagoda',
    x: -3.5, z: 63.5,
    found: false,
    desc: 'A hammered bronze bowl that hums harmonic frequencies when gently struck.'
  },
  {
    id: 'cherry_tea_set',
    isCoreStar: false,
    title: 'Steaming Jasmine Tea Set',
    region: 'The Cloud Hermit’s Pagoda',
    x: 2.5, z: 61.5,
    found: false,
    desc: 'Two porcelain tea bowls and a cedar teapot under falling pink cherry blossoms.'
  }
];

export const GUARDIAN_MEMORIES = [
  { id: 1, title: 'Memory I: Built by Star-Travelers', desc: 'Gentle hands riveted warm white plates and tied a red ribbon on its head as a promise.' },
  { id: 2, title: 'Memory II: Protector of the Hill', desc: 'Through a hundred seasons of wind, the Guardian sheltered wildflowers from storms.' },
  { id: 3, title: 'Memory III: Friend to Small Creatures', desc: 'Foxes, lambs, and migratory birds slept safely beneath its mossy shoulders.' },
  { id: 4, title: 'Memory IV: Keeper of the Cloud Bridges', desc: 'Together with the three windmills, its hum kept the floating islands linked.' },
  { id: 5, title: 'Memory V: Watching the Horizon', desc: 'At the observatory it watched its makers sail into the deep cosmos, promising to return.' },
  { id: 6, title: 'Memory VI: When the Chimes Grew Quiet', desc: 'As centuries passed and the village quieted, the robot folded its hands in the clover.' },
  { id: 7, title: 'Memory VII: Why the Ten Stars Were Scattered', desc: 'Before dozing, it hid its favorite memories in ten simple things so a kind traveler might wake it.' },
  { id: 8, title: 'Memory VIII: A New Dawn Above the Clouds', desc: 'Woken by your voice, the Guardian realizes waiting is no longer lonely when shared.' },
  { id: 9, title: 'Memory IX: The High Beacons & Sky-Barges', desc: 'Long ago, the Starfall Lighthouse steered drifting celestial skiffs through rolling storm clouds to safety.' },
  { id: 10, title: 'Memory X: The Garden of Rebirth', desc: 'In the glass conservatory and cherry grove, seeds of light were kept warm so the islands would forever bloom.' }
];
