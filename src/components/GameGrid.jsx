import React from 'react';
import { GameCard } from './GameCard';
import { Gamepad2, Flame, SearchX, Plus } from 'lucide-react';

export const GameGrid = ({
  games,
  onSelectGame,
  favorites,
  onToggleFavorite,
  isFiltered,
  onOpenAddGame
}) => {
  const featuredGames = games.filter((g) => g.featured);
  const regularGames = isFiltered ? games : games.filter((g) => !g.featured);

  if (games.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 px-4 text-center">
        <div className="p-4 bg-slate-800 rounded-2xl border-2 border-slate-700 mb-4 text-pink-400 shadow-xl">
          <SearchX className="w-12 h-12" />
        </div>
        <h3 className="text-xl font-black italic uppercase tracking-wider text-slate-100 mb-1">
          No Games Found
        </h3>
        <p className="text-xs text-slate-400 max-w-md mb-6 font-medium">
          We couldn't find any games matching your current search or category filter. Try clearing filters or add your own custom iframe game!
        </p>
        <button
          onClick={onOpenAddGame}
          className="px-5 py-2.5 bg-pink-600 hover:bg-pink-500 text-white rounded-full font-bold text-xs uppercase tracking-wider border-b-4 border-pink-800 active:translate-y-0.5 transition-all shadow-lg shadow-pink-600/30 flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          <span>Add Custom Iframe Game</span>
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      
      {/* Featured Section (Shown when no search/filters active) */}
      {!isFiltered && featuredGames.length > 0 && (
        <section>
          <div className="flex items-center justify-between mb-4 border-b-2 border-slate-800 pb-2">
            <div className="flex items-center gap-2">
              <div className="p-1.5 bg-yellow-400/20 text-yellow-400 rounded-xl border border-yellow-400/40">
                <Flame className="w-4 h-4 fill-yellow-400" />
              </div>
              <h2 className="text-lg font-black italic tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-pink-400 to-purple-400 uppercase">
                Trending & Featured
              </h2>
            </div>
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Handpicked top picks</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {featuredGames.map((game) => (
              <GameCard
                key={game.id}
                game={game}
                onSelectGame={onSelectGame}
                isFavorite={favorites.includes(game.id)}
                onToggleFavorite={onToggleFavorite}
              />
            ))}
          </div>
        </section>
      )}

      {/* Main Catalog Grid */}
      <section>
        <div className="flex items-center justify-between mb-4 border-b-2 border-slate-800 pb-2">
          <div className="flex items-center gap-2">
            <div className="p-1.5 bg-cyan-500/20 text-cyan-400 rounded-xl border border-cyan-500/40">
              <Gamepad2 className="w-4 h-4" />
            </div>
            <h2 className="text-lg font-black italic tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-pink-400 to-yellow-400 uppercase">
              {isFiltered ? 'Search Results' : 'All Games Catalog'}
            </h2>
          </div>
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
            Showing {games.length} {games.length === 1 ? 'game' : 'games'}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {regularGames.map((game) => (
            <GameCard
              key={game.id}
              game={game}
              onSelectGame={onSelectGame}
              isFavorite={favorites.includes(game.id)}
              onToggleFavorite={onToggleFavorite}
            />
          ))}
        </div>
      </section>

    </div>
  );
};
