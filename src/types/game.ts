export type CreatureType =
  | 'Átlag'
  | 'Paprika'
  | 'Fröccs'
  | 'Trafó'
  | 'Szotyi'
  | 'Fagyos'
  | 'Kocsmai'
  | 'Dohány'
  | 'Aszfalt'
  | 'Galamb'
  | 'Büro'
  | 'Rágcsáló'
  | 'Tégla'
  | 'Fantom'
  | 'Kriptid'
  | 'Aluljáró'
  | 'Bádog'
  | 'Hungarikum';

export type RarityTier = 'Kezdő' | 'Gyakori' | 'Ritka' | 'Legendás Kriptid';

export interface Move {
  id: string;
  name: string;
  type: CreatureType;
  power: number;
  accuracy: number;
  maxPp: number;
  healPercent?: number;
  atkBoost?: number;
  description: string;
  battleFlavor: string;
}

export interface PaletteMap {
  [symbol: string]: string;
}

export type VisualArchetype =
  | 'humanoid'
  | 'heavy'
  | 'hooded'
  | 'cryptid_beast'
  | 'avian'
  | 'aquatic'
  | 'phantom'
  | 'golem';

export type VisualHat =
  | 'beanie'
  | 'cap'
  | 'ushanka'
  | 'fedora'
  | 'hood'
  | 'crown'
  | 'flatcap'
  | 'chef'
  | 'helmet'
  | 'horns'
  | 'none';

export type VisualProp =
  | 'pet_bottle'
  | 'demijohn'
  | 'beer_mug'
  | 'cigarette'
  | 'coin_cup'
  | 'shopping_cart'
  | 'bogracs'
  | 'langos'
  | 'chimney_cake'
  | 'accordion'
  | 'checks'
  | 'scepter'
  | 'ikea_bag'
  | 'guitar'
  | 'umbrella'
  | 'broom'
  | 'radio'
  | 'sign'
  | 'lantern'
  | 'none';

export interface CreatureVisualConfig {
  archetype: VisualArchetype;
  hat: VisualHat;
  prop: VisualProp;
  hasBeard?: boolean;
  hasGlasses?: boolean;
  stripes?: boolean;
  scarfColor?: string;
  capeColor?: string;
  auraColor?: string;
  stageScale?: 1 | 2 | 3;
}

export interface CreatureSpecies {
  id: string;
  dexNumber: number;
  name: string;
  title: string;
  type: CreatureType;
  secondaryType?: CreatureType;
  rarity: RarityTier;
  isLegendary?: boolean;
  baseHp: number;
  baseAtk: number;
  baseDef: number;
  baseSpd: number;
  catchRate: number; // 15 (hard legendary) to 230 (easy common)
  evolvesTo?: string;
  evolvesFrom?: string;
  evolveLevel?: number;
  evolutionStage?: 1 | 2 | 3;
  visual?: CreatureVisualConfig;
  moves: string[];
  lore: string;
  favoriteDrink: string;
  normalPalette: PaletteMap;
  shinyPalette: PaletteMap;
  pixelGrid: string[];
}

export interface MoveInstance {
  moveId: string;
  currentPp: number;
}

export interface CreatureInstance {
  uid: string;
  speciesId: string;
  nickname?: string;
  level: number;
  xp: number;
  nextLevelXp: number;
  currentHp: number;
  maxHp: number;
  atk: number;
  def: number;
  spd: number;
  isShiny: boolean;
  caughtWithItemId: string;
  caughtZone: string;
  moves: MoveInstance[];
}

export type ItemCategory = 'capture' | 'heal' | 'charm';

export interface GameItem {
  id: string;
  name: string;
  shortName: string;
  category: ItemCategory;
  price: number;
  catchMultiplier?: number;
  guaranteedCatch?: boolean;
  healAmount?: number;
  revive?: boolean;
  restorePp?: boolean;
  description: string;
  throwFlavor?: string;
}

export type ZoneId = 'blaha' | 'kobanya' | 'hortobagy' | 'matra_balaton';

export type TileKind =
  | 'pavement'
  | 'wall'
  | 'ambush' // Aluljáró zug / Magas gaz / Ködös nádas (wild encounters)
  | 'water'
  | 'tram_track'
  | 'heal_stand' // Lángos-Gyógyközpont
  | 'shop_door' // Nemzeti Dohánybolt
  | 'repont' // REpont 50 Ft automata
  | 'portal_north'
  | 'portal_south'
  | 'portal_east'
  | 'portal_west'
  | 'shrine'; // Legendás Kriptid oltár/helyszín

export interface MapNpc {
  id: string;
  name: string;
  role: string;
  x: number;
  y: number;
  spriteVariant: 'prof' | 'inspector' | 'shopkeeper' | 'villager' | 'cryptid_shrine';
  dialogue: string[];
  healsParty?: boolean;
  opensShop?: boolean;
  givesGiftItem?: { itemId: string; count: number; flagId: string };
  trainerTeam?: { speciesId: string; level: number; isShiny?: boolean }[];
  rewardForint?: number;
  cryptidEncounter?: { speciesId: string; level: number };
}

export interface ZoneMap {
  id: ZoneId;
  name: string;
  subtitle: string;
  recommendedLevels: string;
  ambientTheme: 'urban' | 'industrial' | 'steppe' | 'mystic';
  grid: string[];
  wildTable: { speciesId: string; weight: number; minLv: number; maxLv: number }[];
  portals: {
    direction: 'north' | 'south' | 'east' | 'west';
    targetZone: ZoneId;
    targetX: number;
    targetY: number;
    label: string;
  }[];
  npcs: MapNpc[];
}

export interface CsovidexRecord {
  seen: boolean;
  caught: boolean;
  shinySeen: boolean;
  shinyCaught: boolean;
  countCaught: number;
}

export type ActiveTab = 'map' | 'party' | 'shop' | 'dex' | 'guide';

export interface BattleContext {
  kind: 'wild' | 'trainer' | 'cryptid';
  trainerId?: string;
  trainerName?: string;
  rewardForint?: number;
  enemyTeam: CreatureInstance[];
  enemyIndex: number;
  canCatch: boolean;
  canRun: boolean;
}
