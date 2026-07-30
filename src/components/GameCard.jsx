import React, { useState } from 'react';
import { Star, Flame, Eye, Play, Gamepad2 } from 'lucide-react';

export const GameCard = ({
  game,
  onSelectGame,
  isFavorite,
  onToggleFavorite
}) => {
  const [imgError, setImgError] = useState(false);

  const formatNumber = (num) => {
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'k';
    }
    return num.toString();
  };

  return (
    <div 
      onClick={() => onSelectGame(game)}
      className="group relative bg-slate-800 p-2.5 rounded-2xl border-2 border-slate-700 hover:border-pink-500 transition-all duration-300 flex flex-col cursor-pointer transform hover:-translate-y-1 shadow-xl"
    >
      {/* Thumbnail Container */}
      <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-slate-900">
        {!imgError ? (
          <img
            src={game.thumbnail}
            alt={game.title}
            onError={() => setImgError(true)}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-purple-900/60 via-slate-900 to-slate-800 flex flex-col items-center justify-center p-4 text-center">
            <Gamepad2 className="w-10 h-10 text-pink-400 mb-1 animate-pulse" />
            <span className="text-xs font-bold text-slate-300 uppercase">{game.title}</span>
          </div>
        )}

        {/* Favorite Star Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(game.id);
          }}
          className={`absolute top-2 right-2 p-1.5 rounded-lg backdrop-blur-md transition-all z-10 ${
            isFavorite
              ? 'bg-yellow-400 text-slate-950 font-black shadow-lg shadow-yellow-400/40 border border-yellow-300'
              : 'bg-slate-900/80 hover:bg-slate-900 text-slate-300 hover:text-yellow-400 border border-slate-700/60'
          }`}
          title={isFavorite ? 'Remove from Saved' : 'Save Game'}
        >
          <Star className={`w-3.5 h-3.5 ${isFavorite ? 'fill-slate-950' : ''}`} />
        </button>

        {/* Featured Badge */}
        {game.featured && (
          <span className="absolute top-2 left-2 px-2 py-0.5 bg-yellow-400 text-slate-950 text-[10px] font-black rounded uppercase tracking-wider flex items-center gap-1 shadow-md">
            <Flame className="w-3 h-3 fill-slate-950" /> Featured
          </span>
        )}

        {/* Category Pill */}
        <span className="absolute bottom-2 left-2 px-2 py-0.5 bg-slate-950/90 backdrop-blur-md text-cyan-400 text-[10px] font-black rounded uppercase tracking-wider border border-cyan-500/30">
          {game.category}
        </span>

        {/* Hover Play Icon Overlay */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-slate-950/40 backdrop-blur-[2px]">
          <div className="w-12 h-12 rounded-full bg-pink-600 text-white flex items-center justify-center shadow-[0_0_20px_rgba(236,72,153,0.7)] border-2 border-pink-400 transform scale-75 group-hover:scale-100 transition-transform duration-300">
            <Play className="w-6 h-6 fill-white ml-0.5" />
          </div>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-2.5 flex flex-col flex-1 justify-between gap-2">
        <div>
          <h3 className="text-sm font-black uppercase tracking-tight text-slate-100 group-hover:text-cyan-400 transition-colors line-clamp-1">
            {game.title}
          </h3>
          <p className="text-[11px] text-slate-400 line-clamp-2 mt-1 leading-relaxed">
            {game.description}
          </p>
        </div>

        {/* Footer Meta */}
        <div className="flex items-center justify-between text-[11px] text-slate-400 border-t border-slate-700/60 pt-2 mt-1">
          <div className="flex items-center gap-1 text-yellow-400 font-bold">
            <Star className="w-3.5 h-3.5 fill-yellow-400" />
            <span>{game.rating.toFixed(1)}</span>
          </div>

          <div className="flex items-center gap-1 text-slate-400 font-bold uppercase text-[10px]">
            <Eye className="w-3.5 h-3.5 text-cyan-400" />
            <span>{formatNumber(game.plays)} plays</span>
          </div>
        </div>
      </div>
    </div>
  );
};
