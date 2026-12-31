/**
 * Every number that affects how the game plays lives in this file.
 * Times are in seconds, prices and rewards are in coins.
 */

export const PLANT_IDS = [
  'carrot', 'tulip', 'strawberry', 'sunflower', 'pumpkin',
  'watermelon', 'hibiscus', 'pineapple', 'coconut',
  'snowdrop', 'holly', 'frostrose', 'pine',
  'mushroom', 'grapes', 'corn', 'apple',
  'moonbell', 'lantern', 'starflower', 'moontree',
  'gumdrop', 'lollipop', 'cupcake', 'cottoncandy',
  'banana', 'orchid', 'dragonfruit', 'cacao',
  'cactus', 'aloe', 'desertrose', 'datepalm',
  'seaweed', 'anemone', 'coralbush', 'pearlshell',
  'cloudflower', 'sunbloom', 'crystalrose', 'rainbowtree',
  'turnip', 'tomato', 'wheat', 'peartree',
  'bamboo', 'lotus', 'peony', 'cherrytree',
  'daisy', 'protea', 'mango', 'baobab',
  'fern', 'pepper', 'firelily', 'ginkgo',
  'wattle', 'bottlebrush', 'waratah', 'eucalyptus',
  'clover', 'lavender', 'bluebell', 'foxglove',
  'pinwheel', 'buttonflower', 'balloonplant', 'blocktree',
  'glowshroom', 'gemflower', 'crystalfern', 'geodetree',
  'candleflower', 'ghostbell', 'witchhat', 'spookytree',
  'rocketbud', 'planetflower', 'cometbell', 'galaxytree',
] as const
export type PlantId = (typeof PLANT_IDS)[number]

export const ANIMAL_IDS = [
  'bunny', 'butterfly', 'hedgehog', 'bird', 'mouse', 'fox',
  'turtle', 'flamingo', 'parrot', 'crab', 'dolphin',
  'penguin', 'reindeer', 'bear', 'owl', 'yeti',
  'snail', 'raccoon', 'squirrel', 'piglet', 'dragon',
  'lamb', 'bat', 'cat', 'axolotl', 'unicorn',
  'hamster', 'puppy', 'bee', 'alpaca', 'gummybear',
  'monkey', 'frog', 'toucan', 'sloth', 'tiger',
  'camel', 'gecko', 'meerkat', 'fennec', 'elephant',
  'seal', 'seahorse', 'octopus', 'otter', 'whale',
  'chick', 'panda', 'peacock', 'swan', 'phoenix',
  'goat', 'hen', 'cow', 'pony', 'ducks',
  'redpanda', 'crane', 'fawn', 'tanuki', 'koi',
  'zebra', 'giraffe', 'hippo', 'lion', 'rhino',
  'triceratops', 'stegosaurus', 'pterosaur', 'longneck', 'trex',
  'wombat', 'kookaburra', 'kangaroo', 'koala', 'platypus',
  'ladybug', 'caterpillar', 'dragonfly', 'beetle', 'firefly',
  'rubberduck', 'teddy', 'balloondog', 'rockinghorse', 'robot',
  'mole', 'salamander', 'armadillo', 'chinchilla', 'golem',
  'spider', 'crow', 'skunk', 'monster', 'ghost',
  'alien', 'jellyfish', 'rover', 'guineapig', 'stardragon',
] as const
export type AnimalId = (typeof ANIMAL_IDS)[number]

/** In the order they open. Finding every animal on one island opens the next. */
export const ISLAND_IDS = [
  'meadow', 'beach', 'snow', 'forest', 'star', 'candy', 'jungle', 'desert', 'coral', 'sky',
  'farm', 'blossom', 'savanna', 'dino', 'bush', 'lavender', 'toy', 'crystal', 'spooky', 'space',
] as const
export type IslandId = (typeof ISLAND_IDS)[number]

export const STAGES = ['seed', 'sprout', 'bud', 'bloom'] as const
export const BLOOM_STAGE = STAGES.length - 1

export interface PlantConfig {
  name: string
  /** Price of one seed. 0 means free. */
  seedCost: number
  /** How long one watering takes to grow the plant by one stage. */
  stageSeconds: number
  /** Coins paid when a blooming plant is harvested. */
  reward: number
  animal: AnimalId
}

