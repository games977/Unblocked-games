import React, { useState, useRef } from 'react';
import { ArrowLeft, Maximize2, Minimize2, RefreshCw, Star, Share2, Info, Eye, ExternalLink, AlertTriangle } from 'lucide-react';

export const GamePlayer = ({
  game,
  onClose,
  isFavorite,
  onToggleFavorite,
  onIncrementPlayCount
}) => {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [copied, setCopied] = useState(false);
  const [iframeKey, setIframeKey] = useState(0);
  const playerContainerRef = useRef(null);

  const toggleFullscreen = () => {
    if (!playerContainerRef.current) return;

    if (!document.fullscreenElement) {
      playerContainerRef.current.requestFullscreen().then(() => {
        setIsFullscreen(true);
      }).catch((err) => {
        console.error("Fullscreen error:", err);
      });
    } else {
      document.exitFullscreen().then(() => {
        setIsFullscreen(false);
      }).catch((err) => {
        console.error("Exit fullscreen error:", err);
      });
    }
  };

  const reloadIframe = () => {
    setIsLoading(true);
    setIframeKey((prev) => prev + 1);
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(game.iframeUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-4 animate-in fade-in duration-300">
      
      {/* Top Navigation Bar */}
      <div className="flex items-center justify-between gap-3 bg-slate-900/90 p-3 rounded-2xl border-2 border-slate-800 backdrop-blur-md">
        <button
          onClick={onClose}
          className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 hover:border-cyan-400 rounded-full font-bold text-xs uppercase tracking-wider flex items-center gap-2 transition-all"
        >
          <ArrowLeft className="w-4 h-4 text-cyan-400" />
          <span>Back to Vault</span>
        </button>

        <div className="flex items-center gap-2">
          <span className="px-3 py-1 bg-cyan-500/20 text-cyan-400 border border-cyan-500/40 rounded-full text-[10px] font-black uppercase tracking-wider">
            {game.category}
          </span>
          <h2 className="text-lg font-black italic uppercase tracking-tight text-slate-100 hidden sm:block truncate max-w-xs">
            {game.title}
          </h2>
        </div>

        <div className="flex items-center gap-2">
          {/* Favorite Toggle */}
          <button
            onClick={() => onToggleFavorite(game.id)}
            className={`p-2 rounded-xl border transition-all ${
              isFavorite
                ? 'bg-yellow-400 border-yellow-500 text-slate-950 font-black shadow-lg shadow-yellow-400/30'
                : 'bg-slate-800 border-slate-700 text-slate-300 hover:text-yellow-400'
            }`}
            title={isFavorite ? 'Saved to Favorites' : 'Save Game'}
          >
            <Star className={`w-4 h-4 ${isFavorite ? 'fill-slate-950' : ''}`} />
          </button>

          {/* Share Link */}
          <button
            onClick={handleCopyLink}
            className="p-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 hover:text-white rounded-xl transition-all relative"
            title="Copy Game Embed URL"
          >
            <Share2 className="w-4 h-4" />
            {copied && (
              <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 px-2 py-0.5 bg-cyan-500 text-slate-950 text-[10px] font-black rounded uppercase whitespace-nowrap shadow-md">
                Copied URL!
              </span>
            )}
          </button>

          {/* Open in External Tab */}
          <a
            href={game.iframeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 hover:text-cyan-400 rounded-xl transition-all"
            title="Open Iframe Direct Link"
          >
            <ExternalLink className="w-4 h-4" />
          </a>

          {/* Fullscreen Button */}
          <button
            onClick={toggleFullscreen}
            className="px-3 py-2 bg-pink-600 hover:bg-pink-500 text-white rounded-xl font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 shadow-md shadow-pink-600/30 transition-all"
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            <span className="hidden md:inline">{isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}</span>
          </button>
        </div>
      </div>

      {/* Main Game Screen & Iframe Container */}
      <div 
        ref={playerContainerRef}
        className="relative aspect-video w-full bg-slate-950 rounded-2xl overflow-hidden border-2 border-slate-800 shadow-2xl flex flex-col group"
      >
        {/* Loading Spinner */}
        {isLoading && (
          <div className="absolute inset-0 bg-slate-950/90 z-20 flex flex-col items-center justify-center p-6 text-center">
            <div className="w-12 h-12 border-4 border-pink-500 border-t-transparent rounded-full animate-spin mb-4" />
            <h3 className="text-lg font-black uppercase text-slate-100 tracking-wider">
              Loading {game.title}...
            </h3>
            <p className="text-xs text-slate-400 max-w-sm mt-1">
              Establishing unblocked iframe connection...
            </p>
          </div>
        )}

        {/* Reload Bar Floating Controls inside Fullscreen */}
        <div className="absolute top-3 right-3 z-30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-2 bg-slate-900/80 backdrop-blur-md p-1.5 rounded-xl border border-slate-700/80">
          <button
            onClick={reloadIframe}
            className="p-1.5 hover:bg-slate-800 rounded-lg text-slate-300 hover:text-white transition-colors"
            title="Reload Iframe Game"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
          <button
            onClick={toggleFullscreen}
            className="p-1.5 hover:bg-slate-800 rounded-lg text-slate-300 hover:text-white transition-colors"
            title="Toggle Fullscreen"
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
        </div>

        {/* The Game Iframe */}
        <iframe
          key={iframeKey}
          src={game.iframeUrl}
          title={game.title}
          className="w-full h-full border-0 flex-1 bg-white"
          onLoad={() => setIsLoading(false)}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; gamepad"
          allowFullScreen
          sandbox="allow-scripts allow-same-origin allow-popups allow-forms allow-modals"
        />
      </div>

      {/* Game Metadata & Control Details */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        
        {/* Left Column: Description & Controls */}
        <div className="lg:col-span-2 bg-slate-900/90 p-5 rounded-2xl border-2 border-slate-800 space-y-4">
          <div>
            <h3 className="text-xl font-black italic uppercase text-slate-100 tracking-tight mb-2 flex items-center gap-2">
              <Info className="w-5 h-5 text-cyan-400" /> Game Overview
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              {game.description}
            </p>
          </div>

          {game.controls && (
            <div className="p-3.5 bg-slate-800/80 border border-slate-700/80 rounded-xl">
              <h4 className="text-xs font-black uppercase text-pink-400 tracking-wider mb-1">
                How to Play / Controls
              </h4>
              <p className="text-xs text-slate-200 font-mono">
                {game.controls}
              </p>
            </div>
          )}

          {/* Tags */}
          <div className="flex flex-wrap items-center gap-2 pt-1">
            {game.tags.map((tag) => (
              <span 
                key={tag}
                className="px-2.5 py-1 bg-slate-800 text-slate-400 border border-slate-700 rounded-full text-[10px] font-bold uppercase tracking-wider"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>

        {/* Right Column: Stats & Security Info */}
        <div className="bg-slate-900/90 p-5 rounded-2xl border-2 border-slate-800 space-y-4 flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-black uppercase text-slate-400 tracking-wider mb-3">
              Game Statistics
            </h3>
            
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 bg-slate-800/80 rounded-xl border border-slate-700/80">
                <div className="flex items-center gap-1.5 text-yellow-400 mb-1">
                  <Star className="w-4 h-4 fill-yellow-400" />
                  <span className="text-xs font-black uppercase">Rating</span>
                </div>
                <span className="text-lg font-black text-slate-100">{game.rating.toFixed(1)} / 5.0</span>
              </div>

              <div className="p-3 bg-slate-800/80 rounded-xl border border-slate-700/80">
                <div className="flex items-center gap-1.5 text-cyan-400 mb-1">
                  <Eye className="w-4 h-4" />
                  <span className="text-xs font-black uppercase">Total Plays</span>
                </div>
                <span className="text-lg font-black text-slate-100">{game.plays}</span>
              </div>
            </div>
          </div>

          <div className="p-3 bg-slate-950/60 border border-slate-800 rounded-xl flex items-start gap-2.5">
            <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <p className="text-[11px] text-slate-400 leading-snug">
              If an iframe game fails to load due to X-Frame or CORS restrictions, try using a raw GitHub pages link, itch.io embed URL, or Netlify app link.
            </p>
          </div>
        </div>

      </div>

    </div>
  );
};
