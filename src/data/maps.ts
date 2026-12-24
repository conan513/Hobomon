import { TileKind, ZoneId, ZoneMap } from '../types/game';
import { EXTENDED_WILD_TABLES } from './extendedCreatures';

// Legend for 16x11 top-down map collision & interaction strings:
// '#' = wall / building facade / fence / dense pine trees
// '.' = walkable solid ground (cobblestone / dirt / pier / terrace)
// 'G' = organic animated encounter node (blends into background, NO green box!)
// 'W' = water (non-walkable pond / cove)
// 'T' = yellow tram track (walkable)
// 'H' = Lángos-Gyógyközpont (full party heal!)
// 'S' = Nemzeti Dohánybolt / Trafik (opens shop!)
// 'R' = REpont Automata (gives 50-150 Ft bottle deposit!)
// 'N' = North portal
// 'D' = South (Down) portal
// 'E' = East portal
// 'A' = West (Left) portal

export function charToTile(ch: string): TileKind {
  switch (ch) {
    case '#':
      return 'wall';
    case 'G':
      return 'ambush';
    case 'W':
      return 'water';
    case 'T':
      return 'tram_track';
    case 'H':
      return 'heal_stand';
    case 'S':
      return 'shop_door';
    case 'R':
      return 'repont';
    case 'N':
      return 'portal_north';
    case 'D':
      return 'portal_south';
    case 'E':
      return 'portal_east';
    case 'A':
      return 'portal_west';
    default:
      return 'pavement';
  }
}

export function isTileWalkable(tile: TileKind): boolean {
  return tile !== 'wall' && tile !== 'water';
}

