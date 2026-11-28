import { createContext, useCallback, useContext } from 'react';
import { INITIAL_PLAYLISTS, INITIAL_RECENT_IDS } from '../data/catalog';
import { useLocalStorage } from '../hooks/useLocalStorage';

const PLAYLIST_ARTWORKS = [
  '/artwork/midnight-horizon.svg',
  '/artwork/neon-drift.svg',
  '/artwork/velvet-echoes.svg',
  '/artwork/solar-bloom.svg',
  '/artwork/obsidian-pulse.svg',
  '/artwork/ambient-tides.svg',
];

export const STORAGE_KEYS = {
  playlists: 'sonora_playlists_v1',
  favourites: 'sonora_favourites_v1',
  recent: 'sonora_recent_v1',
};

const LibraryContext = createContext(null);

export function LibraryProvider({ children }) {
  const [playlists, setPlaylists] = useLocalStorage(
    STORAGE_KEYS.playlists,
    INITIAL_PLAYLISTS
  );
  const [favouriteIds, setFavouriteIds] = useLocalStorage(
    STORAGE_KEYS.favourites,
    ['trk-1', 'trk-5']
  );
  const [recentIds, setRecentIds] = useLocalStorage(
    STORAGE_KEYS.recent,
    INITIAL_RECENT_IDS
  );

  const toggleFavourite = useCallback(
    (trackId) => {
      setFavouriteIds((prev) =>
        prev.includes(trackId)
          ? prev.filter((id) => id !== trackId)
          : [...prev, trackId]
      );
    },
    [setFavouriteIds]
  );

  const recordRecent = useCallback(
    (trackId) => {
      if (!trackId) return;
      setRecentIds((prev) =>
        [trackId, ...prev.filter((id) => id !== trackId)].slice(0, 8)
      );
    },
    [setRecentIds]
  );

  const createPlaylist = useCallback(
    ({ name, description = '' }) => {
      const trimmed = name.trim();
      if (!trimmed) return null;

      const newPlaylist = {
        id: `pl-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        name: trimmed,
        description: description.trim() || 'Custom SONORA playlist.',
        artwork:
          PLAYLIST_ARTWORKS[playlists.length % PLAYLIST_ARTWORKS.length],
        trackIds: [],
      };

      setPlaylists((prev) => [newPlaylist, ...prev]);
      return newPlaylist;
    },
    [playlists.length, setPlaylists]
  );

  const deletePlaylist = useCallback(
    (playlistId) => {
      setPlaylists((prev) => prev.filter((pl) => pl.id !== playlistId));
    },
    [setPlaylists]
  );

  const addTrackToPlaylist = useCallback(
    (playlistId, trackId) => {
      setPlaylists((prev) =>
        prev.map((pl) => {
          if (pl.id !== playlistId || pl.trackIds.includes(trackId)) {
            return pl;
          }
          return { ...pl, trackIds: [...pl.trackIds, trackId] };
        })
      );
    },
    [setPlaylists]
  );

  const removeTrackFromPlaylist = useCallback(
    (playlistId, trackId) => {
      setPlaylists((prev) =>
        prev.map((pl) => {
          if (pl.id !== playlistId) return pl;
          return {
            ...pl,
            trackIds: pl.trackIds.filter((id) => id !== trackId),
          };
        })
      );
    },
    [setPlaylists]
  );

  const toggleTrackInPlaylist = useCallback(
    (playlistId, trackId) => {
      setPlaylists((prev) =>
        prev.map((pl) => {
          if (pl.id !== playlistId) return pl;
          const exists = pl.trackIds.includes(trackId);
          return {
            ...pl,
            trackIds: exists
              ? pl.trackIds.filter((id) => id !== trackId)
              : [...pl.trackIds, trackId],
          };
        })
      );
    },
    [setPlaylists]
  );

  return (
    <LibraryContext.Provider
      value={{
        playlists,
        favouriteIds,
        recentIds,
        toggleFavourite,
        recordRecent,
        createPlaylist,
        deletePlaylist,
        addTrackToPlaylist,
        removeTrackFromPlaylist,
        toggleTrackInPlaylist,
      }}
    >
      {children}
    </LibraryContext.Provider>
  );
}

export function useLibrary() {
  const ctx = useContext(LibraryContext);
  if (!ctx) {
    throw new Error('useLibrary must be used inside a LibraryProvider');
  }
  return ctx;
}
