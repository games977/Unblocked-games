import React from 'react';
import { Gamepad2, ShieldAlert, Code2, Heart } from 'lucide-react';

export const Footer = ({
  onTriggerPanic,
  onOpenJsonManager
}) => {
  return (
    <footer className="bg-slate-950 border-t-2 border-slate-800 text-slate-400 py-8 px-4 sm:px-6 lg:px-8 mt-12">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Brand Info */}
        <div className="flex items-center gap-3">
          <div className="p-2 bg-pink-600 rounded-xl text-white shadow-md shadow-pink-600/30">
            <Gamepad2 className="w-5 h-5" />
          </div>
          <div>
            <span className="text-base font-black italic tracking-tight text-slate-100 uppercase">
              UNBLOCKED VAULT
            </span>
            <p className="text-xs text-slate-500">
              High-performance iframe arcade powered by JSON catalog state.
            </p>
          </div>
        </div>

        {/* Footer Quick Action Buttons */}
        <div className="flex flex-wrap items-center gap-3 text-xs">
          <button
            onClick={onTriggerPanic}
            className="px-3.5 py-1.5 bg-slate-900 border border-slate-800 hover:border-rose-500/50 text-slate-300 hover:text-rose-400 rounded-full font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all"
          >
            <ShieldAlert className="w-3.5 h-3.5 text-rose-400" />
            <span>Panic Key (Esc x2)</span>
          </button>

          <button
            onClick={onOpenJsonManager}
            className="px-3.5 py-1.5 bg-slate-900 border border-slate-800 hover:border-cyan-500/50 text-slate-300 hover:text-cyan-400 rounded-full font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all"
          >
            <Code2 className="w-3.5 h-3.5 text-cyan-400" />
            <span>Edit Catalog JSON</span>
          </button>
        </div>

        {/* Copyright & Disclaimer */}
        <div className="text-center md:text-right text-[11px] text-slate-500 space-y-1">
          <p className="flex items-center justify-center md:justify-end gap-1">
            Built with <Heart className="w-3 h-3 text-pink-500 fill-pink-500" /> for unblocked browser arcade fun
          </p>
          <p>© {new Date().getFullYear()} Unblocked Vault. All games embedded via standard iframe web standards.</p>
        </div>

      </div>
    </footer>
  );
};
