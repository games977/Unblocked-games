import React, { useState } from 'react';
import { X, Code2, Download, Upload, Check, AlertCircle, Copy, RefreshCw } from 'lucide-react';
import { CATEGORIES } from './CategoryNav';

export const JsonManagerModal = ({
  isOpen,
  onClose,
  games,
  onSaveCatalog,
  onResetToDefault,
  isAddGameOpen,
  onCloseAddGame,
  onAddGame
}) => {
  if (!isOpen && !isAddGameOpen) return null;

  // JSON Catalog Editor State
  const [jsonText, setJsonText] = useState(() => JSON.stringify(games, null, 2));
  const [jsonError, setJsonError] = useState(null);
  const [copied, setCopied] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);

  // Add Custom Game Form State
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState('Arcade');
  const [newIframeUrl, setNewIframeUrl] = useState('');
  const [newDescription, setNewDescription] = useState('');
  const [newThumbnail, setNewThumbnail] = useState('');
  const [newControls, setNewControls] = useState('');
  const [newTags, setNewTags] = useState('Action, Iframe');

  if (isOpen) {
    const handleSaveJson = () => {
      try {
        const parsed = JSON.parse(jsonText);
        if (!Array.isArray(parsed)) {
          setJsonError('JSON must be an array of game objects.');
          return;
        }
        onSaveCatalog(parsed);
        setJsonError(null);
        setSavedSuccess(true);
        setTimeout(() => setSavedSuccess(false), 2000);
      } catch (err) {
        setJsonError(err.message || 'Invalid JSON syntax');
      }
    };

    const handleCopyJson = () => {
      navigator.clipboard.writeText(jsonText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    };

    const handleFileUpload = (e) => {
      const file = e.target.files?.[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onload = (event) => {
        try {
          const content = event.target?.result;
          const parsed = JSON.parse(content);
          if (Array.isArray(parsed)) {
            setJsonText(JSON.stringify(parsed, null, 2));
            setJsonError(null);
          } else {
            setJsonError('Uploaded file must contain a JSON array of games.');
          }
        } catch (err) {
          setJsonError('Failed to parse uploaded JSON file.');
        }
      };
      reader.readAsText(file);
    };

    const handleDownloadJson = () => {
      const blob = new Blob([jsonText], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'games.json';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    };

    return (
      <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
        <div className="bg-slate-900 border-2 border-slate-800 rounded-2xl w-full max-w-4xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
          
          {/* Modal Header */}
          <div className="p-4 bg-slate-900 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="p-2 bg-cyan-500/20 text-cyan-400 rounded-xl border border-cyan-500/30">
                <Code2 className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-black uppercase text-slate-100 tracking-wide">
                  games.json Catalog Manager
                </h3>
                <p className="text-xs text-slate-400">
                  Edit, import, export, or reset the full game catalog JSON structure.
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-xl transition-all"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Modal Content: JSON Editor */}
          <div className="p-4 flex-1 overflow-hidden flex flex-col gap-3">
            
            {/* Top Tools Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-2">
                <label className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-xl font-bold uppercase tracking-wider flex items-center gap-1.5 cursor-pointer transition-all">
                  <Upload className="w-3.5 h-3.5 text-pink-400" />
                  <span>Import JSON</span>
                  <input type="file" accept=".json" onChange={handleFileUpload} className="hidden" />
                </label>

                <button
                  onClick={handleDownloadJson}
                  className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-xl font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all"
                >
                  <Download className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Export JSON</span>
                </button>

                <button
                  onClick={handleCopyJson}
                  className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-xl font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all"
                >
                  <Copy className="w-3.5 h-3.5 text-yellow-400" />
                  <span>{copied ? 'Copied!' : 'Copy'}</span>
                </button>
              </div>

              <button
                onClick={() => {
                  onResetToDefault();
                  setJsonText(JSON.stringify(games, null, 2));
                  setJsonError(null);
                }}
                className="px-3 py-1.5 bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 border border-rose-500/30 rounded-xl font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Reset Defaults</span>
              </button>
            </div>

            {/* Error banner */}
            {jsonError && (
              <div className="p-3 bg-rose-500/20 border border-rose-500/40 rounded-xl text-rose-200 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
                <span>{jsonError}</span>
              </div>
            )}

            {/* Success banner */}
            {savedSuccess && (
              <div className="p-3 bg-emerald-500/20 border border-emerald-500/40 rounded-xl text-emerald-200 text-xs flex items-center gap-2">
                <Check className="w-4 h-4 shrink-0 text-emerald-400" />
                <span>Catalog updated successfully!</span>
              </div>
            )}

            {/* Textarea Code Editor */}
            <textarea
              value={jsonText}
              onChange={(e) => setJsonText(e.target.value)}
              className="w-full flex-1 bg-slate-950 border-2 border-slate-800 rounded-xl p-4 font-mono text-xs text-emerald-400 focus:outline-none focus:border-cyan-500 resize-none leading-relaxed"
              placeholder="Paste or write valid games JSON array here..."
              spellCheck={false}
            />
          </div>

          {/* Modal Footer */}
          <div className="p-4 bg-slate-900 border-t border-slate-800 flex items-center justify-end gap-3">
            <button
              onClick={onClose}
              className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs font-bold uppercase tracking-wider transition-all"
            >
              Cancel
            </button>
            <button
              onClick={handleSaveJson}
              className="px-5 py-2 bg-pink-600 hover:bg-pink-500 text-white rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 shadow-lg shadow-pink-600/30 transition-all"
            >
              <Check className="w-4 h-4" />
              <span>Apply Changes</span>
            </button>
          </div>

        </div>
      </div>
    );
  }

  // Add Custom Game Form Modal
  if (isAddGameOpen) {
    const handleAddSubmit = (e) => {
      e.preventDefault();
      if (!newTitle.trim() || !newIframeUrl.trim()) return;

      const tagArray = newTags
        .split(',')
        .map((t) => t.trim())
        .filter((t) => t.length > 0);

      const createdGame = {
        id: 'custom-' + Date.now(),
        title: newTitle.trim(),
        category: newCategory,
        description: newDescription.trim() || 'Custom unblocked iframe game.',
        thumbnail: newThumbnail.trim() || 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=500&auto=format&fit=crop&q=60',
        iframeUrl: newIframeUrl.trim(),
        controls: newControls.trim() || 'Mouse and Keyboard controls.',
        rating: 5.0,
        plays: 1,
        featured: false,
        tags: tagArray.length > 0 ? tagArray : ['Custom', 'Iframe'],
        addedAt: new Date().toISOString().split('T')[0]
      };

      onAddGame(createdGame);
      onCloseAddGame();

      // Reset Form
      setNewTitle('');
      setNewIframeUrl('');
      setNewDescription('');
      setNewThumbnail('');
      setNewControls('');
    };

    return (
      <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
        <div className="bg-slate-900 border-2 border-slate-800 rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
          
          {/* Modal Header */}
          <div className="p-4 bg-slate-900 border-b border-slate-800 flex items-center justify-between">
            <h3 className="text-lg font-black uppercase text-slate-100 tracking-wide flex items-center gap-2">
              <Code2 className="w-5 h-5 text-pink-400" /> Add Custom Iframe Game
            </h3>
            <button
              onClick={onCloseAddGame}
              className="p-1.5 text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-xl transition-all"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleAddSubmit} className="p-5 space-y-4 text-xs">
            <div>
              <label className="block text-slate-300 font-bold uppercase mb-1">Game Title *</label>
              <input
                type="text"
                required
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="e.g. Slope Unblocked 3D"
                className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 focus:outline-none focus:border-cyan-400 font-medium"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-slate-300 font-bold uppercase mb-1">Category</label>
                <select
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 focus:outline-none focus:border-cyan-400 font-medium"
                >
                  {CATEGORIES.filter(c => c !== 'All').map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-slate-300 font-bold uppercase mb-1">Tags (Comma Separated)</label>
                <input
                  type="text"
                  value={newTags}
                  onChange={(e) => setNewTags(e.target.value)}
                  placeholder="3D, Runner, Fast"
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 focus:outline-none focus:border-cyan-400 font-medium"
                />
              </div>
            </div>

            <div>
              <label className="block text-slate-300 font-bold uppercase mb-1">Iframe Embed URL *</label>
              <input
                type="url"
                required
                value={newIframeUrl}
                onChange={(e) => setNewIframeUrl(e.target.value)}
                placeholder="https://example.github.io/my-game/"
                className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 focus:outline-none focus:border-cyan-400 font-mono"
              />
            </div>

            <div>
              <label className="block text-slate-300 font-bold uppercase mb-1">Thumbnail Image URL (Optional)</label>
              <input
                type="url"
                value={newThumbnail}
                onChange={(e) => setNewThumbnail(e.target.value)}
                placeholder="https://images.unsplash.com/..."
                className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 focus:outline-none focus:border-cyan-400 font-mono"
              />
            </div>

            <div>
              <label className="block text-slate-300 font-bold uppercase mb-1">Short Description</label>
              <textarea
                rows={2}
                value={newDescription}
                onChange={(e) => setNewDescription(e.target.value)}
                placeholder="A brief summary of gameplay..."
                className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 focus:outline-none focus:border-cyan-400 font-medium resize-none"
              />
            </div>

            <div>
              <label className="block text-slate-300 font-bold uppercase mb-1">Controls Description</label>
              <input
                type="text"
                value={newControls}
                onChange={(e) => setNewControls(e.target.value)}
                placeholder="e.g. Arrow keys to steer, Space to brake"
                className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 focus:outline-none focus:border-cyan-400 font-medium"
              />
            </div>

            <div className="pt-2 flex items-center justify-end gap-3 border-t border-slate-800">
              <button
                type="button"
                onClick={onCloseAddGame}
                className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs font-bold uppercase tracking-wider"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 bg-pink-600 hover:bg-pink-500 text-white rounded-xl text-xs font-bold uppercase tracking-wider shadow-lg shadow-pink-600/30"
              >
                Add Game to Vault
              </button>
            </div>
          </form>

        </div>
      </div>
    );
  }

  return null;
};
