import React from 'react';
import { Search, Gamepad2, Star, Code2, Plus, ShieldAlert } from 'lucide-react';

export const Header = ({
  totalGames,
  searchQuery,
  onSearchChange,
  showOnlyFavorites,
  onToggleFavorites,
  favoritesCount,
  onOpenJsonManager,
  onTriggerPanic,
  onOpenAddGame
}) => {
  return (
    <header className="sticky top-0 z-30 bg-slate-900/95 backdrop-blur-md border-b-4 border-cyan-500 shadow-2xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
        <div className="flex flex-col md:flex-row items-center justify-between gap-3">
          
          {/* Logo & Brand Title */}
          <div className="flex items-center justify-between w-full md:w-auto">
            <div 
              onClick={() => {
                onSearchChange('');
                if (showOnlyFavorites) onToggleFavorites();
              }}
              className="flex items-center gap-3 cursor-pointer group"
            >
              <div className="w-10 h-10 bg-gradient-to-br from-pink-500 via-purple-600 to-indigo-600 rounded-xl flex items-center justify-center text-white shadow-[0_0_15px_rgba(236,72,153,0.5)] transition-all duration-300 transform group-hover:scale-105">
                <Gamepad2 className="w-6 h-6" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-2xl font-black italic tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-pink-400 to-yellow-400 uppercase">
                    UNBLOCKED VAULT
                  </h1>
                  <span className="px-2 py-0.5 text-[10px] font-black bg-yellow-400 text-slate-950 rounded uppercase tracking-wider">
                    {totalGames} Games
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 font-bold tracking-wider uppercase">
                  JSON-Powered Iframe Arcade
                </p>
              </div>
            </div>

            {/* Mobile Panic Trigger */}
            <div className="flex md:hidden items-center gap-2">
              <button
                onClick={onTriggerPanic}
                title="Panic Button (Disguise Mode)"
                className="p-2 bg-rose-500/20 text-rose-400 hover:bg-rose-500/30 border border-rose-500/30 rounded-full text-xs flex items-center gap-1 font-bold"
              >
                <ShieldAlert className="w-4 h-4" />
                <span>Panic</span>
              </button>
            </div>
          </div>

          {/* Search bar */}
          <div className="relative w-full md:max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search unblocked games, tags, categories..."
              className="w-full pl-11 pr-16 py-2 bg-slate-800 border-2 border-slate-700 rounded-full text-sm text-slate-100 placeholder-slate-400 focus:outline-none focus:border-cyan-400 transition-all shadow-inner font-medium"
            />
            {searchQuery && (
              <button
                onClick={() => onSearchChange('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-bold text-slate-400 hover:text-white bg-slate-700/80 px-2 py-0.5 rounded-full uppercase"
              >
                Clear
              </button>
            )}
          </div>

          {/* Header Action Buttons */}
          <div className="flex items-center gap-2.5 w-full md:w-auto justify-end overflow-x-auto pb-1 md:pb-0">
            {/* Add Game Button */}
            <button
              onClick={onOpenAddGame}
              className="px-4 py-2 bg-pink-600 hover:bg-pink-500 text-white rounded-full font-bold text-xs uppercase tracking-wider border-b-4 border-pink-800 active:translate-y-0.5 transition-all shadow-lg shadow-pink-600/30 flex items-center gap-1.5 whitespace-nowrap"
            >
              <Plus className="w-4 h-4" />
              <span>Add Game</span>
            </button>

            {/* Favorites Filter */}
            <button
              onClick={onToggleFavorites}
              className={`px-3.5 py-2 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 border-2 transition-all whitespace-nowrap ${
                showOnlyFavorites
                  ? 'bg-yellow-400 border-yellow-500 text-slate-950 font-black shadow-[0_0_12px_rgba(250,204,21,0.4)]'
                  : 'bg-slate-800 border-slate-700 text-slate-300 hover:border-slate-500'
              }`}
            >
              <Star className={`w-3.5 h-3.5 ${showOnlyFavorites ? 'fill-slate-950 text-slate-950' : 'text-slate-400'}`} />
              <span>Saved ({favoritesCount})</span>
            </button>

            {/* JSON Catalog Manager */}
            <button
              onClick={onOpenJsonManager}
              className="px-3.5 py-2 bg-slate-800 border-2 border-slate-700 text-slate-200 hover:border-cyan-400 hover:text-cyan-400 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all whitespace-nowrap"
              title="Manage games.json catalog"
            >
              <Code2 className="w-3.5 h-3.5 text-cyan-400" />
              <span>JSON Catalog</span>
            </button>

            {/* Panic Mode Disguise Button */}
            <button
              onClick={onTriggerPanic}
              className="hidden md:flex px-3.5 py-2 bg-slate-800 border-2 border-rose-500/50 text-rose-400 hover:bg-rose-500/20 rounded-full text-xs font-bold uppercase tracking-wider items-center gap-1.5 transition-all whitespace-nowrap"
              title="Press Esc twice or click to show Google Drive disguise"
            >
              <ShieldAlert className="w-3.5 h-3.5 text-rose-400" />
              <span>Panic</span>
            </button>
          </div>

        </div>
      </div>
    </header>
  );
};
