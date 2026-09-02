import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ChevronRight, Share2, BarChart3, Clock, Users, Heart } from 'lucide-react';
import { getGame } from '../data/games';
import { GameArt, MafiaHero } from '../components/GameArt';

interface Props {
  gameId: string;
  onBack: () => void;
  onCreate: (settings: { players: number; roundTime: number; specialRoles: boolean; showRoles: boolean }) => void;
  isFavorite: boolean;
  onToggleFavorite: () => void;
}

const ROUND_TIMES = [15, 20, 30, 40, 60];

function Toggle({ on, onChange, label }: { on: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      onClick={() => onChange(!on)}
      className="flex items-center justify-between w-full py-3"
    >
      <span className="font-semibold">{label}</span>
      <span className={`relative w-14 h-8 rounded-full border-[3px] border-black transition-colors ${on ? 'bg-teal' : 'bg-white/20'}`}>
        <motion.span
          animate={{ x: on ? -24 : 0 }}
          transition={{ type: 'spring', stiffness: 500, damping: 30 }}
          className="absolute top-0.5 right-0.5 w-5 h-5 rounded-full bg-white border-2 border-black"
        />
      </span>
    </button>
  );
}

export default function GameDetails({ gameId, onBack, onCreate, isFavorite, onToggleFavorite }: Props) {
  const g = getGame(gameId);
  const [players, setPlayers] = useState(Math.min(10, g.players[1]));
  const [roundTime, setRoundTime] = useState(30);
  const [specialRoles, setSpecialRoles] = useState(true);
  const [showRoles, setShowRoles] = useState(false);

  const pct = ((players - g.players[0]) / (g.players[1] - g.players[0])) * 100;

  const share = async () => {
    const data = { title: `${g.ar} | المغامرة`, text: g.description, url: location.href };
    try {
      if (navigator.share) await navigator.share(data);
      else await navigator.clipboard.writeText(location.href);
    } catch { /* cancelled */ }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -30 }}
      className="min-h-screen bg-night text-white font-arabic pb-32"
    >
      {/* Hero */}
      <div className="relative bg-gradient-to-b from-night-3 to-night border-b-[3px] border-black overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:14px_14px]" />
        <div className="absolute top-0 inset-x-0 z-20 flex items-center justify-between px-4 pt-5 max-w-xl mx-auto">
          <button onClick={onBack} aria-label="رجوع" className="w-11 h-11 rounded-full bg-black/40 backdrop-blur-md border border-white/20 flex items-center justify-center">
            <ChevronRight className="w-6 h-6" />
          </button>
          <div className="flex gap-2">
            <button onClick={onToggleFavorite} aria-label="المفضلة" className="w-11 h-11 rounded-full bg-black/40 backdrop-blur-md border border-white/20 flex items-center justify-center">
              <Heart className={`w-5 h-5 ${isFavorite ? 'fill-neon text-neon' : ''}`} />
            </button>
            <button onClick={share} aria-label="مشاركة" className="w-11 h-11 rounded-full bg-black/40 backdrop-blur-md border border-white/20 flex items-center justify-center">
              <Share2 className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="relative max-w-xl mx-auto pt-20 px-4">
          {g.id === 'mafia' ? (
            <MafiaHero className="w-full h-56" />
          ) : (
            <div className="w-full h-56 flex items-center justify-center">
              <div className="w-44 h-44 rounded-3xl bg-white border-[3px] border-black shadow-brutal-lg p-4 halftone">
                <GameArt id={g.id} className="w-full h-full" />
              </div>
            </div>
          )}
          <div className="pb-6 pt-2">
            <div className="font-display text-4xl text-white leading-none">{g.en}</div>
            <div className="text-3xl font-extrabold text-volt mt-1">{g.ar}</div>
          </div>
        </div>
      </div>

      <div className="max-w-xl mx-auto px-4">
        {/* Stats */}
        <div className="grid grid-cols-3 gap-3 -mt-6 relative z-10 mb-6">
          {[
            { label: 'الصعوبة', value: g.difficulty, Icon: BarChart3 },
            { label: 'المدة', value: `${g.duration[0]} - ${g.duration[1]} دقيقة`, Icon: Clock },
            { label: 'اللاعبين', value: `${g.players[0]} - ${g.players[1]} لاعبين`, Icon: Users },
          ].map(({ label, value, Icon }) => (
            <div key={label} className="rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 p-3 text-center">
              <Icon className="w-5 h-5 mx-auto text-volt mb-1.5" />
              <div className="text-[11px] text-white/60 font-semibold">{label}</div>
              <div className="text-xs font-extrabold mt-0.5 leading-tight">{value}</div>
            </div>
          ))}
        </div>

        {/* Description */}
        <section className="bg-white text-black border-[3px] border-black shadow-brutal rounded-2xl p-5 mb-5">
          <h3 className="font-extrabold text-lg mb-2">وصف اللعبة</h3>
          <p className="text-sm leading-relaxed text-black/80">{g.description}</p>
        </section>

        {/* Rules */}
        <section className="bg-white text-black border-[3px] border-black shadow-brutal rounded-2xl p-5 mb-8">
          <h3 className="font-extrabold text-lg mb-3">طريقة اللعب</h3>
          <ol className="space-y-3">
            {g.rules.map((r, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="shrink-0 w-8 h-8 rounded-lg bg-volt border-2 border-black font-display text-sm flex items-center justify-center">{i + 1}</span>
                <span className="text-sm font-semibold leading-relaxed pt-1">{r}</span>
              </li>
            ))}
          </ol>
        </section>

        {/* Room setup */}
        <section className="mb-4">
          <h3 className="font-extrabold text-2xl mb-4">إنشاء لعبة جديدة</h3>

          <div className="flex items-center gap-3 p-3 rounded-2xl bg-white/5 border border-white/10 mb-6">
            <div className="w-14 h-14 rounded-xl bg-white border-2 border-black p-1.5 shrink-0">
              <GameArt id={g.id} className="w-full h-full" />
            </div>
            <div>
              <div className="text-[11px] text-white/50 font-semibold">اللعبة المختارة</div>
              <div className="font-extrabold">{g.ar} <span className="font-display text-xs text-white/60">{g.en}</span></div>
            </div>
            <span className="mr-auto text-[10px] font-bold px-2 py-1 rounded-md bg-teal text-black border-2 border-black">مختارة</span>
          </div>

          {/* Player slider */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-3">
              <span className="font-bold">عدد اللاعبين</span>
              <span className="font-display text-3xl text-volt tabular-nums">{players}</span>
            </div>
            <input
              type="range"
              min={g.players[0]}
              max={g.players[1]}
              value={players}
              onChange={e => setPlayers(Number(e.target.value))}
              className="brutal-range"
              style={{ ['--pct' as any]: `${pct}%` }}
            />
            <div className="flex justify-between text-xs text-white/50 font-bold mt-2 tabular-nums">
              <span>{g.players[0]}</span>
              <span>{g.players[1]}</span>
            </div>
          </div>

          {/* Round time */}
          <div className="mb-6">
            <div className="font-bold mb-3">وقت الجولة</div>
            <div className="flex gap-2 overflow-x-auto no-scrollbar -mx-4 px-4">
              {ROUND_TIMES.map(t => {
                const active = roundTime === t;
                return (
                  <button
                    key={t}
                    onClick={() => setRoundTime(t)}
                    className={`shrink-0 h-11 px-5 rounded-full border-[3px] border-black font-extrabold text-sm transition-all
                      ${active ? 'bg-neon text-white shadow-brutal-sm' : 'bg-white text-black'}`}
                  >
                    {t} د
                  </button>
                );
              })}
            </div>
          </div>

          {/* Toggles */}
          <div className="rounded-2xl bg-white/5 border border-white/10 px-4 divide-y divide-white/10">
            <div className="pt-3 text-[11px] text-white/50 font-semibold">خيارات إضافية</div>
            <Toggle on={specialRoles} onChange={setSpecialRoles} label="أدوار خاصة" />
            <Toggle on={showRoles} onChange={setShowRoles} label="عرض الأدوار" />
          </div>
        </section>
      </div>

      {/* Sticky CTA */}
      <div className="fixed bottom-0 inset-x-0 z-40 bg-gradient-to-t from-night via-night/95 to-transparent pt-6 pb-[max(1rem,env(safe-area-inset-bottom))] px-4">
        <div className="max-w-xl mx-auto">
          <motion.button
            whileTap={{ scale: 0.98 }}
            onClick={() => onCreate({ players, roundTime, specialRoles, showRoles })}
            className="w-full h-16 rounded-2xl bg-gradient-to-l from-neon to-neon-2 border-[3px] border-black shadow-brutal-lg text-white font-extrabold text-xl"
          >
            إنشاء اللعبة
          </motion.button>
          {!g.playable && (
            <p className="text-center text-[11px] text-white/50 mt-2">هذه اللعبة قيد التطوير — سيتم فتح غرفة تجريبية</p>
          )}
        </div>
      </div>
    </motion.div>
  );
}
