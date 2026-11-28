import { ArrowLeft, Heart, Play, Plus, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { TrackRow } from '../components/library/TrackRow';

export function CollectionView({
  title,
  subtitle,
  artwork,
  isFavourites = false,
  isPlaylist = false,
  tracks,
  allTracks = [],
  currentTrackId,
  isPlaying,
  favouriteIds,
  onBack,
  onPlayTrack,
  onPlayAll,
  onToggleFavourite,
  onRemoveTrackFromPlaylist,
  onAddTrackToPlaylist,
  onDeletePlaylist,
  onRequestCreatePlaylist,
}) {
  const [confirmDelete, setConfirmDelete] = useState(false);

  const trackIdSet = new Set(tracks.map((t) => t.id));
  const availableToAdd = isPlaylist
    ? allTracks.filter((t) => !trackIdSet.has(t.id))
    : [];

  return (
    <div className="space-y-6 pb-8">
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-zinc-300 transition-colors hover:bg-white/10 hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back
        </button>

        {isPlaylist && onDeletePlaylist && (
          <div className="flex items-center gap-2">
            {confirmDelete ? (
              <>
                <button
                  type="button"
                  onClick={onDeletePlaylist}
                  className="rounded-full bg-rose-500 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-rose-600"
                >
                  Confirm Delete
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmDelete(false)}
                  className="rounded-full border border-white/10 px-3 py-1.5 text-xs font-semibold text-zinc-300 hover:bg-white/10"
                >
                  Cancel
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmDelete(true)}
                className="inline-flex items-center gap-1.5 rounded-full border border-rose-500/30 bg-rose-500/10 px-3.5 py-1.5 text-xs font-semibold text-rose-300 transition-colors hover:bg-rose-500/20"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Delete Playlist
              </button>
            )}
          </div>
        )}
      </div>

      {/* Collection Header */}
      <div className="flex flex-col gap-5 rounded-3xl border border-white/10 bg-gradient-to-br from-sonora-card to-sonora-panel p-5 sm:flex-row sm:items-end sm:p-7">
        {isFavourites ? (
          <div className="flex h-36 w-36 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-sonora-accent to-sonora-coral text-white shadow-2xl sm:h-44 sm:w-44">
            <Heart className="h-16 w-16 fill-current" />
          </div>
        ) : (
          <img
            src={artwork}
            alt={title}
            className="h-36 w-36 shrink-0 rounded-2xl object-cover shadow-2xl ring-1 ring-white/15 sm:h-44 sm:w-44"
          />
        )}

        <div className="min-w-0 flex-1">
          <p className="text-xs font-bold uppercase tracking-widest text-sonora-accentSoft">
            {isFavourites
              ? 'Collection'
              : isPlaylist
                ? 'Playlist'
                : 'Album'}
          </p>
          <h2 className="mt-1.5 truncate text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            {title}
          </h2>
          {subtitle && (
            <p className="mt-2 text-sm text-zinc-400">{subtitle}</p>
          )}
          <div className="mt-5 flex items-center gap-3">
            <button
              type="button"
              disabled={tracks.length === 0}
              onClick={() => onPlayAll(tracks)}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-sonora-accent to-sonora-coral px-6 py-2.5 text-sm font-semibold text-white shadow-lg transition-transform hover:scale-105 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Play className="h-4 w-4 fill-current" />
              Play All
            </button>
            <span className="text-xs text-zinc-400">
              {tracks.length} {tracks.length === 1 ? 'track' : 'tracks'}
            </span>
          </div>
        </div>
      </div>

      {/* Track List */}
      {tracks.length > 0 ? (
        <div className="rounded-2xl border border-white/5 bg-sonora-panel/60 p-2 sm:p-3">
          {tracks.map((track, index) => (
            <TrackRow
              key={track.id}
              track={track}
              index={index}
              isCurrent={track.id === currentTrackId}
              isPlaying={isPlaying}
              isFavourite={favouriteIds.includes(track.id)}
              onPlay={(t) => onPlayTrack(t, tracks)}
              onToggleFavourite={onToggleFavourite}
              onRemoveFromPlaylist={onRemoveTrackFromPlaylist}
              onRequestCreatePlaylist={onRequestCreatePlaylist}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-white/10 p-8 text-center text-sm text-zinc-400">
          {isPlaylist
            ? 'No tracks in this playlist yet. Use the songs below to add some!'
            : 'No tracks in this collection yet.'}
        </div>
      )}

      {/* Quick Song Picker for Playlists */}
      {isPlaylist && onAddTrackToPlaylist && availableToAdd.length > 0 && (
        <section className="pt-2">
          <h3 className="mb-3 text-base font-bold text-white">
            Add Songs to Playlist
          </h3>
          <div className="divide-y divide-white/5 rounded-2xl border border-white/5 bg-sonora-panel/40">
            {availableToAdd.map((track) => (
              <div
                key={track.id}
                className="flex items-center justify-between gap-3 px-4 py-2.5"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <img
                    src={track.artwork}
                    alt={track.title}
                    className="h-9 w-9 shrink-0 rounded-lg object-cover"
                  />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-zinc-100">
                      {track.title}
                    </p>
                    <p className="truncate text-xs text-zinc-400">
                      {track.artist} &bull; {track.albumTitle}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onAddTrackToPlaylist(track.id)}
                  className="inline-flex shrink-0 items-center gap-1 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-semibold text-zinc-200 transition-colors hover:border-sonora-accent hover:bg-sonora-accent/20 hover:text-white"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add
                </button>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
