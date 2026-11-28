import { Heart, Home, Library, ListMusic, Plus, Search, Upload } from 'lucide-react';
import { BrandLogo } from '../common/BrandLogo';

const NAV_ITEMS = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'search', label: 'Search', icon: Search },
  { id: 'library', label: 'Your Library', icon: Library },
];

export function Sidebar({
  activeView,
  selectedPlaylistId,
  playlists,
  favouriteCount,
  onNavigate,
  onOpenPlaylist,
  onOpenFavourites,
  onTriggerUpload,
  onOpenCreatePlaylist,
}) {
  return (
    <aside className="hidden md:flex md:w-60 lg:w-64 shrink-0 flex-col border-r border-sonora-border bg-sonora-panel/95 p-4">
      <div className="mb-6 px-2 pt-1">
        <BrandLogo />
      </div>

      {/* Primary Navigation */}
      <nav aria-label="Primary navigation" className="space-y-1">
        {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
          const isActive = activeView === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onNavigate(id)}
              className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition-all duration-200 ${
                isActive
                  ? 'bg-gradient-to-r from-sonora-accent/20 to-sonora-coral/10 text-white ring-1 ring-sonora-accent/30'
                  : 'text-zinc-400 hover:bg-white/[0.05] hover:text-zinc-100'
              }`}
            >
              <Icon
                className={`h-5 w-5 ${
                  isActive ? 'text-sonora-accentSoft' : 'text-zinc-400'
                }`}
              />
              <span>{label}</span>
            </button>
          );
        })}
      </nav>

      {/* Local Upload Trigger */}
      <button
        type="button"
        onClick={onTriggerUpload}
        className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-sonora-accent/30 bg-sonora-accent/10 px-3 py-2.5 text-xs font-semibold text-sonora-accentSoft transition-all hover:bg-sonora-accent/20 hover:text-white"
      >
        <Upload className="h-4 w-4" />
        <span>Upload Local Audio</span>
      </button>

      {/* Playlists & Favourites Section */}
      <div className="mt-6 flex min-h-0 flex-1 flex-col border-t border-sonora-border pt-5">
        <div className="mb-3 flex items-center justify-between px-2">
          <span className="text-xs font-bold uppercase tracking-wider text-zinc-500">
            Playlists
          </span>
          <button
            type="button"
            aria-label="Create playlist"
            title="Create playlist"
            onClick={onOpenCreatePlaylist}
            className="rounded-lg p-1 text-zinc-400 transition-colors hover:bg-white/10 hover:text-white"
          >
            <Plus className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 space-y-1 overflow-y-auto pr-1">
          <button
            type="button"
            onClick={onOpenFavourites}
            className={`flex w-full items-center gap-3 rounded-xl px-2.5 py-2 text-left transition-colors ${
              activeView === 'favourites'
                ? 'bg-white/10 text-white'
                : 'text-zinc-300 hover:bg-white/[0.05]'
            }`}
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-sonora-accent to-sonora-coral text-white shadow">
              <Heart className="h-4 w-4 fill-current" />
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold">Liked Songs</p>
              <p className="text-xs text-zinc-400">
                {favouriteCount} {favouriteCount === 1 ? 'track' : 'tracks'}
              </p>
            </div>
          </button>

          {playlists.map((playlist) => {
            const isSelected =
              activeView === 'playlist' && selectedPlaylistId === playlist.id;
            return (
              <button
                key={playlist.id}
                type="button"
                onClick={() => onOpenPlaylist(playlist)}
                className={`flex w-full items-center gap-3 rounded-xl px-2.5 py-2 text-left transition-colors ${
                  isSelected
                    ? 'bg-white/10 text-white'
                    : 'text-zinc-400 hover:bg-white/[0.05] hover:text-zinc-100'
                }`}
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-sonora-card">
                  {playlist.artwork ? (
                    <img
                      src={playlist.artwork}
                      alt={playlist.name}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <ListMusic className="h-4 w-4 text-zinc-400" />
                  )}
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-zinc-200">
                    {playlist.name}
                  </p>
                  <p className="text-xs text-zinc-500">
                    {playlist.trackIds.length}{' '}
                    {playlist.trackIds.length === 1 ? 'track' : 'tracks'}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </aside>
  );
}
