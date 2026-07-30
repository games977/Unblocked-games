import React from 'react';
import { Flame, Star, Clock, SortAsc, Filter, Tag } from 'lucide-react';

export const CATEGORIES = [
  'All',
  'Action',
  'Arcade',
  'Puzzle',
  'Retro',
  'Casual',
  'Sports',
  'Strategy'
];

export const CategoryNav = ({
  selectedCategory,
  onSelectCategory,
  selectedSort,
  onSelectSort,
  selectedTag,
  onSelectTag,
  availableTags
}) => {
  return (
    <div className="bg-slate-900/80 border-b-2 border-slate-800 py-3.5 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex flex-col gap-3">
        
        {/* Category Pills & Sort Dropdown */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          
          {/* Categories Horizontal Scroll */}
          <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0 no-scrollbar">
            {CATEGORIES.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => onSelectCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap ${
                    isActive
                      ? 'bg-cyan-500/20 text-cyan-400 border-2 border-cyan-400 shadow-[0_0_12px_rgba(6,182,212,0.35)] scale-102'
                      : 'bg-slate-800/80 text-slate-400 hover:text-slate-200 hover:bg-slate-800 border-2 border-slate-700/80'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Sort Controls */}
          <div className="flex items-center gap-2 self-end sm:self-auto shrink-0 text-xs">
            <span className="text-slate-400 flex items-center gap-1 font-bold uppercase tracking-wider text-[11px]">
              <Filter className="w-3.5 h-3.5 text-pink-400" /> Sort:
            </span>
            <div className="flex items-center bg-slate-800/90 border-2 border-slate-700 rounded-xl p-1">
              <button
                onClick={() => onSelectSort('popular')}
                className={`px-2.5 py-1 rounded-lg flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider transition-all ${
                  selectedSort === 'popular'
                    ? 'bg-cyan-500 text-slate-950 shadow-md font-black'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
                title="Sort by Most Plays"
              >
                <Flame className={`w-3 h-3 ${selectedSort === 'popular' ? 'text-slate-950' : 'text-amber-400'}`} />
                <span>Popular</span>
              </button>

              <button
                onClick={() => onSelectSort('rating')}
                className={`px-2.5 py-1 rounded-lg flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider transition-all ${
                  selectedSort === 'rating'
                    ? 'bg-cyan-500 text-slate-950 shadow-md font-black'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
                title="Sort by Highest Rating"
              >
                <Star className={`w-3 h-3 ${selectedSort === 'rating' ? 'text-slate-950 fill-slate-950' : 'text-yellow-400 fill-yellow-400'}`} />
                <span>Rating</span>
              </button>

              <button
                onClick={() => onSelectSort('newest')}
                className={`px-2.5 py-1 rounded-lg flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider transition-all ${
                  selectedSort === 'newest'
                    ? 'bg-cyan-500 text-slate-950 shadow-md font-black'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
                title="Sort by Recently Added"
              >
                <Clock className={`w-3 h-3 ${selectedSort === 'newest' ? 'text-slate-950' : 'text-pink-400'}`} />
                <span>Newest</span>
              </button>

              <button
                onClick={() => onSelectSort('title')}
                className={`px-2.5 py-1 rounded-lg flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider transition-all ${
                  selectedSort === 'title'
                    ? 'bg-cyan-500 text-slate-950 shadow-md font-black'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
                title="Sort Alphabetically"
              >
                <SortAsc className={`w-3 h-3 ${selectedSort === 'title' ? 'text-slate-950' : 'text-emerald-400'}`} />
                <span>A-Z</span>
              </button>
            </div>
          </div>

        </div>

        {/* Tag Filters Row */}
        {availableTags.length > 0 && (
          <div className="flex items-center gap-1.5 overflow-x-auto text-xs py-1 border-t border-slate-800 pt-2.5">
            <span className="text-slate-500 flex items-center gap-1 mr-1 shrink-0 font-bold uppercase text-[10px] tracking-wider">
              <Tag className="w-3 h-3 text-cyan-400" /> Tags:
            </span>
            {selectedTag && (
              <button
                onClick={() => onSelectTag(null)}
                className="px-2.5 py-0.5 bg-rose-500/20 text-rose-300 border border-rose-500/40 rounded-full text-[10px] font-bold uppercase tracking-wider hover:bg-rose-500/30 shrink-0"
              >
                ✕ Clear '{selectedTag}'
              </button>
            )}
            {availableTags.map((tag) => {
              const isSelected = selectedTag === tag;
              return (
                <button
                  key={tag}
                  onClick={() => onSelectTag(isSelected ? null : tag)}
                  className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider transition-all shrink-0 ${
                    isSelected
                      ? 'bg-pink-600 text-white font-black shadow-md border border-pink-400'
                      : 'bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-slate-200 border border-slate-700'
                  }`}
                >
                  #{tag}
                </button>
              );
            })}
          </div>
        )}

      </div>
    </div>
  );
};