export const PLANTS: Record<PlantId, PlantConfig> = {
  // The first seed on every island must stay free, otherwise a player with 0 coins could get stuck.
  carrot: { name: 'Carrot', seedCost: 0, stageSeconds: 6, reward: 5, animal: 'bunny' },
  tulip: { name: 'Tulip', seedCost: 10, stageSeconds: 12, reward: 20, animal: 'butterfly' },
  strawberry: { name: 'Strawberry', seedCost: 25, stageSeconds: 20, reward: 45, animal: 'hedgehog' },
  sunflower: { name: 'Sunflower', seedCost: 50, stageSeconds: 30, reward: 90, animal: 'bird' },
  pumpkin: { name: 'Pumpkin', seedCost: 100, stageSeconds: 45, reward: 180, animal: 'mouse' },

  watermelon: { name: 'Watermelon', seedCost: 0, stageSeconds: 8, reward: 15, animal: 'turtle' },
  hibiscus: { name: 'Hibiscus', seedCost: 40, stageSeconds: 16, reward: 80, animal: 'flamingo' },
  pineapple: { name: 'Pineapple', seedCost: 100, stageSeconds: 28, reward: 190, animal: 'parrot' },
  coconut: { name: 'Coconut', seedCost: 220, stageSeconds: 45, reward: 400, animal: 'crab' },

  snowdrop: { name: 'Snowdrop', seedCost: 0, stageSeconds: 10, reward: 30, animal: 'penguin' },
  holly: { name: 'Holly', seedCost: 90, stageSeconds: 20, reward: 170, animal: 'reindeer' },
  frostrose: { name: 'Frost rose', seedCost: 220, stageSeconds: 35, reward: 400, animal: 'bear' },
  pine: { name: 'Little pine', seedCost: 450, stageSeconds: 55, reward: 800, animal: 'owl' },

  mushroom: { name: 'Mushroom', seedCost: 0, stageSeconds: 12, reward: 50, animal: 'snail' },
  grapes: { name: 'Grapes', seedCost: 160, stageSeconds: 24, reward: 300, animal: 'raccoon' },
  corn: { name: 'Corn', seedCost: 380, stageSeconds: 40, reward: 700, animal: 'squirrel' },
  apple: { name: 'Little apple tree', seedCost: 750, stageSeconds: 60, reward: 1350, animal: 'piglet' },

  moonbell: { name: 'Moonbell', seedCost: 0, stageSeconds: 14, reward: 85, animal: 'lamb' },
  lantern: { name: 'Lantern plant', seedCost: 270, stageSeconds: 28, reward: 500, animal: 'bat' },
  starflower: { name: 'Star flower', seedCost: 640, stageSeconds: 45, reward: 1200, animal: 'cat' },
  moontree: { name: 'Little moon tree', seedCost: 1200, stageSeconds: 65, reward: 2200, animal: 'axolotl' },

  gumdrop: { name: 'Gumdrops', seedCost: 0, stageSeconds: 15, reward: 130, animal: 'hamster' },
  lollipop: { name: 'Lollipop', seedCost: 420, stageSeconds: 30, reward: 780, animal: 'puppy' },
  cupcake: { name: 'Cupcake flower', seedCost: 980, stageSeconds: 48, reward: 1800, animal: 'bee' },
  cottoncandy: { name: 'Cotton candy tree', seedCost: 1800, stageSeconds: 70, reward: 3300, animal: 'alpaca' },

  banana: { name: 'Banana plant', seedCost: 0, stageSeconds: 16, reward: 200, animal: 'monkey' },
  orchid: { name: 'Orchid', seedCost: 640, stageSeconds: 32, reward: 1180, animal: 'frog' },
  dragonfruit: { name: 'Dragon fruit', seedCost: 1500, stageSeconds: 51, reward: 2750, animal: 'toucan' },
  cacao: { name: 'Cacao tree', seedCost: 2700, stageSeconds: 73, reward: 4900, animal: 'sloth' },

  cactus: { name: 'Cactus', seedCost: 0, stageSeconds: 17, reward: 300, animal: 'camel' },
  aloe: { name: 'Aloe', seedCost: 960, stageSeconds: 34, reward: 1780, animal: 'gecko' },
  desertrose: { name: 'Desert rose', seedCost: 2200, stageSeconds: 54, reward: 4000, animal: 'meerkat' },
  datepalm: { name: 'Date palm', seedCost: 4000, stageSeconds: 76, reward: 7200, animal: 'fennec' },

  seaweed: { name: 'Seaweed', seedCost: 0, stageSeconds: 18, reward: 450, animal: 'seal' },
  anemone: { name: 'Sea flower', seedCost: 1400, stageSeconds: 36, reward: 2600, animal: 'seahorse' },
  coralbush: { name: 'Coral bush', seedCost: 3300, stageSeconds: 58, reward: 6000, animal: 'octopus' },
  pearlshell: { name: 'Pearl shell', seedCost: 6000, stageSeconds: 79, reward: 10800, animal: 'otter' },

  cloudflower: { name: 'Cloud flower', seedCost: 0, stageSeconds: 19, reward: 650, animal: 'chick' },
  sunbloom: { name: 'Sun bloom', seedCost: 2100, stageSeconds: 38, reward: 3900, animal: 'panda' },
  crystalrose: { name: 'Crystal rose', seedCost: 4900, stageSeconds: 61, reward: 8900, animal: 'peacock' },
  rainbowtree: { name: 'Rainbow tree', seedCost: 9000, stageSeconds: 82, reward: 16000, animal: 'swan' },

  turnip: { name: 'Turnip', seedCost: 0, stageSeconds: 20, reward: 850, animal: 'goat' },
  tomato: { name: 'Tomato', seedCost: 2700, stageSeconds: 40, reward: 5000, animal: 'hen' },
  wheat: { name: 'Wheat', seedCost: 6400, stageSeconds: 63, reward: 11600, animal: 'cow' },
  peartree: { name: 'Little pear tree', seedCost: 11700, stageSeconds: 84, reward: 20800, animal: 'pony' },

  bamboo: { name: 'Bamboo', seedCost: 0, stageSeconds: 21, reward: 1100, animal: 'redpanda' },
  lotus: { name: 'Lotus', seedCost: 3500, stageSeconds: 42, reward: 6500, animal: 'crane' },
  peony: { name: 'Peony', seedCost: 8300, stageSeconds: 65, reward: 15100, animal: 'fawn' },
  cherrytree: { name: 'Cherry blossom tree', seedCost: 15200, stageSeconds: 86, reward: 27000, animal: 'tanuki' },

  daisy: { name: 'Sun daisy', seedCost: 0, stageSeconds: 22, reward: 1450, animal: 'zebra' },
  protea: { name: 'Protea', seedCost: 4600, stageSeconds: 44, reward: 8500, animal: 'giraffe' },
  mango: { name: 'Mango tree', seedCost: 10800, stageSeconds: 67, reward: 19600, animal: 'hippo' },
  baobab: { name: 'Little baobab', seedCost: 19800, stageSeconds: 88, reward: 35200, animal: 'lion' },

  fern: { name: 'Giant fern', seedCost: 0, stageSeconds: 23, reward: 1900, animal: 'triceratops' },
  pepper: { name: 'Hot pepper', seedCost: 6000, stageSeconds: 46, reward: 11100, animal: 'stegosaurus' },
  firelily: { name: 'Fire lily', seedCost: 14000, stageSeconds: 69, reward: 25500, animal: 'pterosaur' },
  ginkgo: { name: 'Ginkgo tree', seedCost: 25700, stageSeconds: 90, reward: 45700, animal: 'longneck' },

  wattle: { name: 'Golden wattle', seedCost: 0, stageSeconds: 24, reward: 2450, animal: 'wombat' },
  bottlebrush: { name: 'Bottlebrush', seedCost: 7800, stageSeconds: 48, reward: 14500, animal: 'kookaburra' },
  waratah: { name: 'Waratah', seedCost: 18200, stageSeconds: 71, reward: 33100, animal: 'kangaroo' },
  eucalyptus: { name: 'Eucalyptus', seedCost: 33400, stageSeconds: 92, reward: 59400, animal: 'koala' },

  clover: { name: 'Lucky clover', seedCost: 0, stageSeconds: 25, reward: 3200, animal: 'ladybug' },
  lavender: { name: 'Lavender', seedCost: 10100, stageSeconds: 50, reward: 18800, animal: 'caterpillar' },
  bluebell: { name: 'Bluebell', seedCost: 23700, stageSeconds: 73, reward: 43100, animal: 'dragonfly' },
  foxglove: { name: 'Foxglove', seedCost: 43400, stageSeconds: 94, reward: 77000, animal: 'beetle' },

  pinwheel: { name: 'Pinwheel', seedCost: 0, stageSeconds: 26, reward: 4150, animal: 'rubberduck' },
  buttonflower: { name: 'Button flower', seedCost: 13100, stageSeconds: 52, reward: 24300, animal: 'teddy' },
  balloonplant: { name: 'Balloon plant', seedCost: 30800, stageSeconds: 75, reward: 56000, animal: 'balloondog' },
  blocktree: { name: 'Block tree', seedCost: 56500, stageSeconds: 96, reward: 100000, animal: 'rockinghorse' },

  glowshroom: { name: 'Glow mushroom', seedCost: 0, stageSeconds: 27, reward: 5400, animal: 'mole' },
  gemflower: { name: 'Gem flower', seedCost: 17000, stageSeconds: 54, reward: 31500, animal: 'salamander' },
  crystalfern: { name: 'Crystal fern', seedCost: 40000, stageSeconds: 77, reward: 73000, animal: 'armadillo' },
  geodetree: { name: 'Geode tree', seedCost: 73000, stageSeconds: 98, reward: 130000, animal: 'chinchilla' },

  candleflower: { name: 'Candle flower', seedCost: 0, stageSeconds: 28, reward: 7000, animal: 'spider' },
  ghostbell: { name: 'Ghost bell', seedCost: 22000, stageSeconds: 56, reward: 41000, animal: 'crow' },
  witchhat: { name: 'Witch-hat flower', seedCost: 52000, stageSeconds: 79, reward: 95000, animal: 'skunk' },
  spookytree: { name: 'Spooky tree', seedCost: 95000, stageSeconds: 100, reward: 169000, animal: 'monster' },

  rocketbud: { name: 'Rocket flower', seedCost: 0, stageSeconds: 29, reward: 9100, animal: 'alien' },
  planetflower: { name: 'Planet flower', seedCost: 29000, stageSeconds: 58, reward: 54000, animal: 'jellyfish' },
  cometbell: { name: 'Comet bell', seedCost: 68000, stageSeconds: 81, reward: 124000, animal: 'rover' },
  galaxytree: { name: 'Galaxy tree', seedCost: 124000, stageSeconds: 102, reward: 220000, animal: 'guineapig' },
}

