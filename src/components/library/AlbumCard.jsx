import { Play } from 'lucide-react';

export function AlbumCard({ album, onOpen, onPlay }) {
  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => onOpen(album)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onOpen(album);
        }
      }}
      className="group relative flex flex-col rounded-2xl border border-white/5 bg-sonora-card/70 p-3.5 transition-all duration-300 hover:-translate-y-1 hover:border-white/15 hover:bg-sonora-hover/90 hover:shadow-xl hover:shadow-black/40 focus:outline-none focus:ring-2 focus:ring-sonora-accent"
    >
      <div className="relative mb-3.5 aspect-square w-full overflow-hidden rounded-xl bg-zinc-900 shadow-md">
        <img
          src={album.artwork}
          alt={`${album.title} cover art`}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <button
          type="button"
          aria-label={`Play ${album.title}`}
          onClick={(e) => {
            e.stopPropagation();
            onPlay(album);
          }}
          className="absolute bottom-2.5 right-2.5 flex h-11 w-11 translate-y-2 items-center justify-center rounded-full bg-gradient-to-br from-sonora-accent to-sonora-coral text-white opacity-0 shadow-lg shadow-black/50 transition-all duration-300 hover:scale-105 group-hover:translate-y-0 group-hover:opacity-100 focus:translate-y-0 focus:opacity-100 focus:outline-none focus:ring-2 focus:ring-white"
        >
          <Play className="ml-0.5 h-5 w-5 fill-current" />
        </button>
      </div>

      <h3 className="truncate text-sm font-semibold text-zinc-100">
        {album.title}
      </h3>
      <p className="mt-1 truncate text-xs text-zinc-400">
        {album.artist} &bull; {album.year}
      </p>
    </div>
  );
}
