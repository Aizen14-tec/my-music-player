import { Heart, ListMusic, Play, Plus, Upload } from 'lucide-react';
import { AlbumCard } from '../components/library/AlbumCard';
import { TrackRow } from '../components/library/TrackRow';

export function LibraryView({
  albums,
  playlists,
  favouriteTracks,
  recentTracks,
  localTracks,
  currentTrackId,
  isPlaying,
  favouriteIds,
  onOpenPlaylist,
  onOpenAlbum,
  onPlayAlbum,
  onOpenFavourites,
  onPlayTrack,
  onToggleFavourite,
  onTriggerUpload,
  onOpenCreatePlaylist,
}) {
  return (
    <div className="space-y-9 pb-8">
      {/* Playlists Grid */}
      <section>
        <div className="mb-4 flex items-center justify-between gap-3">
          <h2 className="text-lg font-bold text-white">Your Playlists</h2>
          <button
            type="button"
            onClick={onOpenCreatePlaylist}
            className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-sonora-accent to-sonora-coral px-4 py-1.5 text-xs font-semibold text-white shadow transition-transform hover:scale-105 active:scale-95"
          >
            <Plus className="h-3.5 w-3.5" />
            New Playlist
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {/* Liked Songs Card */}
          <button
            type="button"
            onClick={onOpenFavourites}
            className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-gradient-to-br from-sonora-accent/30 to-sonora-coral/20 p-4 text-left transition-all hover:-translate-y-0.5 hover:border-white/25"
          >
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-sonora-accent to-sonora-coral text-white shadow-lg">
              <Heart className="h-7 w-7 fill-current" />
            </div>
            <div className="min-w-0 flex-1">
              <h3 className="text-base font-bold text-white">Liked Songs</h3>
              <p className="mt-0.5 text-xs text-zinc-300">
                {favouriteTracks.length}{' '}
                {favouriteTracks.length === 1 ? 'track' : 'tracks'} saved
              </p>
            </div>
          </button>

          {playlists.map((playlist) => (
            <button
              key={playlist.id}
              type="button"
              onClick={() => onOpenPlaylist(playlist)}
              className="group flex items-center gap-4 rounded-2xl border border-white/5 bg-sonora-card/80 p-4 text-left transition-all hover:-translate-y-0.5 hover:border-white/15 hover:bg-sonora-hover"
            >
              <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-zinc-900">
                {playlist.artwork ? (
                  <img
                    src={playlist.artwork}
                    alt={playlist.name}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <ListMusic className="h-7 w-7 text-zinc-400" />
                )}
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="truncate text-base font-bold text-zinc-100">
                  {playlist.name}
                </h3>
                <p className="mt-0.5 truncate text-xs text-zinc-400">
                  {playlist.trackIds.length}{' '}
                  {playlist.trackIds.length === 1 ? 'track' : 'tracks'}
                </p>
              </div>
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/10 text-white opacity-0 transition-opacity group-hover:opacity-100">
                <Play className="ml-0.5 h-4 w-4 fill-current" />
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Album Collections */}
      <section>
        <h2 className="mb-4 text-lg font-bold text-white">Album Collections</h2>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
          {albums.map((album) => (
            <AlbumCard
              key={album.id}
              album={album}
              onOpen={onOpenAlbum}
              onPlay={onPlayAlbum}
            />
          ))}
        </div>
      </section>

      {/* Local Uploaded Tracks */}
      <section>
        <div className="mb-3 flex items-center justify-between gap-3">
          <h2 className="text-lg font-bold text-white">
            Local Audio Files ({localTracks.length})
          </h2>
          <button
            type="button"
            onClick={onTriggerUpload}
            className="inline-flex items-center gap-2 rounded-full border border-sonora-accent/35 bg-sonora-accent/15 px-4 py-1.5 text-xs font-semibold text-sonora-accentSoft transition-colors hover:bg-sonora-accent/25 hover:text-white"
          >
            <Upload className="h-3.5 w-3.5" />
            Add Audio Files
          </button>
        </div>

        {localTracks.length > 0 ? (
          <div className="rounded-2xl border border-white/5 bg-sonora-panel/60 p-2 sm:p-3">
            {localTracks.map((track, index) => (
              <TrackRow
                key={track.id}
                track={track}
                index={index}
                isCurrent={track.id === currentTrackId}
                isPlaying={isPlaying}
                isFavourite={favouriteIds.includes(track.id)}
                onPlay={(t) => onPlayTrack(t, localTracks)}
                onToggleFavourite={onToggleFavourite}
                onRequestCreatePlaylist={onOpenCreatePlaylist}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-white/10 p-8 text-center text-sm text-zinc-400">
            Upload `.mp3`, `.wav`, `.ogg`, or `.m4a` files from your device to
            play them directly in SONORA.
          </div>
        )}
      </section>

      {/* Recently Played History */}
      {recentTracks.length > 0 && (
        <section>
          <h2 className="mb-3 text-lg font-bold text-white">
            Recently Played ({recentTracks.length})
          </h2>
          <div className="rounded-2xl border border-white/5 bg-sonora-panel/60 p-2 sm:p-3">
            {recentTracks.map((track, index) => (
              <TrackRow
                key={track.id}
                track={track}
                index={index}
                isCurrent={track.id === currentTrackId}
                isPlaying={isPlaying}
                isFavourite={favouriteIds.includes(track.id)}
                onPlay={(t) => onPlayTrack(t, recentTracks)}
                onToggleFavourite={onToggleFavourite}
                onRequestCreatePlaylist={onOpenCreatePlaylist}
              />
            ))}
          </div>
        </section>
      )}

      {/* Quick Favourites Preview */}
      <section>
        <h2 className="mb-3 text-lg font-bold text-white">
          Favourite Tracks ({favouriteTracks.length})
        </h2>
        {favouriteTracks.length > 0 ? (
          <div className="rounded-2xl border border-white/5 bg-sonora-panel/60 p-2 sm:p-3">
            {favouriteTracks.map((track, index) => (
              <TrackRow
                key={track.id}
                track={track}
                index={index}
                isCurrent={track.id === currentTrackId}
                isPlaying={isPlaying}
                isFavourite={favouriteIds.includes(track.id)}
                onPlay={(t) => onPlayTrack(t, favouriteTracks)}
                onToggleFavourite={onToggleFavourite}
                onRequestCreatePlaylist={onOpenCreatePlaylist}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-white/10 p-8 text-center text-sm text-zinc-400">
            Tap the heart icon next to any song to add it to your favourites.
          </div>
        )}
      </section>
    </div>
  );
}