export interface AnimalConfig {
  name: string
  moves: 'walk' | 'fly' | 'swim'
  /** Shown in the album once the animal has been found. */
  note: string
}

export const ANIMALS: Record<AnimalId, AnimalConfig> = {
  bunny: { name: 'Bunny', moves: 'walk', note: 'Loves carrots' },
  butterfly: { name: 'Butterfly', moves: 'fly', note: 'Loves tulips' },
  hedgehog: { name: 'Hedgehog', moves: 'walk', note: 'Loves strawberries' },
  bird: { name: 'Bird', moves: 'fly', note: 'Loves sunflowers' },
  mouse: { name: 'Mouse', moves: 'walk', note: 'Loves pumpkins' },
  fox: { name: 'Sleepy fox', moves: 'walk', note: 'Naps when all 5 plants bloom' },

  turtle: { name: 'Turtle', moves: 'walk', note: 'Loves watermelons' },
  flamingo: { name: 'Flamingo', moves: 'walk', note: 'Loves hibiscus' },
  parrot: { name: 'Parrot', moves: 'fly', note: 'Loves pineapples' },
  crab: { name: 'Crab', moves: 'walk', note: 'Loves coconuts' },
  dolphin: { name: 'Happy dolphin', moves: 'swim', note: 'Leaps when all 4 plants bloom' },

  penguin: { name: 'Penguin', moves: 'walk', note: 'Loves snowdrops' },
  reindeer: { name: 'Reindeer', moves: 'walk', note: 'Loves holly' },
  bear: { name: 'Polar bear cub', moves: 'walk', note: 'Loves frost roses' },
  owl: { name: 'Snowy owl', moves: 'fly', note: 'Loves little pines' },
  yeti: { name: 'Shy yeti', moves: 'walk', note: 'Waves when all 4 plants bloom' },

  snail: { name: 'Snail', moves: 'walk', note: 'Loves mushrooms' },
  raccoon: { name: 'Raccoon', moves: 'walk', note: 'Loves grapes' },
  squirrel: { name: 'Squirrel', moves: 'walk', note: 'Loves corn' },
  piglet: { name: 'Piglet', moves: 'walk', note: 'Loves apples' },
  dragon: { name: 'Little dragon', moves: 'walk', note: 'Puffs when all 4 plants bloom' },

  lamb: { name: 'Cloud lamb', moves: 'walk', note: 'Loves moonbells' },
  bat: { name: 'Fluffy bat', moves: 'fly', note: 'Loves lantern plants' },
  cat: { name: 'Moon cat', moves: 'walk', note: 'Loves star flowers' },
  axolotl: { name: 'Axolotl', moves: 'walk', note: 'Loves little moon trees' },
  unicorn: { name: 'Baby unicorn', moves: 'walk', note: 'Shines when all 4 plants bloom' },

  hamster: { name: 'Hamster', moves: 'walk', note: 'Loves gumdrops' },
  puppy: { name: 'Puppy', moves: 'walk', note: 'Loves lollipops' },
  bee: { name: 'Honey bee', moves: 'fly', note: 'Loves cupcakes' },
  alpaca: { name: 'Alpaca', moves: 'walk', note: 'Loves cotton candy' },
  gummybear: { name: 'Gummy bear', moves: 'walk', note: 'Wobbles when all 4 plants bloom' },

  monkey: { name: 'Monkey', moves: 'walk', note: 'Loves bananas' },
  frog: { name: 'Tree frog', moves: 'walk', note: 'Loves orchids' },
  toucan: { name: 'Toucan', moves: 'fly', note: 'Loves dragon fruit' },
  sloth: { name: 'Sloth', moves: 'walk', note: 'Loves cacao' },
  tiger: { name: 'Tiger cub', moves: 'walk', note: 'Purrs when all 4 plants bloom' },

  camel: { name: 'Camel', moves: 'walk', note: 'Loves cactus flowers' },
  gecko: { name: 'Gecko', moves: 'walk', note: 'Loves aloe' },
  meerkat: { name: 'Meerkat', moves: 'walk', note: 'Loves desert roses' },
  fennec: { name: 'Desert fox', moves: 'walk', note: 'Loves dates' },
  elephant: { name: 'Baby elephant', moves: 'walk', note: 'Splashes when all 4 plants bloom' },

  seal: { name: 'Seal pup', moves: 'walk', note: 'Loves seaweed' },
  seahorse: { name: 'Seahorse', moves: 'fly', note: 'Loves sea flowers' },
  octopus: { name: 'Octopus', moves: 'walk', note: 'Loves coral bushes' },
  otter: { name: 'Sea otter', moves: 'walk', note: 'Loves pearl shells' },
  whale: { name: 'Little whale', moves: 'swim', note: 'Sprays when all 4 plants bloom' },

  chick: { name: 'Chick', moves: 'walk', note: 'Loves cloud flowers' },
  panda: { name: 'Panda', moves: 'walk', note: 'Loves sun blooms' },
  peacock: { name: 'Peacock', moves: 'walk', note: 'Loves crystal roses' },
  swan: { name: 'Swan', moves: 'fly', note: 'Loves rainbow trees' },
  phoenix: { name: 'Little phoenix', moves: 'fly', note: 'Glows when all 4 plants bloom' },

  goat: { name: 'Little goat', moves: 'walk', note: 'Loves turnips' },
  hen: { name: 'Hen', moves: 'walk', note: 'Loves tomatoes' },
  cow: { name: 'Cow', moves: 'walk', note: 'Loves wheat' },
  pony: { name: 'Pony', moves: 'walk', note: 'Loves pears' },
  ducks: { name: 'Duck family', moves: 'swim', note: 'Paddles by when all 4 plants bloom' },

  redpanda: { name: 'Red panda', moves: 'walk', note: 'Loves bamboo' },
  crane: { name: 'Crane', moves: 'fly', note: 'Loves lotus flowers' },
  fawn: { name: 'Spotted fawn', moves: 'walk', note: 'Loves peonies' },
  tanuki: { name: 'Tanuki', moves: 'walk', note: 'Loves cherry blossoms' },
  koi: { name: 'Golden koi', moves: 'swim', note: 'Leaps when all 4 plants bloom' },

  zebra: { name: 'Zebra', moves: 'walk', note: 'Loves sun daisies' },
  giraffe: { name: 'Giraffe', moves: 'walk', note: 'Loves proteas' },
  hippo: { name: 'Hippo', moves: 'walk', note: 'Loves mangoes' },
  lion: { name: 'Lion cub', moves: 'walk', note: 'Loves baobabs' },
  rhino: { name: 'Little rhino', moves: 'walk', note: 'Stamps when all 4 plants bloom' },

  triceratops: { name: 'Triceratops', moves: 'walk', note: 'Loves giant ferns' },
  stegosaurus: { name: 'Stegosaurus', moves: 'walk', note: 'Loves hot peppers' },
  pterosaur: { name: 'Pterosaur', moves: 'fly', note: 'Loves fire lilies' },
  longneck: { name: 'Long-neck', moves: 'walk', note: 'Loves ginkgo leaves' },
  trex: { name: 'Baby T-rex', moves: 'walk', note: 'Roars when all 4 plants bloom' },

  wombat: { name: 'Wombat', moves: 'walk', note: 'Loves golden wattle' },
  kookaburra: { name: 'Kookaburra', moves: 'fly', note: 'Loves bottlebrush' },
  kangaroo: { name: 'Kangaroo', moves: 'walk', note: 'Loves waratahs' },
  koala: { name: 'Koala', moves: 'walk', note: 'Loves eucalyptus' },
  platypus: { name: 'Platypus', moves: 'walk', note: 'Dances when all 4 plants bloom' },

  ladybug: { name: 'Ladybug', moves: 'fly', note: 'Loves lucky clover' },
  caterpillar: { name: 'Caterpillar', moves: 'walk', note: 'Loves lavender' },
  dragonfly: { name: 'Dragonfly', moves: 'fly', note: 'Loves bluebells' },
  beetle: { name: 'Beetle', moves: 'walk', note: 'Loves foxgloves' },
  firefly: { name: 'Firefly', moves: 'fly', note: 'Lights up when all 4 plants bloom' },

  rubberduck: { name: 'Rubber duck', moves: 'walk', note: 'Loves pinwheels' },
  teddy: { name: 'Teddy bear', moves: 'walk', note: 'Loves button flowers' },
  balloondog: { name: 'Balloon dog', moves: 'walk', note: 'Loves balloon plants' },
  rockinghorse: { name: 'Rocking horse', moves: 'walk', note: 'Loves block trees' },
  robot: { name: 'Little robot', moves: 'walk', note: 'Beeps when all 4 plants bloom' },

  mole: { name: 'Mole', moves: 'walk', note: 'Loves glow mushrooms' },
  salamander: { name: 'Salamander', moves: 'walk', note: 'Loves gem flowers' },
  armadillo: { name: 'Armadillo', moves: 'walk', note: 'Loves crystal ferns' },
  chinchilla: { name: 'Chinchilla', moves: 'walk', note: 'Loves geode trees' },
  golem: { name: 'Little golem', moves: 'walk', note: 'Shines when all 4 plants bloom' },

  spider: { name: 'Fluffy spider', moves: 'walk', note: 'Loves candle flowers' },
  crow: { name: 'Crow', moves: 'fly', note: 'Loves ghost bells' },
  skunk: { name: 'Skunk', moves: 'walk', note: 'Loves witch-hat flowers' },
  monster: { name: 'Fluffy monster', moves: 'walk', note: 'Loves spooky trees' },
  ghost: { name: 'Friendly ghost', moves: 'fly', note: 'Giggles when all 4 plants bloom' },

  alien: { name: 'Little alien', moves: 'walk', note: 'Loves rocket flowers' },
  jellyfish: { name: 'Space jellyfish', moves: 'fly', note: 'Loves planet flowers' },
  rover: { name: 'Moon rover', moves: 'walk', note: 'Loves comet bells' },
  guineapig: { name: 'Space guinea pig', moves: 'walk', note: 'Loves galaxy trees' },
  stardragon: { name: 'Star dragon', moves: 'fly', note: 'Dances when all 4 plants bloom' },
}

