import { Search, User, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { AlbumCard } from '../components/library/AlbumCard';
import { TrackRow } from '../components/library/TrackRow';

const FILTER_TABS = [
  { id: 'all', label: 'All' },
  { id: 'songs', label: 'Songs' },
  { id: 'artists', label: 'Artists' },
  { id: 'albums', label: 'Albums' },
];

export function SearchView({
  searchQuery,
  onSearchChange,
  tracks,
  albums,
  currentTrackId,
  isPlaying,
  favouriteIds,
  onPlayTrack,
  onOpenAlbum,
  onPlayAlbum,
  onToggleFavourite,
  onRequestCreatePlaylist,
}) {
  const [activeTab, setActiveTab] = useState('all');
  const [selectedArtist, setSelectedArtist] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('');

  const genres = useMemo(
    () => [...new Set(tracks.map((t) => t.genre).filter(Boolean))],
    [tracks]
  );

  const artistSummaries = useMemo(() => {
    const map = new Map();
    for (const track of tracks) {
      const existing = map.get(track.artist);
      if (existing) {
        existing.trackCount += 1;
      } else {
        map.set(track.artist, {
          name: track.artist,
          artwork: track.artwork,
          trackCount: 1,
        });
      }
    }
    return Array.from(map.values());
  }, [tracks]);

  const normalized = searchQuery.trim().toLowerCase();

  const matchingTracks = useMemo(
    () =>
      tracks.filter((t) => {
        if (selectedArtist && t.artist !== selectedArtist) return false;
        if (selectedGenre && t.genre !== selectedGenre) return false;
        if (!normalized) return true;
        return (
          t.title.toLowerCase().includes(normalized) ||
          t.artist.toLowerCase().includes(normalized) ||
          t.albumTitle.toLowerCase().includes(normalized) ||
          t.genre.toLowerCase().includes(normalized)
        );
      }),
    [tracks, selectedArtist, selectedGenre, normalized]
  );

  const matchingAlbums = useMemo(
    () =>
      albums.filter((a) => {
        if (selectedArtist && a.artist !== selectedArtist) return false;
        if (selectedGenre && a.genre !== selectedGenre) return false;
        if (!normalized) return true;
        return (
          a.title.toLowerCase().includes(normalized) ||
          a.artist.toLowerCase().includes(normalized) ||
          a.genre.toLowerCase().includes(normalized)
        );
      }),
    [albums, selectedArtist, selectedGenre, normalized]
  );

  const matchingArtists = useMemo(
    () =>
      artistSummaries.filter((artist) => {
        if (selectedArtist && artist.name !== selectedArtist) return false;
        if (!normalized) return true;
        return artist.name.toLowerCase().includes(normalized);
      }),
    [artistSummaries, selectedArtist, normalized]
  );

  const hasActiveFilters = Boolean(
    searchQuery.trim() || selectedArtist || selectedGenre
  );

  const clearAllFilters = () => {
    onSearchChange('');
    setSelectedArtist('');
    setSelectedGenre('');
  };

  return (
    <div className="space-y-7 pb-8">
      {/* Search Input & Filter Controls */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative min-w-[240px] flex-1 max-w-xl">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search by song title, artist, album, or genre..."
              aria-label="Search music catalog"
              className="w-full rounded-2xl border border-white/10 bg-sonora-card py-3 pl-11 pr-10 text-sm text-white placeholder-zinc-500 focus:border-sonora-accent focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => onSearchChange('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-zinc-400 hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={clearAllFilters}
              className="rounded-full border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-zinc-300 transition-colors hover:bg-white/10 hover:text-white"
            >
              Reset Filters
            </button>
          )}
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap items-center gap-2">
          {FILTER_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                activeTab === tab.id
                  ? 'bg-white text-zinc-950'
                  : 'bg-sonora-card text-zinc-300 hover:bg-sonora-hover hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Genre Chips */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-500">
            Genre:
          </span>
          {genres.map((genre) => {
            const active = selectedGenre === genre;
            return (
              <button
                key={genre}
                type="button"
                onClick={() => setSelectedGenre(active ? '' : genre)}
                className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                  active
                    ? 'bg-sonora-accent text-white'
                    : 'border border-white/10 bg-sonora-card text-zinc-300 hover:border-white/25 hover:text-white'
                }`}
              >
                {genre}
              </button>
            );
          })}
        </div>

        {/* Artist Filter Chips */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-500">
            Artist:
          </span>
          {artistSummaries.map((artist) => {
            const active = selectedArtist === artist.name;
            return (
              <button
                key={artist.name}
                type="button"
                onClick={() =>
                  setSelectedArtist(active ? '' : artist.name)
                }
                className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                  active
                    ? 'bg-sonora-coral text-white'
                    : 'border border-white/10 bg-sonora-card text-zinc-300 hover:border-white/25 hover:text-white'
                }`}
              >
                {artist.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Matching Artists */}
      {(activeTab === 'all' || activeTab === 'artists') &&
        matchingArtists.length > 0 && (
          <section>
            <h2 className="mb-3 text-lg font-bold text-white">
              Artists{' '}
              <span className="text-sm font-normal text-zinc-400">
                ({matchingArtists.length})
              </span>
            </h2>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
              {matchingArtists.map((artist) => {
                const isSelected = selectedArtist === artist.name;
                return (
                  <button
                    key={artist.name}
                    type="button"
                    onClick={() =>
                      setSelectedArtist(isSelected ? '' : artist.name)
                    }
                    className={`flex flex-col items-center rounded-2xl border p-4 text-center transition-all hover:-translate-y-0.5 ${
                      isSelected
                        ? 'border-sonora-coral/60 bg-sonora-coral/15'
                        : 'border-white/5 bg-sonora-card/75 hover:border-white/15 hover:bg-sonora-hover'
                    }`}
                  >
                    <div className="relative mb-3 h-16 w-16 overflow-hidden rounded-full ring-2 ring-white/10">
                      <img
                        src={artist.artwork}
                        alt={artist.name}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <p className="w-full truncate text-sm font-semibold text-white">
                      {artist.name}
                    </p>
                    <p className="mt-0.5 flex items-center gap-1 text-[11px] text-zinc-400">
                      <User className="h-3 w-3" />
                      {artist.trackCount}{' '}
                      {artist.trackCount === 1 ? 'song' : 'songs'}
                    </p>
                  </button>
                );
              })}
            </div>
          </section>
        )}

      {/* Matching Songs */}
      {(activeTab === 'all' || activeTab === 'songs') && (
        <section>
          <h2 className="mb-3 text-lg font-bold text-white">
            Songs{' '}
            <span className="text-sm font-normal text-zinc-400">
              ({matchingTracks.length})
            </span>
          </h2>
          {matchingTracks.length > 0 ? (
            <div className="rounded-2xl border border-white/5 bg-sonora-panel/60 p-2 sm:p-3">
              {matchingTracks.map((track, index) => (
                <TrackRow
                  key={track.id}
                  track={track}
                  index={index}
                  isCurrent={track.id === currentTrackId}
                  isPlaying={isPlaying}
                  isFavourite={favouriteIds.includes(track.id)}
                  onPlay={(t) => onPlayTrack(t, matchingTracks)}
                  onToggleFavourite={onToggleFavourite}
                  onRequestCreatePlaylist={onRequestCreatePlaylist}
                />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-white/10 p-8 text-center text-sm text-zinc-400">
              No songs matched your current search or filter criteria.
            </div>
          )}
        </section>
      )}

      {/* Matching Albums */}
      {(activeTab === 'all' || activeTab === 'albums') && (
        <section>
          <h2 className="mb-4 text-lg font-bold text-white">
            Albums{' '}
            <span className="text-sm font-normal text-zinc-400">
              ({matchingAlbums.length})
            </span>
          </h2>
          {matchingAlbums.length > 0 ? (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
              {matchingAlbums.map((album) => (
                <AlbumCard
                  key={album.id}
                  album={album}
                  onOpen={onOpenAlbum}
                  onPlay={onPlayAlbum}
                />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-white/10 p-8 text-center text-sm text-zinc-400">
              No albums matched your current search or filter criteria.
            </div>
          )}
        </section>
      )}
    </div>
  );
}
