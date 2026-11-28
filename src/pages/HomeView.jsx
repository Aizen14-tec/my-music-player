import { Play, Sparkles } from 'lucide-react';
import { AlbumCard } from '../components/library/AlbumCard';
import { TrackRow } from '../components/library/TrackRow';

export function HomeView({
  albums,
  tracks,
  recentTracks,
  currentTrackId,
  isPlaying,
  favouriteIds,
  onPlayTrack,
  onOpenAlbum,
  onPlayAlbum,
  onToggleFavourite,
  onRequestCreatePlaylist,
}) {
  const featuredAlbum = albums[0];

  return (
    <div className="space-y-9 pb-8">
      {/* Spotlight Hero Banner */}
      {featuredAlbum && (
        <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-sonora-accent/25 via-sonora-card to-sonora-coral/15 p-5 sm:p-7">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-5">
              <img
                src={featuredAlbum.artwork}
                alt={featuredAlbum.title}
                className="h-24 w-24 shrink-0 rounded-2xl object-cover shadow-2xl ring-1 ring-white/15 sm:h-28 sm:w-28"
              />
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-sonora-accent/30 bg-sonora-accent/15 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-sonora-accentSoft">
                  <Sparkles className="h-3 w-3" />
                  Featured Release
                </span>
                <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                  {featuredAlbum.title}
                </h2>
                <p className="mt-1 text-sm text-zinc-300">
                  {featuredAlbum.artist} &bull; {featuredAlbum.description}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 self-start sm:self-center">
              <button
                type="button"
                onClick={() => onPlayAlbum(featuredAlbum)}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-sonora-accent to-sonora-coral px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-sonora-accent/25 transition-transform hover:scale-105 active:scale-95"
              >
                <Play className="h-4 w-4 fill-current" />
                Play Now
              </button>
              <button
                type="button"
                onClick={() => onOpenAlbum(featuredAlbum)}
                className="rounded-full border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-medium text-zinc-200 transition-colors hover:bg-white/10"
              >
                View Album
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Recently Played */}
      {recentTracks.length > 0 && (
        <section>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-bold tracking-tight text-white">
              Recently Played
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {recentTracks.slice(0, 4).map((track) => {
              const active = track.id === currentTrackId;
              return (
                <button
                  key={track.id}
                  type="button"
                  onClick={() => onPlayTrack(track)}
                  className={`group flex items-center gap-3 overflow-hidden rounded-xl border p-2 text-left transition-all duration-200 ${
                    active
                      ? 'border-sonora-accent/40 bg-sonora-accent/15'
                      : 'border-white/5 bg-sonora-card/80 hover:border-white/15 hover:bg-sonora-hover'
                  }`}
                >
                  <img
                    src={track.artwork}
                    alt={track.title}
                    className="h-14 w-14 shrink-0 rounded-lg object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-zinc-100">
                      {track.title}
                    </p>
                    <p className="truncate text-xs text-zinc-400">
                      {track.artist}
                    </p>
                  </div>
                  <div className="mr-2 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-sonora-accent text-white opacity-0 shadow transition-all duration-200 group-hover:opacity-100">
                    <Play className="ml-0.5 h-4 w-4 fill-current" />
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      )}

      {/* Featured Albums */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-bold tracking-tight text-white">
            Featured Albums
          </h2>
        </div>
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

      {/* Popular Tracks */}
      <section>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-lg font-bold tracking-tight text-white">
            Popular Songs
          </h2>
        </div>
        <div className="rounded-2xl border border-white/5 bg-sonora-panel/60 p-2 sm:p-3">
          {tracks.map((track, index) => (
            <TrackRow
              key={track.id}
              track={track}
              index={index}
              isCurrent={track.id === currentTrackId}
              isPlaying={isPlaying}
              isFavourite={favouriteIds.includes(track.id)}
              onPlay={onPlayTrack}
              onToggleFavourite={onToggleFavourite}
              onRequestCreatePlaylist={onRequestCreatePlaylist}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