export interface IslandConfig {
  name: string
  /** What grows here, cheapest first. */
  plants: readonly PlantId[]
  /** Visits only while every plant of the island is in bloom together. */
  secret: AnimalId
}

export const ISLANDS: Record<IslandId, IslandConfig> = {
  meadow: { name: 'Green meadow', plants: ['carrot', 'tulip', 'strawberry', 'sunflower', 'pumpkin'], secret: 'fox' },
  beach: { name: 'Sunny beach', plants: ['watermelon', 'hibiscus', 'pineapple', 'coconut'], secret: 'dolphin' },
  snow: { name: 'Snowy hill', plants: ['snowdrop', 'holly', 'frostrose', 'pine'], secret: 'yeti' },
  forest: { name: 'Autumn forest', plants: ['mushroom', 'grapes', 'corn', 'apple'], secret: 'dragon' },
  star: { name: 'Starry island', plants: ['moonbell', 'lantern', 'starflower', 'moontree'], secret: 'unicorn' },
  candy: { name: 'Candy island', plants: ['gumdrop', 'lollipop', 'cupcake', 'cottoncandy'], secret: 'gummybear' },
  jungle: { name: 'Wild jungle', plants: ['banana', 'orchid', 'dragonfruit', 'cacao'], secret: 'tiger' },
  desert: { name: 'Golden desert', plants: ['cactus', 'aloe', 'desertrose', 'datepalm'], secret: 'elephant' },
  coral: { name: 'Coral bay', plants: ['seaweed', 'anemone', 'coralbush', 'pearlshell'], secret: 'whale' },
  sky: { name: 'Rainbow sky', plants: ['cloudflower', 'sunbloom', 'crystalrose', 'rainbowtree'], secret: 'phoenix' },
  farm: { name: 'Happy farm', plants: ['turnip', 'tomato', 'wheat', 'peartree'], secret: 'ducks' },
  blossom: { name: 'Blossom garden', plants: ['bamboo', 'lotus', 'peony', 'cherrytree'], secret: 'koi' },
  savanna: { name: 'Wide savanna', plants: ['daisy', 'protea', 'mango', 'baobab'], secret: 'rhino' },
  dino: { name: 'Dinosaur valley', plants: ['fern', 'pepper', 'firelily', 'ginkgo'], secret: 'trex' },
  bush: { name: 'Koala woods', plants: ['wattle', 'bottlebrush', 'waratah', 'eucalyptus'], secret: 'platypus' },
  lavender: { name: 'Lavender hills', plants: ['clover', 'lavender', 'bluebell', 'foxglove'], secret: 'firefly' },
  toy: { name: 'Toy island', plants: ['pinwheel', 'buttonflower', 'balloonplant', 'blocktree'], secret: 'robot' },
  crystal: { name: 'Crystal cave', plants: ['glowshroom', 'gemflower', 'crystalfern', 'geodetree'], secret: 'golem' },
  spooky: { name: 'Spooky manor', plants: ['candleflower', 'ghostbell', 'witchhat', 'spookytree'], secret: 'ghost' },
  space: { name: 'Faraway planet', plants: ['rocketbud', 'planetflower', 'cometbell', 'galaxytree'], secret: 'stardragon' },
}

/** Every island is one level. Filling it with animals leads to the next. */
export const levelOf = (island: IslandId): number => ISLAND_IDS.indexOf(island) + 1

/** Every animal that can be met on an island, the secret one last. */
export const animalsOf = (island: IslandId): AnimalId[] => [
  ...ISLANDS[island].plants.map((id) => PLANTS[id].animal),
  ISLANDS[island].secret,
]

export const GAME = {
  startCoins: 0,
  /** Plots on each island. */
  plotCount: 9,
  /** Wait between a plant blooming and its animal setting off. */
  visitDelaySeconds: 5,
  /** How long the trip to the plant takes. The animal joins the album on arrival. */
  travelSeconds: 4,
  /** How often the game compares saved times with the clock. */
  tickMs: 250,
} as const
