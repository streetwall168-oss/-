/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import Dashboard from './screens/Dashboard';
import GameDetails from './screens/GameDetails';
import MafiaGame from './MafiaGame';
import { getGame } from './data/games';
import { GameArt } from './components/GameArt';

type Route =
  | { name: 'home' }
  | { name: 'details'; gameId: string }
  | { name: 'play'; gameId: string; roundTime: number };

const FAV_KEY = 'mughamara:favorites';

export default function App() {
  const [route, setRoute] = useState<Route>({ name: 'home' });
  const [favorites, setFavorites] = useState<Set<string>>(() => {
    try {
      return new Set<string>(JSON.parse(localStorage.getItem(FAV_KEY) || '[]'));
    } catch {
      return new Set();
    }
  });

  useEffect(() => {
    localStorage.setItem(FAV_KEY, JSON.stringify([...favorites]));
  }, [favorites]);

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [route.name]);

  const toggleFavorite = (id: string) =>
    setFavorites(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });

  return (
    <div dir="rtl">
      <AnimatePresence mode="wait">
        {route.name === 'home' && (
          <motion.div key="home" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <Dashboard
              favorites={favorites}
              onToggleFavorite={toggleFavorite}
              onOpenGame={gameId => setRoute({ name: 'details', gameId })}
            />
          </motion.div>
        )}

        {route.name === 'details' && (
          <motion.div key={`details-${route.gameId}`}>
          <GameDetails
            gameId={route.gameId}
            isFavorite={favorites.has(route.gameId)}
            onToggleFavorite={() => toggleFavorite(route.gameId)}
            onBack={() => setRoute({ name: 'home' })}
            onCreate={s => setRoute({ name: 'play', gameId: route.gameId, roundTime: s.roundTime })}
          />
          </motion.div>
        )}

        {route.name === 'play' && route.gameId === 'mafia' && (
          <motion.div key="play" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <MafiaGame
              initialDiscussionTime={route.roundTime * 60}
              onExit={() => setRoute({ name: 'details', gameId: 'mafia' })}
            />
          </motion.div>
        )}

        {route.name === 'play' && route.gameId !== 'mafia' && (
          <motion.div
            key="soon"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="min-h-screen bg-night text-white font-arabic flex flex-col items-center justify-center p-6 text-center"
          >
            <div className="w-40 h-40 rounded-3xl bg-white border-[3px] border-black shadow-brutal-lg p-4 halftone mb-6">
              <GameArt id={route.gameId} className="w-full h-full" />
            </div>
            <h2 className="text-3xl font-extrabold text-volt mb-2">{getGame(route.gameId).ar}</h2>
            <p className="text-white/70 mb-8 max-w-xs">غرفة اللعبة قيد التطوير. قريباً ستتمكن من لعبها هنا مع أصدقائك!</p>
            <button
              onClick={() => setRoute({ name: 'details', gameId: route.gameId })}
              className="h-14 px-8 rounded-2xl bg-gradient-to-l from-neon to-neon-2 border-[3px] border-black shadow-brutal font-extrabold text-lg"
            >
              رجوع
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
