import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { Bell, Search, Star, Sparkles, Home, Heart, Trophy, Settings, Clock, Users, Dice5 } from 'lucide-react';
import { CATEGORIES, GAMES, RESUME, getGame, type CategoryId } from '../data/games';
import { GameArt } from '../components/GameArt';

interface Props {
  onOpenGame: (id: string) => void;
  favorites: Set<string>;
  onToggleFavorite: (id: string) => void;
}

type Tab = 'home' | 'fav' | 'ach' | 'settings';

export default function Dashboard({ onOpenGame, favorites, onToggleFavorite }: Props) {
  const [query, setQuery] = useState('');
  const [cat, setCat] = useState<CategoryId | null>(null);
  const [tab, setTab] = useState<Tab>('home');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GAMES.filter(g => {
      if (cat && !g.categories.includes(cat)) return false;
      if (tab === 'fav' && !favorites.has(g.id)) return false;
      if (!q) return true;
      return g.ar.includes(q) || g.en.toLowerCase().includes(q);
    });
  }, [query, cat, tab, favorites]);

  return (
    <div className="min-h-screen bg-night text-white font-arabic pb-28">
      {/* Background glow */}
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,122,0,0.18),transparent_55%),radial-gradient(ellipse_at_bottom,rgba(17,202,160,0.12),transparent_55%)]" />

      <div className="relative max-w-xl mx-auto px-4 pt-6">
        {/* Header */}
        <header className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-3">
            <motion.div
              animate={{ rotate: [0, -12, 12, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
              className="w-12 h-12 rounded-2xl bg-gradient-to-br from-volt to-neon-2 border-[3px] border-black shadow-brutal-sm flex items-center justify-center"
            >
              <Dice5 className="w-7 h-7 text-black" strokeWidth={2.5} />
            </motion.div>
            <h1 className="text-3xl font-extrabold tracking-tight">المغامرة</h1>
          </div>
          <div className="flex items-center gap-2">
            <button aria-label="الإشعارات" className="relative w-11 h-11 rounded-full bg-white/10 border border-white/15 backdrop-blur-md flex items-center justify-center">
              <Bell className="w-5 h-5" />
              <span className="absolute top-2.5 right-2.5 w-2.5 h-2.5 rounded-full bg-neon border-2 border-night" />
            </button>
            <div className="flex items-center gap-1.5 px-3 h-11 rounded-full bg-white/10 border border-white/15 backdrop-blur-md">
              <Star className="w-4 h-4 text-volt fill-volt" />
              <span className="text-volt font-bold tabular-nums">1250</span>
            </div>
          </div>
        </header>

        {/* Search */}
        <label className="flex items-center gap-3 w-full h-13 px-4 py-3.5 rounded-2xl bg-night-3/80 border border-white/10 mb-5 focus-within:border-volt/60 transition-colors">
          <Search className="w-5 h-5 text-white/50" />
          <input
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="ابحث عن لعبة..."
            className="bg-transparent flex-1 outline-none placeholder:text-white/40 text-sm"
          />
        </label>

        {/* Categories */}
        <div className="flex gap-2.5 overflow-x-auto no-scrollbar -mx-4 px-4 mb-7">
          {CATEGORIES.map(c => {
            const active = cat === c.id;
            return (
              <button
                key={c.id}
                onClick={() => setCat(active ? null : c.id)}
                className={`shrink-0 flex items-center gap-2 pl-4 pr-1.5 h-11 rounded-full border-2 font-semibold text-sm transition-all
                  ${active ? 'bg-teal text-black border-black shadow-brutal-sm' : 'bg-white/5 border-white/15 text-white'}`}
              >
                <span className={`w-8 h-8 rounded-full ${c.color} border-2 border-black flex items-center justify-center text-base`}>{c.emoji}</span>
                {c.label}
              </button>
            );
          })}
        </div>

        {/* Section header */}
        <div className="flex items-center gap-2 mb-4">
          <Star className="w-5 h-5 text-volt fill-volt" />
          <h2 className="text-xl font-extrabold text-volt">{tab === 'fav' ? 'المفضلة' : 'ألعاب مميزة'}</h2>
          <span className="text-white/40 text-xs mr-auto">{filtered.length} لعبة</span>
        </div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="bg-white text-black border-[3px] border-black shadow-brutal rounded-2xl p-8 text-center font-bold mb-8">
            لا توجد ألعاب مطابقة 🎲
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-8">
            {filtered.map((g, i) => (
              <motion.button
                key={g.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.04 }}
                whileTap={{ scale: 0.96, x: 2, y: 2 }}
                onClick={() => onOpenGame(g.id)}
                className="group relative text-right bg-white text-black border-[3px] border-black shadow-brutal rounded-2xl overflow-hidden"
              >
                <span
                  role="button"
                  aria-label="المفضلة"
                  onClick={e => { e.stopPropagation(); onToggleFavorite(g.id); }}
                  className="absolute top-2 left-2 z-10 w-8 h-8 rounded-full bg-white border-2 border-black flex items-center justify-center"
                >
                  <Heart className={`w-4 h-4 ${favorites.has(g.id) ? 'fill-neon text-neon' : ''}`} />
                </span>
                <div className="aspect-[4/3] halftone bg-white border-b-[3px] border-black flex items-center justify-center p-3">
                  <GameArt id={g.id} className="w-full h-full" />
                </div>
                <div className="p-3">
                  <div className="font-display text-[11px] uppercase tracking-wide text-black/60 leading-none mb-1">{g.en}</div>
                  <div className="font-extrabold text-base leading-tight mb-2">{g.ar}</div>
                  <div className="flex flex-wrap gap-1.5">
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-1 rounded-md bg-night text-white">
                      <Clock className="w-3 h-3" /> {g.duration[0]}-{g.duration[1]} د
                    </span>
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-1 rounded-md bg-night text-white">
                      <Users className="w-3 h-3" /> {g.players[0]}-{g.players[1]} لاعبين
                    </span>
                  </div>
                </div>
              </motion.button>
            ))}
          </div>
        )}

        {/* CTA */}
        <motion.button
          whileTap={{ scale: 0.98 }}
          onClick={() => onOpenGame('mafia')}
          className="w-full h-16 rounded-2xl bg-gradient-to-l from-neon to-neon-2 border-[3px] border-black shadow-brutal-lg text-white font-extrabold text-xl flex items-center justify-center gap-3 mb-8 relative overflow-hidden"
        >
          <span className="absolute inset-0 bg-neon blur-2xl opacity-60 -z-10" />
          <Sparkles className="w-6 h-6" />
          ابدأ اللعب
          <Sparkles className="w-6 h-6" />
        </motion.button>

        {/* Resume */}
        <div className="flex items-center gap-2 mb-3">
          <h2 className="text-lg font-extrabold">تابع اللعب</h2>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {RESUME.map(r => {
            const g = getGame(r.gameId);
            return (
              <button
                key={r.gameId}
                onClick={() => onOpenGame(g.id)}
                className="flex items-center gap-3 p-2.5 rounded-xl bg-white/5 border border-white/10 text-right"
              >
                <div className="w-12 h-12 shrink-0 rounded-lg bg-white border-2 border-black p-1">
                  <GameArt id={g.id} className="w-full h-full" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-bold truncate">{g.ar}</div>
                  <div className="mt-1.5 h-2 rounded-full bg-black/40 border border-black overflow-hidden">
                    <div className="h-full bg-gradient-to-l from-teal to-volt" style={{ width: `${r.progress}%` }} />
                  </div>
                  <div className="text-[10px] text-white/60 mt-1 tabular-nums">{r.progress}%</div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Bottom nav */}
      <nav className="fixed bottom-0 inset-x-0 z-40 bg-night-2/90 backdrop-blur-xl border-t border-white/10 pb-[env(safe-area-inset-bottom)]">
        <div className="max-w-xl mx-auto grid grid-cols-4 h-18 py-2">
          {([
            ['home', 'الرئيسية', Home],
            ['fav', 'المفضلة', Heart],
            ['ach', 'إنجازاتي', Trophy],
            ['settings', 'الإعدادات', Settings],
          ] as [Tab, string, React.FC<any>][]).map(([id, label, Icon]) => {
            const active = tab === id;
            return (
              <button key={id} onClick={() => setTab(id)} className="flex flex-col items-center justify-center gap-1">
                <span className={`w-11 h-8 rounded-full flex items-center justify-center transition-all ${active ? 'bg-neon text-black shadow-[0_0_18px_rgba(255,122,0,0.7)]' : 'text-white/60'}`}>
                  <Icon className="w-5 h-5" strokeWidth={active ? 2.5 : 2} />
                </span>
                <span className={`text-[11px] font-bold ${active ? 'text-neon' : 'text-white/60'}`}>{label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
