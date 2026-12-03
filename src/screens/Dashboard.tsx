import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { Bell, Search, Star, Sparkles, Home, Heart, Trophy, Settings, Clock, Users, Dice5, Volume2, Vibrate, Globe, Moon, Info, Lock } from 'lucide-react';
import { CATEGORIES, GAMES, RESUME, getGame, type CategoryId } from '../data/games';
import { GameArt } from '../components/GameArt';

interface Props {
  onOpenGame: (id: string) => void;
  favorites: Set<string>;
  onToggleFavorite: (id: string) => void;
}

type Tab = 'home' | 'fav' | 'ach' | 'settings';

const ACHIEVEMENTS = [
  { id: 'first', title: 'أول مغامرة', desc: 'العب أول لعبة', emoji: '🎲', done: true },
  { id: 'mafia5', title: 'زعيم العصابة', desc: 'افز 5 مرات بدور المافيا', emoji: '🕶️', done: true },
  { id: 'detective', title: 'المحقق الذكي', desc: 'اكشف الجاسوس 3 مرات', emoji: '🔍', done: false, progress: 1, total: 3 },
  { id: 'night', title: 'ساهر الليل', desc: 'العب بعد منتصف الليل', emoji: '🌙', done: false, progress: 0, total: 1 },
  { id: 'social', title: 'اجتماعي', desc: 'العب مع 10 لاعبين مختلفين', emoji: '👥', done: false, progress: 6, total: 10 },
  { id: 'streak', title: 'سلسلة انتصارات', desc: 'افز 3 مرات متتالية', emoji: '🔥', done: false, progress: 2, total: 3 },
];

function Achievements() {
  const done = ACHIEVEMENTS.filter(a => a.done).length;
  return (
    <div className="mb-8">
      <div className="bg-white text-black border-[3px] border-black shadow-brutal rounded-2xl p-5 mb-4 flex items-center gap-4">
        <div className="w-16 h-16 rounded-2xl bg-volt border-[3px] border-black flex items-center justify-center text-3xl">🏆</div>
        <div className="flex-1">
          <div className="font-extrabold text-lg">إنجازاتي</div>
          <div className="text-sm text-black/60 font-semibold">{done} من {ACHIEVEMENTS.length} مكتملة</div>
          <div className="mt-2 h-3 rounded-full bg-black/10 border-2 border-black overflow-hidden">
            <div className="h-full bg-gradient-to-l from-teal to-volt" style={{ width: `${(done / ACHIEVEMENTS.length) * 100}%` }} />
          </div>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3">
        {ACHIEVEMENTS.map(a => (
          <div key={a.id} className={`rounded-2xl border-[3px] border-black p-4 ${a.done ? 'bg-white text-black shadow-brutal' : 'bg-white/5 text-white border-white/20'}`}>
            <div className="flex items-start justify-between mb-2">
              <span className={`w-11 h-11 rounded-xl border-2 border-black flex items-center justify-center text-2xl ${a.done ? 'bg-teal' : 'bg-white/10 grayscale'}`}>{a.emoji}</span>
              {!a.done && <Lock className="w-4 h-4 text-white/40" />}
            </div>
            <div className="font-extrabold text-sm">{a.title}</div>
            <div className={`text-[11px] font-semibold mt-0.5 ${a.done ? 'text-black/60' : 'text-white/50'}`}>{a.desc}</div>
            {!a.done && a.total && (
              <div className="mt-2">
                <div className="h-1.5 rounded-full bg-black/40 overflow-hidden">
                  <div className="h-full bg-neon" style={{ width: `${((a.progress ?? 0) / a.total) * 100}%` }} />
                </div>
                <div className="text-[10px] text-white/50 mt-1 tabular-nums">{a.progress}/{a.total}</div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function SettingRow({ Icon, label, value, onToggle }: { Icon: React.FC<any>; label: string; value?: boolean; onToggle?: () => void }) {
  return (
    <button onClick={onToggle} className="w-full flex items-center gap-3 py-3.5 text-right">
      <span className="w-10 h-10 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center"><Icon className="w-5 h-5 text-volt" /></span>
      <span className="flex-1 font-semibold">{label}</span>
      {value !== undefined && (
        <span className={`relative w-14 h-8 rounded-full border-[3px] border-black transition-colors ${value ? 'bg-teal' : 'bg-white/20'}`}>
          <span className={`absolute top-0.5 w-5 h-5 rounded-full bg-white border-2 border-black transition-all ${value ? 'right-7' : 'right-0.5'}`} />
        </span>
      )}
    </button>
  );
}

function SettingsPanel() {
  const [s, setS] = useState(() => {
    try { return { sound: true, haptics: true, dark: true, ...JSON.parse(localStorage.getItem('mughamara:settings') || '{}') }; }
    catch { return { sound: true, haptics: true, dark: true }; }
  });
  const set = (k: string) => () => setS((p: any) => { const n = { ...p, [k]: !p[k] }; localStorage.setItem('mughamara:settings', JSON.stringify(n)); return n; });
  return (
    <div className="mb-8">
      <div className="bg-white text-black border-[3px] border-black shadow-brutal rounded-2xl p-5 mb-4 flex items-center gap-4">
        <div className="w-16 h-16 rounded-2xl bg-neon border-[3px] border-black flex items-center justify-center text-3xl">🎮</div>
        <div>
          <div className="font-extrabold text-lg">لاعب المغامرة</div>
          <div className="text-sm text-black/60 font-semibold">المستوى 7 • ⭐ 1250</div>
        </div>
      </div>
      <div className="rounded-2xl bg-white/5 border border-white/10 px-4 divide-y divide-white/10 mb-4">
        <SettingRow Icon={Volume2} label="الأصوات" value={s.sound} onToggle={set('sound')} />
        <SettingRow Icon={Vibrate} label="الاهتزاز" value={s.haptics} onToggle={set('haptics')} />
        <SettingRow Icon={Moon} label="الوضع الليلي" value={s.dark} onToggle={set('dark')} />
      </div>
      <div className="rounded-2xl bg-white/5 border border-white/10 px-4 divide-y divide-white/10">
        <SettingRow Icon={Globe} label="اللغة: العربية" />
        <SettingRow Icon={Info} label="حول التطبيق • v2.0.0" />
      </div>
    </div>
  );
}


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

        {(tab === 'home' || tab === 'fav') && (<>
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
        </>)}

        {(tab === 'home' || tab === 'fav') && (<>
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
        </>)}

        {tab === 'ach' && <Achievements />}
        {tab === 'settings' && <SettingsPanel />}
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