export const ZONES: Record<ZoneId, ZoneMap> = {
  blaha: {
    id: 'blaha',
    name: 'Blaha Lujza Tér & Aluljáró',
    subtitle: 'Felülnézetes pesti macskakő, 4-6-os sínek és alkonyati fények',
    recommendedLevels: 'Lv. 2–6',
    ambientTheme: 'urban',
    // Pixel-aligned with topdown_blaha_map_1798121213066.jpg (1376x768, 16x11):
    // Row 0: building roofs, awnings & park trees
    // Row 1: storefront facades blocked, arched tunnel doorway at (7,1) = North portal
    // Row 2: sidewalk in front of shops (H=4,2, S=6,2, R=10,2)
    // Row 3: side benches/fences, planter box (5,3), tram shelter & bench (9-10,3)
    // Rows 4-5: horizontal yellow tram tracks, East portal at (15,5)
    // Row 6: planter boxes (4-5,6), open south cobblestone plaza
    // Rows 7-9: diagonal wrought-iron fences, park benches & bushes
    grid: [
      '################',
      '##..###N####.###',
      '##..H.S...R.G.##',
      '#...G#...##.G..#',
      'TTTTTTTTTTTTTTTT',
      'TTTTTTTTTTTTTTTE',
      '...G##...G..G...',
      '##.G....G..G..##',
      '####.G...G...###',
      '####..G..G..####',
      '################'
    ],
    portals: [
      {
        direction: 'north',
        targetZone: 'hortobagy',
        targetX: 7,
        targetY: 8,
        label: 'Hortobágy felé'
      },
      {
        direction: 'east',
        targetZone: 'kobanya',
        targetX: 2,
        targetY: 6,
        label: 'Kőbánya-Alsó felé'
      }
    ],
    wildTable: [
      { speciesId: 'repontos_robi', weight: 30, minLv: 2, maxLv: 5 },
      { speciesId: 'toltottcigis_toni', weight: 28, minLv: 2, maxLv: 5 },
      { speciesId: 'harmonikas_huba', weight: 20, minLv: 3, maxLv: 5 },
      { speciesId: 'aluljaro_arpi', weight: 10, minLv: 3, maxLv: 5 },
      { speciesId: 'szotyis_sanyi', weight: 10, minLv: 3, maxLv: 5 },
      { speciesId: 'flakonos_feri', weight: 10, minLv: 3, maxLv: 5 },
      ...EXTENDED_WILD_TABLES.blaha
    ],
    npcs: [
      {
        id: 'prof_tibi',
        name: 'Professzor Tibi bácsi',
        role: 'Hungarikum-kutató',
        x: 3,
        y: 3,
        spriteVariant: 'prof',
        dialogue: [
          'Üdv a Blahán, ifjú Csövimon-mester! A macskakövön mozgó apró szélörvényes és füstös csomópontokra lépve vad utcai legendák bukkannak fel.',
          'Gyengítsd le őket harcban, majd kínáld meg őket Marék Aprópénzzel, Házi Töltött Cigivel vagy minőségi nevesített alkohollal!',
          'Fogadd el tőlem útravalónak ezt a 3 szál Házi Töltött Cigit! És figyeld a ritka, eltérő színű ★ Csillogó (Shiny) egyedeket is!'
        ],
        givesGiftItem: {
          itemId: 'toltott_cigi',
          count: 3,
          flagId: 'gift_prof_tibi'
        }
      },
      {
        id: 'bkk_zsolti',
        name: 'BKK Ellenőr Zsolti',
        role: 'Karszalagos Párbajozó',
        x: 10,
        y: 6,
        spriteVariant: 'inspector',
        dialogue: [
          'Jó napot, jegyeket, bérleteket, Csövimon-igazolványokat kérném felmutatni!',
          'Nincs lyukasztva a szakaszjegy?! Akkor bizony helyszíni párbaj következik!'
        ],
        trainerTeam: [
          { speciesId: 'kockasfulu_kalman', level: 4 },
          { speciesId: 'harmonikas_huba', level: 5 }
        ],
        rewardForint: 850
      },
      {
        id: 'lottozo_jolika',
        name: 'Sorsjegyes Jolika',
        role: 'Szerencse-szakértő',
        x: 6,
        y: 8,
        spriteVariant: 'villager',
        dialogue: [
          'Hallottad már? Minden fajnak létezik egy ritka, teljesen más színű ★ Csillogó (Shiny) változata!',
          'Alapból is egész jó eséllyel (~8%) bukkanhat fel Shiny lény, de ha veszel a Trafikban egy Szerencsepatkó Sorsjegyet, 25%-ra ugrik az esély!'
        ]
      }
    ]
  },

  kobanya: {
    id: 'kobanya',
    name: 'Kőbánya-Alsó & Talponálló Udvar',
    subtitle: 'Téglafalas udvar, gőzölgő csatornarácsok és éjszakai lámpafény',
    recommendedLevels: 'Lv. 5–10 (+ Kriptid Lv. 15)',
    ambientTheme: 'industrial',
    // Pixel-aligned with topdown_kobanya_map_1798121215758.jpg (1376x768, 16x11):
    // Rows 0-3: corrugated roof, brick warehouse facade & upper walkway railing
    // Row 4: crates/barrels/spool/bar counter blocked, wooden ladder (4,4) = North portal, dark pub door (9,4)
    // Row 5: left barrels (0-1,5), pub tables (7-8,5 & 13-15,5), bar counter landmarks (S=10,5, H=11,5, R=12,5)
    // Row 6: West exit (0,6), wooden terrace railing (7-9,6 & 12-15,6) with real open entry at cols 10-11
    // Rows 7-9: courtyard floor, standalone barrel (7,7), left brick wall & barrels (1,9), right stairs (14-15,8-9)
    // Row 10: crates, barrels, rope coil & lower iron railing
    grid: [
      '################',
      '################',
      '################',
      '################',
      '####N####.######',
      '##..G..##.SHR###',
      'A..G...###..####',
      '#..G...#..G....#',
      '#.G...G....G..##',
      '##...G.....G..##',
      '################'
    ],
    portals: [
      {
        direction: 'west',
        targetZone: 'blaha',
        targetX: 13,
        targetY: 5,
        label: 'Vissza a Blahára'
      },
      {
        direction: 'north',
        targetZone: 'matra_balaton',
        targetX: 7,
        targetY: 9,
        label: 'Mátra & Tihany felé'
      }
    ],
    wildTable: [
      { speciesId: 'kobanyai_karesz', weight: 28, minLv: 5, maxLv: 8 },
      { speciesId: 'kockasfulu_kalman', weight: 24, minLv: 5, maxLv: 8 },
      { speciesId: 'bevasarlokocsis_bandi', weight: 20, minLv: 6, maxLv: 9 },
      { speciesId: 'toltottcigis_toni', weight: 15, minLv: 5, maxLv: 8 },
      { speciesId: 'repontos_robi', weight: 13, minLv: 5, maxLv: 8 },
      { speciesId: 'kobanyai_szopofantom', weight: 3, minLv: 14, maxLv: 16 },
      ...EXTENDED_WILD_TABLES.kobanya
    ],
    npcs: [
      {
        id: 'kozter_geza',
        name: 'Közterületes Géza',
        role: 'Szigorú Járőr',
        x: 6,
        y: 6,
        spriteVariant: 'inspector',
        dialogue: [
          'Állj! Közterületen történő engedély nélküli Koccintós-fogyasztás gyanúja miatt intézkedem!',
          'Lássuk, mit tud a csapatod az én hivatali egységem ellen!'
        ],
        trainerTeam: [
          { speciesId: 'bevasarlokocsis_bandi', level: 7 },
          { speciesId: 'kobanyai_karesz', level: 8 }
        ],
        rewardForint: 1350
      },
      {
        id: 'shrine_szopofantom',
        name: 'Rozsdás Csepel Bicikli Oltár',
        role: 'Legendás Kriptid Helyszín',
        x: 14,
        y: 7,
        spriteVariant: 'cryptid_shrine',
        dialogue: [
          'A gőzölgő kőbányai udvar szélén egy magányos Csepel kerékpár csengője megszólal a félhomályban...',
          'Előlépett a városi legendák árnyéka: A KŐBÁNYAI SZOPÓFANTOM! Készítsd az Unicumot vagy a Tokaji Aszút!'
        ],
        cryptidEncounter: {
          speciesId: 'kobanyai_szopofantom',
          level: 15
        }
      }
    ]
  },

  hortobagy: {
    id: 'hortobagy',
    name: 'Hortobágyi Csárda Udvar & Rét',
    subtitle: 'Döngölt földút, aranyló pusztai fű és esti lámpás fénye',
    recommendedLevels: 'Lv. 8–13 (+ Kriptid Lv. 16)',
    ambientTheme: 'steppe',
    // Pixel-aligned with topdown_hortobagy_map_1798121216675.jpg (1376x768, 16x11):
    // Row 0: tall back wooden fence & thatched csárda roof
    // Row 1: left tree (0,1), bushes/vertical fence/cart/barrels/firewood/well (14,1), csárda door H (8,1)
    // Row 2: cobbled csárda courtyard separated from meadow by vertical fence (5,2), S=11,2, R=12,2
    // Row 3: picket fence, carts, lanterns & wood piles — real gateways ONLY at (8,3) & wooden arch (13,3)
    // Row 4: grass verge, bushes (5,4), lantern (10,4), bench/barrel (11-12,4)
    // Row 5: wide east-west dirt crossroads, East portal at (15,5)
    // Rows 6-9: pond water (W) bottom-left, boulder (6,6), lantern (9,7), bushes/right fence
    // Row 10: wooden bridge at (7-8,10) = South portal
    grid: [
      '################',
      '#...####H####.##',
      '##G..#....GSR..#',
      '##..####.####.##',
      '...G.#....###..#',
      '#..G.......G...E',
      '#.G...#...G.G..#',
      '#.WWWW...#G.G..#',
      '#.WWWWW..G.G...#',
      '#.WWWWW...#G..##',
      '#######DD#######'
    ],
    portals: [
      {
        direction: 'south',
        targetZone: 'blaha',
        targetX: 7,
        targetY: 2,
        label: 'Blaha Lujza Tér felé'
      },
      {
        direction: 'east',
        targetZone: 'matra_balaton',
        targetX: 2,
        targetY: 5,
        label: 'Mátra & Tihany felé'
      }
    ],
    wildTable: [
      { speciesId: 'bogracsos_bela', weight: 26, minLv: 8, maxLv: 11 },
      { speciesId: 'langoslovag_lajos', weight: 24, minLv: 8, maxLv: 12 },
      { speciesId: 'kurtoskalacsos_kelemen', weight: 22, minLv: 8, maxLv: 11 },
      { speciesId: 'pirosarany_pista', weight: 14, minLv: 9, maxLv: 12 },
      { speciesId: 'kannas_kazmer', weight: 11, minLv: 9, maxLv: 12 },
      { speciesId: 'rezfaszu_bagoly', weight: 3, minLv: 15, maxLv: 17 },
      ...EXTENDED_WILD_TABLES.hortobagy
    ],
    npcs: [
      {
        id: 'csardas_icuka',
        name: 'Csárdás Icuka néni',
        role: 'Bográcsbajnok',
        x: 9,
        y: 5,
        spriteVariant: 'shopkeeper',
        dialogue: [
          'Kóstoltad már a hortobágyi dupla fokhagymás pacalt, aranyom?',
          'Ha legyőzöd a konyhai brigádomat, fizetek egy tisztességes Fütyülősre valót!'
        ],
        trainerTeam: [
          { speciesId: 'bogracsos_bela', level: 10 },
          { speciesId: 'langoslovag_lajos', level: 11 },
          { speciesId: 'pirosarany_pista', level: 11, isShiny: true }
        ],
        rewardForint: 2100
      },
      {
        id: 'shrine_bagoly',
        name: 'Odvas Rézfa Szentély',
        role: 'Legendás Kriptid Helyszín',
        x: 3,
        y: 3,
        spriteVariant: 'cryptid_shrine',
        dialogue: [
          'A pusztai tölgy és a lámpások között fémes, rézcsengésű huhogás rázza meg az alkonyt...',
          'Leszállt eléd a magyar folklór rettegett kriptidje: A RÉZFASZÚ BAGOLY!'
        ],
        cryptidEncounter: {
          speciesId: 'rezfaszu_bagoly',
          level: 16
        }
      }
    ]
  },

  matra_balaton: {
    id: 'matra_balaton',
    name: 'Mátrai Fenyves & Tihanyi Stég',
    subtitle: 'Mohos erdei ösvény, holdfényes tisztás és türkiz Balaton-öböl',
    recommendedLevels: 'Lv. 11–18 (Kriptid Paradicsom)',
    ambientTheme: 'mystic',
    // Pixel-aligned with topdown_matra_balaton_map_1798121215896.jpg (1376x768, 16x11):
    // Dense pine forest, twisted roots, boulders & glowing stone lanterns (#)
    // Misty NW stone trail leads to Farkasember shrine (1,1) & H heal (3,2)
    // Pale sunlit stone clearing (cols 2-7, rows 4-6) connects to West portal (0,5) & wooden pier (8-10,5)
    // Turquoise Balaton water cove (W) surrounding pier; south stone trail leads to South portal (7-8,10)
    grid: [
      '################',
      '#..#############',
      '##.H############',
      '###.#####WW###W#',
      '##.S.G.#WWWWWWW#',
      'A...G......WWWW#',
      '###..GR.WWWWWWW#',
      '#####G..WWWWWWW#',
      '######..#W#WWW##',
      '#######..##WW###',
      '#######DD#######'
    ],
    portals: [
      {
        direction: 'west',
        targetZone: 'hortobagy',
        targetX: 13,
        targetY: 5,
        label: 'Hortobágy felé'
      },
      {
        direction: 'south',
        targetZone: 'kobanya',
        targetX: 4,
        targetY: 5,
        label: 'Kőbánya-Alsó felé'
      }
    ],
    wildTable: [
      { speciesId: 'blaha_baroja', weight: 22, minLv: 11, maxLv: 15 },
      { speciesId: 'kannas_kazmer', weight: 22, minLv: 11, maxLv: 15 },
      { speciesId: 'pirosarany_pista', weight: 20, minLv: 11, maxLv: 15 },
      { speciesId: 'langoslovag_lajos', weight: 16, minLv: 11, maxLv: 14 },
      { speciesId: 'kurtoskalacsos_kelemen', weight: 12, minLv: 11, maxLv: 14 },
      { speciesId: 'matrai_farkasember', weight: 4, minLv: 16, maxLv: 18 },
      { speciesId: 'balatoni_harcsaszorny', weight: 4, minLv: 16, maxLv: 18 },
      ...EXTENDED_WILD_TABLES.matra_balaton
    ],
    npcs: [
      {
        id: 'shrine_farkasember',
        name: 'Fanyűvő Sziklaoltár (Mátra)',
        role: 'Legendás Kriptid Helyszín',
        x: 1,
        y: 1,
        spriteVariant: 'cryptid_shrine',
        dialogue: [
          'A mohos fenyőgyökerek között kettétört fatörzsek és izzó vörös szempár jelzi a fenevad útját...',
          'Előugrott az árnyékból a legendás magyar kriptid: A MÁTRAI FARKASEMBER!'
        ],
        cryptidEncounter: {
          speciesId: 'matrai_farkasember',
          level: 17
        }
      },
      {
        id: 'shrine_harcsaszorny',
        name: 'Tihanyi Nádas Stég',
        role: 'Legendás Kriptid Helyszín',
        x: 10,
        y: 5,
        spriteVariant: 'cryptid_shrine',
        dialogue: [
          'A Balaton türkiz vize hirtelen felhabzik a fa stég mellett, és két méteres bajszok csapnak ki a hullámokból...',
          'Felbukkant a Tihanyi-kút ősi ura: A BALATONI HARCSASZÖRNY!'
        ],
        cryptidEncounter: {
          speciesId: 'balatoni_harcsaszorny',
          level: 18
        }
      }
    ]
  }
};

export const ZONE_ORDER: ZoneId[] = ['blaha', 'kobanya', 'hortobagy', 'matra_balaton'];
