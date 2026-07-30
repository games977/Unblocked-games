import React, { useState, useEffect, useMemo } from 'react';
import { DEFAULT_GAMES } from './data/defaultGames';
import { Header } from './components/Header';
import { CategoryNav } from './components/CategoryNav';
import { GameGrid } from './components/GameGrid';
import { GamePlayer } from './components/GamePlayer';
import { JsonManagerModal } from './components/JsonManagerModal';
import { PanicOverlay } from './components/PanicOverlay';
import { Footer } from './components/Footer';

export function App() {
  // LocalStorage state persistence for games catalog
  const [games, setGames] = useState(() => {
    try {
      const stored = localStorage.getItem('unblocked_vault_games');
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch (e) {
      console.error('Failed to load games catalog from localStorage', e);
    }
    return DEFAULT_GAMES;
  });

  // LocalStorage state persistence for favorites array
  const [favorites, setFavorites] = useState(() => {
    try {
      const stored = localStorage.getItem('unblocked_vault_favorites');
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (e) {
      console.error('Failed to load favorites from localStorage', e);
    }
    return ['2048', 'hextris', 'flappy-bird'];
  });

  // Filter & Search States
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedSort, setSelectedSort] = useState('popular');
  const [selectedTag, setSelectedTag] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [showOnlyFavorites, setShowOnlyFavorites] = useState(false);

  // Modal & Active Game States
  const [activeGame, setActiveGame] = useState(null);
  const [isJsonManagerOpen, setIsJsonManagerOpen] = useState(false);
  const [isAddGameOpen, setIsAddGameOpen] = useState(false);
  const [isPanicActive, setIsPanicActive] = useState(false);

  // Sync catalog changes to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('unblocked_vault_games', JSON.stringify(games));
    } catch (e) {
      console.error('Failed to save games catalog to localStorage', e);
    }
  }, [games]);

  // Sync favorites changes to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('unblocked_vault_favorites', JSON.stringify(favorites));
    } catch (e) {
      console.error('Failed to save favorites to localStorage', e);
    }
  }, [favorites]);

  // Extract all unique tags across games
  const availableTags = useMemo(() => {
    const set = new Set();
    games.forEach((g) => {
      g.tags.forEach((t) => set.add(t));
    });
    return Array.from(set).slice(0, 12);
  }, [games]);

  // Filter & Sort Logic
  const filteredGames = useMemo(() => {
    let result = [...games];

    // Filter by Category
    if (selectedCategory !== 'All') {
      result = result.filter((g) => g.category === selectedCategory);
    }

    // Filter by Favorites
    if (showOnlyFavorites) {
      result = result.filter((g) => favorites.includes(g.id));
    }

    // Filter by Tag
    if (selectedTag) {
      result = result.filter((g) => g.tags.includes(selectedTag));
    }

    // Filter by Search Query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();
      result = result.filter((g) => {
        return (
          g.title.toLowerCase().includes(query) ||
          g.category.toLowerCase().includes(query) ||
          g.description.toLowerCase().includes(query) ||
          g.tags.some((t) => t.toLowerCase().includes(query))
        );
      });
    }

    // Sort Logic
    result.sort((a, b) => {
      if (selectedSort === 'popular') return b.plays - a.plays;
      if (selectedSort === 'rating') return b.rating - a.rating;
      if (selectedSort === 'newest') {
        return new Date(b.addedAt).getTime() - new Date(a.addedAt).getTime();
      }
      if (selectedSort === 'title') return a.title.localeCompare(b.title);
      return 0;
    });

    return result;
  }, [games, selectedCategory, showOnlyFavorites, selectedTag, searchQuery, selectedSort, favorites]);

  // Handlers
  const handleToggleFavorite = (gameId) => {
    setFavorites((prev) =>
      prev.includes(gameId) ? prev.filter((id) => id !== gameId) : [...prev, gameId]
    );
  };

  const handleSelectGame = (game) => {
    // Increment play count when selected
    setGames((prev) =>
      prev.map((g) => (g.id === game.id ? { ...g, plays: g.plays + 1 } : g))
    );
    setActiveGame(game);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddCustomGame = (newGame) => {
    setGames((prev) => [newGame, ...prev]);
  };

  const handleSaveCatalog = (newCatalog) => {
    setGames(newCatalog);
  };

  const handleResetToDefault = () => {
    setGames(DEFAULT_GAMES);
  };

  const isFiltered =
    selectedCategory !== 'All' ||
    showOnlyFavorites ||
    Boolean(selectedTag) ||
    Boolean(searchQuery.trim());

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-pink-500 selection:text-white">
      
      {/* Disguise Panic Mode Overlay */}
      <PanicOverlay
        isActive={isPanicActive}
        onDeactivate={() => setIsPanicActive(false)}
      />

      {/* Primary Header */}
      <Header
        totalGames={games.length}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        showOnlyFavorites={showOnlyFavorites}
        onToggleFavorites={() => setShowOnlyFavorites((prev) => !prev)}
        favoritesCount={favorites.length}
        onOpenJsonManager={() => setIsJsonManagerOpen(true)}
        onTriggerPanic={() => setIsPanicActive(true)}
        onOpenAddGame={() => setIsAddGameOpen(true)}
      />

      {/* Main Content Area */}
      {!activeGame && (
        <CategoryNav
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          selectedSort={selectedSort}
          onSelectSort={setSelectedSort}
          selectedTag={selectedTag}
          onSelectTag={setSelectedTag}
          availableTags={availableTags}
        />
      )}

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {activeGame ? (
          <GamePlayer
            game={activeGame}
            onClose={() => setActiveGame(null)}
            isFavorite={favorites.includes(activeGame.id)}
            onToggleFavorite={handleToggleFavorite}
            onIncrementPlayCount={() => {}}
          />
        ) : (
          <GameGrid
            games={filteredGames}
            onSelectGame={handleSelectGame}
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
            isFiltered={isFiltered}
            onOpenAddGame={() => setIsAddGameOpen(true)}
          />
        )}
      </main>

      {/* JSON Catalog & Add Game Modals */}
      <JsonManagerModal
        isOpen={isJsonManagerOpen}
        onClose={() => setIsJsonManagerOpen(false)}
        games={games}
        onSaveCatalog={handleSaveCatalog}
        onResetToDefault={handleResetToDefault}
        isAddGameOpen={isAddGameOpen}
        onCloseAddGame={() => setIsAddGameOpen(false)}
        onAddGame={handleAddCustomGame}
      />

      {/* Footer */}
      <Footer
        onTriggerPanic={() => setIsPanicActive(true)}
        onOpenJsonManager={() => setIsJsonManagerOpen(true)}
      />

    </div>
  );
}

export default App;
