import blahaBattle from '../assets/images/blaha_hd2d_battle_1798120738986.jpg';
import kobanyaBattle from '../assets/images/kobanya_arena_hd2d_1798122501338.jpg';
import hortobagyBattle from '../assets/images/hortobagy_hd2d_battle_1798120738998.jpg';
import matraBalatonBattle from '../assets/images/matra_balaton_hd2d_battle_1798120737494.jpg';
import topdownBlaha from '../assets/images/topdown_blaha_map_1798121213066.jpg';
import topdownKobanya from '../assets/images/topdown_kobanya_map_1798121215758.jpg';
import topdownHortobagy from '../assets/images/topdown_hortobagy_map_1798121216675.jpg';
import topdownMatraBalaton from '../assets/images/topdown_matra_balaton_map_1798121215896.jpg';
import titleBanner from '../assets/images/pixel_blaha_title_banner_1798119647268.jpg';
import { ZoneId } from '../types/game';

export const TITLE_BANNER_IMG = titleBanner;

export const BATTLE_BACKDROPS: Record<'urban' | 'industrial' | 'steppe' | 'mystic', string> = {
  urban: blahaBattle,
  industrial: kobanyaBattle,
  steppe: hortobagyBattle,
  mystic: matraBalatonBattle
};

export const OVERWORLD_BACKDROPS: Record<ZoneId, string> = {
  blaha: topdownBlaha,
  kobanya: topdownKobanya,
  hortobagy: topdownHortobagy,
  matra_balaton: topdownMatraBalaton
};

export interface ZoneLightingConfig {
  rimColor: string;
  ambientTint: string;
  shadowColor: string;
  particleType: 'city_dust' | 'steam_embers' | 'golden_embers' | 'fireflies';
  lamps: { xPct: number; yPct: number; radius: number; color: string; intensity: number }[];
  vignetteStrength: number;
}

export const ZONE_LIGHTING: Record<'urban' | 'industrial' | 'steppe' | 'mystic', ZoneLightingConfig> = {
  urban: {
    rimColor: 'rgba(255, 204, 102, 0.55)',
    ambientTint: 'rgba(18, 26, 48, 0.1)',
    shadowColor: 'rgba(10, 14, 28, 0.55)',
    particleType: 'city_dust',
    lamps: [
      { xPct: 0.495, yPct: 0.27, radius: 150, color: '255, 200, 100', intensity: 0.3 },
      { xPct: 0.69, yPct: 0.27, radius: 150, color: '255, 200, 100', intensity: 0.3 },
      { xPct: 0.42, yPct: 0.53, radius: 155, color: '255, 195, 95', intensity: 0.32 },
      { xPct: 0.68, yPct: 0.53, radius: 155, color: '255, 195, 95', intensity: 0.32 },
      { xPct: 0.28, yPct: 0.81, radius: 155, color: '255, 190, 90', intensity: 0.28 },
      { xPct: 0.73, yPct: 0.81, radius: 155, color: '255, 190, 90', intensity: 0.28 }
    ],
    vignetteStrength: 0.34
  },
  industrial: {
    rimColor: 'rgba(255, 148, 77, 0.55)',
    ambientTint: 'rgba(16, 20, 38, 0.12)',
    shadowColor: 'rgba(6, 9, 20, 0.62)',
    particleType: 'steam_embers',
    lamps: [
      { xPct: 0.175, yPct: 0.33, radius: 160, color: '255, 155, 65', intensity: 0.34 },
      { xPct: 0.38, yPct: 0.33, radius: 160, color: '255, 155, 65', intensity: 0.32 },
      { xPct: 0.51, yPct: 0.33, radius: 155, color: '255, 150, 60', intensity: 0.32 },
      { xPct: 0.87, yPct: 0.33, radius: 155, color: '255, 150, 60', intensity: 0.3 },
      { xPct: 0.26, yPct: 0.72, radius: 120, color: '186, 230, 253', intensity: 0.16 },
      { xPct: 0.75, yPct: 0.72, radius: 120, color: '186, 230, 253', intensity: 0.16 }
    ],
    vignetteStrength: 0.38
  },
  steppe: {
    rimColor: 'rgba(255, 188, 92, 0.6)',
    ambientTint: 'rgba(62, 28, 12, 0.08)',
    shadowColor: 'rgba(26, 14, 8, 0.48)',
    particleType: 'golden_embers',
    lamps: [
      { xPct: 0.095, yPct: 0.36, radius: 145, color: '255, 185, 85', intensity: 0.3 },
      { xPct: 0.47, yPct: 0.38, radius: 160, color: '255, 195, 95', intensity: 0.34 },
      { xPct: 0.66, yPct: 0.38, radius: 160, color: '255, 195, 95', intensity: 0.34 },
      { xPct: 0.6, yPct: 0.69, radius: 150, color: '255, 185, 80', intensity: 0.32 },
      { xPct: 0.93, yPct: 0.52, radius: 140, color: '255, 180, 80', intensity: 0.26 }
    ],
    vignetteStrength: 0.28
  },
  mystic: {
    rimColor: 'rgba(94, 234, 212, 0.58)',
    ambientTint: 'rgba(10, 22, 42, 0.12)',
    shadowColor: 'rgba(4, 10, 22, 0.56)',
    particleType: 'fireflies',
    lamps: [
      { xPct: 0.165, yPct: 0.35, radius: 135, color: '255, 210, 120', intensity: 0.28 },
      { xPct: 0.455, yPct: 0.42, radius: 145, color: '56, 189, 248', intensity: 0.32 },
      { xPct: 0.115, yPct: 0.72, radius: 135, color: '56, 189, 248', intensity: 0.28 },
      { xPct: 0.555, yPct: 0.79, radius: 135, color: '255, 200, 110', intensity: 0.28 },
      { xPct: 0.855, yPct: 0.18, radius: 130, color: '255, 210, 120', intensity: 0.24 }
    ],
    vignetteStrength: 0.34
  }
};
