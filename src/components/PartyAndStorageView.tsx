import React from 'react';
import { CREATURES } from '../data/creatures';
import { ITEMS } from '../data/items';
import { MOVES } from '../data/moves';
import { CreatureInstance } from '../types/game';
import { soundFx } from '../utils/sound';
import { BaitItemSprite, CreatureSprite } from './PixelSprites';
import { DualTypeBadges, TypeBadge } from './TypeBadge';

interface PartyAndStorageViewProps {
  party: CreatureInstance[];
  storage: CreatureInstance[];
  inventory: Record<string, number>;
  onSetLead: (index: number) => void;
  onMoveToStorage: (partyIndex: number) => void;
  onWithdrawFromStorage: (storageIndex: number) => void;
  onHealAllAtStand: () => void;
  onUseOutBattleHeal: (itemId: string, partyIndex: number) => void;
}

export const PartyAndStorageView: React.FC<PartyAndStorageViewProps> = ({
  party,
  storage,
  inventory,
  onSetLead,
  onMoveToStorage,
  onWithdrawFromStorage,
  onHealAllAtStand,
  onUseOutBattleHeal
}) => {
  const healItems = Object.values(ITEMS).filter((i) => i.category === 'heal');

  return (
    <div className="space-y-8">
      {/* Header & Quick Full Heal */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <h2 className="font-pixel text-xl sm:text-2xl text-amber-300">
            Aktív Csapat ({party.length}/6)
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            Az első helyen álló Csövimon lép pályára a harcok kezdetekor. Lv. 8 elérésekor a kezdő lények átalakulnak!
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            soundFx.playHeal();
            onHealAllAtStand();
          }}
          className="px-4 py-2 bg-emerald-700 hover:bg-emerald-600 text-white font-pixel text-xs border border-emerald-400 transition-colors whitespace-nowrap shrink-0"
        >
          Lángos-Pihenő (Teljes Gyógyítás)
        </button>
      </div>

      {/* Active Party Grid (max 6, single-level cards) */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {party.map((mon, idx) => {
          const sp = CREATURES[mon.speciesId];
          const caughtItem = ITEMS[mon.caughtWithItemId] || ITEMS.apropenz;
          const hpPct = Math.round((mon.currentHp / Math.max(1, mon.maxHp)) * 100);

          return (
            <div
              key={mon.uid}
              className="bg-[#18202c] border-2 border-slate-700 p-4 flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-start gap-4">
                  <div className="bg-gradient-to-b from-[#1a2438] to-[#0e141f] p-2 border border-slate-700 shrink-0">
                    <CreatureSprite
                      speciesId={mon.speciesId}
                      isShiny={mon.isShiny}
                      size={92}
                      rimTheme={sp.isLegendary ? 'mystic' : 'urban'}
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-xs text-slate-400 flex items-center flex-wrap gap-1.5">
                      <span>{idx === 0 ? '★ Kezdő Harcos' : `${idx + 1}. Csapattag`}</span>
                      {mon.isShiny && (
                        <span className="text-amber-300 font-semibold">· ★ Shiny</span>
                      )}
                    </div>
                    <h3 className="font-pixel text-base text-white truncate mt-0.5">
                      {sp.name}
                    </h3>
                    <div className="mt-1">
                      <DualTypeBadges primary={sp.type} secondary={sp.secondaryType} size="xs" />
                    </div>
                    <div className="text-xs font-mono-num text-slate-300 mt-1">
                      Lv. {mon.level} · TP {mon.xp}/{mon.nextLevelXp}
                    </div>

                    {/* HP Bar */}
                    <div className="mt-2">
                      <div className="h-2.5 bg-slate-900 border border-slate-700 overflow-hidden">
                        <div
                          className={`h-full transition-transform duration-200 origin-left ${
                            hpPct > 50
                              ? 'bg-emerald-500'
                              : hpPct > 20
                              ? 'bg-amber-500'
                              : 'bg-red-600'
                          }`}
                          style={{ transform: `scaleX(${hpPct / 100})` }}
                        />
                      </div>
                      <div className="flex justify-between text-[11px] font-mono-num text-slate-400 mt-1">
                        <span>
                          HP {mon.currentHp}/{mon.maxHp}
                        </span>
                        <span>
                          Tám {mon.atk} · Véd {mon.def} · Seb {mon.spd}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Moves summary as clean unboxed list */}
                <div className="mt-3 pt-3 border-t border-slate-800 text-xs text-slate-300 space-y-1">
                  <div className="text-[11px] text-slate-400">
                    Meggyőzve ezzel: <span className="text-amber-200">{caughtItem.shortName}</span> · Helyszín: {mon.caughtZone}
                  </div>
                  <div className="pt-1 flex flex-wrap gap-1.5 text-[11px] text-slate-300">
                    {mon.moves.map((m, mIdx) => {
                      const mv = MOVES[m.moveId];
                      if (!mv) return null;
                      return (
                        <span
                          key={`${m.moveId}-${mIdx}`}
                          className="inline-flex items-center gap-1 px-1.5 py-0.5 bg-[#12171f] border border-slate-800"
                        >
                          <TypeBadge type={mv.type} size="xs" short />
                          <span>{mv.name}</span>
                          <span className="text-slate-400 font-mono-num">
                            {m.currentPp}/{mv.maxPp}
                          </span>
                        </span>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Quick Heal & Team Ordering Actions */}
              <div className="pt-3 border-t border-slate-800 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  {idx !== 0 && (
                    <button
                      type="button"
                      onClick={() => {
                        soundFx.playSelect();
                        onSetLead(idx);
                      }}
                      className="px-3 py-1.5 bg-amber-600 hover:bg-amber-500 text-slate-950 text-xs font-semibold transition-colors whitespace-nowrap"
                    >
                      Élre állít
                    </button>
                  )}

                  {party.length > 1 && (
                    <button
                      type="button"
                      onClick={() => {
                        soundFx.playSelect();
                        onMoveToStorage(idx);
                      }}
                      className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-600 text-xs transition-colors whitespace-nowrap"
                    >
                      Raktárba küld
                    </button>
                  )}
                </div>

                {/* Quick food heal if injured */}
                {mon.currentHp < mon.maxHp && (
                  <div className="flex items-center gap-1">
                    {healItems.map((hi) => {
                      const qty = inventory[hi.id] || 0;
                      if (qty <= 0) return null;
                      if (hi.revive && mon.currentHp > 0) return null;
                      if (!hi.revive && mon.currentHp <= 0) return null;
                      return (
                        <button
                          key={hi.id}
                          type="button"
                          title={`${hi.name} használata (x${qty})`}
                          onClick={() => onUseOutBattleHeal(hi.id, idx)}
                          className="p-1.5 bg-emerald-900/60 hover:bg-emerald-800 border border-emerald-600/60 flex items-center gap-1 text-[11px] text-emerald-100 whitespace-nowrap"
                        >
                          <BaitItemSprite itemId={hi.id} size={18} />
                          <span className="font-mono-num">x{qty}</span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Kocsmapult Raktár (PC Storage Box) */}
      <div className="pt-6 border-t border-slate-800">
        <div className="mb-4">
          <h3 className="font-pixel text-lg text-amber-300">
            Kocsmapult Raktár ({storage.length} befogott tartalék)
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            Ha tele a 6 fős csapatod, az újonnan befogott lények és Kriptidek ide kerülnek pihenni.
          </p>
        </div>

        {storage.length === 0 ? (
          <div className="bg-[#18202c] border border-slate-800 p-6 text-sm text-slate-400">
            A Kocsmapult Raktár jelenleg üres. Fogj be több mint 6 Csövimont az aluljáróban vagy a vidéki zónákban!
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {storage.map((mon, sIdx) => {
              const sp = CREATURES[mon.speciesId];
              return (
                <div
                  key={mon.uid}
                  className="bg-[#18202c] border border-slate-700 p-3 flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <CreatureSprite
                      speciesId={mon.speciesId}
                      isShiny={mon.isShiny}
                      size={48}
                    />
                    <div className="min-w-0">
                      <div className="font-pixel text-xs text-white truncate">
                        {mon.isShiny ? '★ ' : ''}
                        {sp.name}
                      </div>
                      <div className="text-[11px] font-mono-num text-slate-400 mt-0.5 flex items-center gap-1 flex-wrap">
                        <span>Lv.{mon.level}</span>
                        <DualTypeBadges primary={sp.type} secondary={sp.secondaryType} size="xs" />
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    disabled={party.length >= 6}
                    onClick={() => {
                      soundFx.playSelect();
                      onWithdrawFromStorage(sIdx);
                    }}
                    className="px-2.5 py-1.5 bg-amber-600 hover:bg-amber-500 disabled:opacity-35 text-slate-950 text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
                  >
                    {party.length >= 6 ? 'Csapat tele' : 'Csapatba'}
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
