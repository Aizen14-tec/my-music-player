import { Search, Upload } from 'lucide-react';
import { BrandLogo } from '../common/BrandLogo';

export function TopBar({
  activeView,
  searchQuery,
  onSearchChange,
  onOpenSearch,
  onTriggerUpload,
}) {
  const titles = {
    home: 'Discover',
    search: 'Search',
    library: 'Your Library',
    favourites: 'Liked Songs',
    playlist: 'Playlist',
    album: 'Album',
  };

  return (
    <header className="sticky top-0 z-20 flex items-center justify-between gap-3 border-b border-sonora-border bg-sonora-bg/80 px-4 py-3.5 backdrop-blur-xl sm:px-6 lg:px-8">
      <div className="flex items-center gap-3">
        <div className="md:hidden">
          <BrandLogo compact />
        </div>
        <h1 className="text-lg font-bold tracking-tight text-white sm:text-xl">
          {titles[activeView] || 'SONORA'}
        </h1>
      </div>

      <div className="flex items-center gap-2.5">
        {/* Quick search pill */}
        <div className="relative w-36 sm:w-64 md:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
          <input
            type="search"
            value={searchQuery}
            onFocus={onOpenSearch}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search songs or artists..."
            aria-label="Search songs or artists"
            className="w-full rounded-full border border-white/10 bg-sonora-card/90 py-1.5 pl-9 pr-3 text-xs text-zinc-100 placeholder-zinc-500 transition-colors focus:border-sonora-accent focus:outline-none sm:text-sm"
          />
        </div>

        {/* Upload button for mobile & tablet convenience */}
        <button
          type="button"
          onClick={onTriggerUpload}
          aria-label="Upload local audio files"
          title="Upload local audio files"
          className="inline-flex items-center gap-1.5 rounded-full border border-sonora-accent/35 bg-sonora-accent/15 px-3 py-1.5 text-xs font-semibold text-sonora-accentSoft transition-colors hover:bg-sonora-accent/25 hover:text-white md:hidden"
        >
          <Upload className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Upload</span>
        </button>
      </div>
    </header>
  );
}
