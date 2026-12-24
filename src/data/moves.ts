import { Move } from '../types/game';
export { ALL_TYPES, TYPE_CHART, TYPE_META, getTypeEffectiveness } from './types';

export const MOVES: Record<string, Move> = {
  buszjegy_tarha: {
    id: 'buszjegy_tarha',
    name: 'Buszjegy Tarha',
    type: 'Átlag',
    power: 42,
    accuracy: 100,
    maxPp: 25,
    description: '"Tesa, Csepelre kéne még 190 forint!" Lelki és fizikai megingatás.',
    battleFlavor: 'bevetette a szívszorító Buszjegy Tarhát!'
  },
  szotyi_sorozat: {
    id: 'szotyi_sorozat',
    name: 'Szotyihéj Sorozat',
    type: 'Szotyi',
    power: 45,
    accuracy: 95,
    maxPp: 25,
    description: 'Géppuskaszerű napraforgóhéj-köpködés halálos pontossággal.',
    battleFlavor: 'precíziós Szotyihéj Sorozatot zúdított az ellenfélre!'
  },
  flakon_csapas: {
    id: 'flakon_csapas',
    name: 'Koccintós Fröccs',
    type: 'Fröccs',
    power: 46,
    accuracy: 95,
    maxPp: 20,
    description: 'Savas, szénsavas tablettásbor-hullám műanyag kannából.',
    battleFlavor: 'meglocsolta a terepet egy Koccintós Fröccsel!'
  },
  vonalkod_szkenner: {
    id: 'vonalkod_szkenner',
    name: 'REpont Ostor',
    type: 'Trafó',
    power: 55,
    accuracy: 95,
    maxPp: 18,
    description: 'Két teli Ikeás szatyornyi 50 forintos palackkal és vonalkód-szkennerrel mért csapás.',
    battleFlavor: 'meglendítette a zörgő, szikrázó REpontos zsákokat!'
  },
  fustfelho: {
    id: 'fustfelho',
    name: 'Szofi Füstköd',
    type: 'Dohány',
    power: 50,
    accuracy: 95,
    maxPp: 20,
    atkBoost: 1,
    description: 'Sűrű házi töltött dohányfüst, ami növeli a támadó önbizalmát is.',
    battleFlavor: 'gomolygó Szofi Füstködbe burkolta az aluljárót!'
  },
  potdij_csekk: {
    id: 'potdij_csekk',
    name: 'Helyszíni Pótdíj',
    type: 'Büro',
    power: 58,
    accuracy: 95,
    maxPp: 15,
    description: '12 000 forintos sárga csekk átnyújtása karszalaggal — azonnal sokkolja az elmét.',
    battleFlavor: 'kiállított egy könyörtelen Helyszíni Pótdíjat!'
  },
  bevasarlokocsi_roham: {
    id: 'bevasarlokocsi_roham',
    name: 'Teszkós Kocsi Roham',
    type: 'Bádog',
    power: 68,
    accuracy: 90,
    maxPp: 15,
    description: 'Ferde kerekű fém bevásárlókocsival végrehajtott páncélos roham.',
    battleFlavor: 'csikorgó kerekű Teszkós Kocsi Rohamot indított!'
  },
  harmonika_szolo: {
    id: 'harmonika_szolo',
    name: 'Nézését Járását',
    type: 'Galamb',
    power: 62,
    accuracy: 95,
    maxPp: 15,
    description: 'Végtelenített harmonikaszóló, amely szélviharral söpör végig a 4-6-os villamoson.',
    battleFlavor: 'teljes hangerőn rázendített a Nézését meg a járására!'
  },
  fokhagyma_pajzs: {
    id: 'fokhagyma_pajzs',
    name: 'Fokhagymás Kenés',
    type: 'Hungarikum',
    power: 35,
    accuracy: 100,
    maxPp: 12,
    healPercent: 0.3,
    description: 'Varázslatos fokhagymás lángos-aurás támadás, ami közben 30% HP-t gyógyít.',
    battleFlavor: 'bekente magát gyógyító fokhagymás olajjal és támadott!'
  },
  pacal_rotyogas: {
    id: 'pacal_rotyogas',
    name: 'Csülkös Pacal Ágyú',
    type: 'Paprika',
    power: 78,
    accuracy: 90,
    maxPp: 10,
    description: 'Forró bográcsos hungarikum csapás tűzforró pirospaprikás szafttal.',
    battleFlavor: 'forró Csülkös Pacal Ágyút zúdított a célpontra!'
  },
  kobanyai_tuske: {
    id: 'kobanyai_tuske',
    name: 'Tüskés Koccintás',
    type: 'Kocsmai',
    power: 64,
    accuracy: 95,
    maxPp: 15,
    atkBoost: 1,
    description: 'Kocsmai pofon és tüske kombinációja: sebez és megemeli a támadóerőt.',
    battleFlavor: 'lehúzott egy tüskét és lendületből támadott!'
  },
  kerites_szaggato: {
    id: 'kerites_szaggato',
    name: 'Házi Vegyespálinka',
    type: 'Dohány',
    power: 84,
    accuracy: 88,
    maxPp: 10,
    description: '72 fokos nagyapáti kerítésszaggató maró lehelet.',
    battleFlavor: 'bevetette a 72 fokos Házi Vegyespálinkát!'
  },
  aluljaro_kiraly: {
    id: 'aluljaro_kiraly',
    name: 'Blaha Császára',
    type: 'Aluljáró',
    power: 82,
    accuracy: 90,
    maxPp: 10,
    description: 'Az éjszakai aluljáró minden árnya és neoncsöve egyszerre sújt le.',
    battleFlavor: 'megidézte a Blaha Lujza tér sötét erejét!'
  },
  ptk_paragrafus: {
    id: 'ptk_paragrafus',
    name: 'Illetékbélyeg Vihar',
    type: 'Fagyos',
    power: 80,
    accuracy: 92,
    maxPp: 10,
    description: 'Jéghideg, hárompéldányos pecsétes hivatalos idézés.',
    battleFlavor: 'elszabadította a fagyos Illetékbélyeg Vihart!'
  },
  vedono_korty: {
    id: 'vedono_korty',
    name: 'Gyógyító Kortyolás',
    type: 'Fröccs',
    power: 0,
    accuracy: 100,
    maxPp: 10,
    healPercent: 0.45,
    atkBoost: 1,
    description: 'Visszatölti a max HP 45%-át és növeli a harci kedvet.',
    battleFlavor: 'tartott egy rövid pihenőt és visszanyerte az erejét!'
  },
  // Legendary Cryptid signature moves
  matrai_uvoltes: {
    id: 'matrai_uvoltes',
    name: 'Fanyűvő Üvöltés',
    type: 'Aluljáró',
    power: 92,
    accuracy: 92,
    maxPp: 10,
    atkBoost: 1,
    description: 'A Mátra gerincét megremegtető sötét kriptid ordítás.',
    battleFlavor: 'felüvöltött a Kékestető ködös éjszakájába!'
  },
  rez_huhogas: {
    id: 'rez_huhogas',
    name: 'Rézcsengő Huhogás',
    type: 'Bádog',
    power: 95,
    accuracy: 90,
    maxPp: 8,
    description: 'A Rézfaszú Bagoly hipnotikus, fémesen visszhangzó acélcsapása.',
    battleFlavor: 'fémesen kongó Rézcsengő Huhogással bénította a levegőt!'
  },
  tihanyi_orveny: {
    id: 'tihanyi_orveny',
    name: 'Tihanyi Mélységörvény',
    type: 'Kriptid',
    power: 90,
    accuracy: 92,
    maxPp: 10,
    healPercent: 0.2,
    description: 'A Balatoni Harcsaszörny őssárkány-hulláma, ami életerőt is szív.',
    battleFlavor: 'felkavarta a Tihanyi-kút feneketlen örvényét!'
  },
  kobanyai_arnyek: {
    id: 'kobanyai_arnyek',
    name: 'Biciklis Fantomsuhanás',
    type: 'Fantom',
    power: 94,
    accuracy: 95,
    maxPp: 10,
    description: 'A Kőbányai Szopófantom hangtalan kísérteties suhanása a sötét mellékutcából.',
    battleFlavor: 'átsuhant a ködön a legendás Csepel kerékpárral!'
  }
};
