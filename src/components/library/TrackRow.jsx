import { Heart, Pause, Play, Trash2 } from 'lucide-react';
import { formatTime } from '../../utils/formatTime';
import { PlaylistPickerButton } from './PlaylistPickerButton';

export function TrackRow({
  track,
  index,
  isCurrent,
  isPlaying,
  isFavourite,
  onPlay,
  onToggleFavourite,
  onRemoveFromPlaylist,
  onRequestCreatePlaylist,
}) {
  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => onPlay(track)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onPlay(track);
        }
      }}
      className={`group grid grid-cols-[auto_1fr_auto] items-center gap-3 rounded-xl px-3 py-2.5 transition-colors duration-200 sm:grid-cols-[2.25rem_minmax(0,2fr)_minmax(0,1.2fr)_auto_3.5rem] sm:gap-4 ${
        isCurrent
          ? 'bg-sonora-accent/15 text-white ring-1 ring-sonora-accent/30'
          : 'text-zinc-300 hover:bg-white/[0.06]'
      }`}
    >
      {/* Index / Play indicator */}
      <div className="flex w-7 items-center justify-center text-xs font-medium tabular-nums">
        <span
          className={`group-hover:hidden ${
            isCurrent ? 'text-sonora-accentSoft font-bold' : 'text-zinc-500'
          }`}
        >
          {isCurrent && isPlaying ? '♪' : index + 1}
        </span>
        <span className="hidden text-white group-hover:inline-flex">
          {isCurrent && isPlaying ? (
            <Pause className="h-4 w-4 fill-current" />
          ) : (
            <Play className="h-4 w-4 fill-current" />
          )}
        </span>
      </div>

      {/* Artwork + Title & Artist */}
      <div className="flex min-w-0 items-center gap-3">
        <img
          src={track.artwork}
          alt={track.title}
          className="h-10 w-10 shrink-0 rounded-lg object-cover shadow"
        />
        <div className="min-w-0">
          <p
            className={`truncate text-sm font-semibold ${
              isCurrent ? 'text-sonora-accentSoft' : 'text-zinc-100'
            }`}
          >
            {track.title}
          </p>
          <p className="truncate text-xs text-zinc-400">{track.artist}</p>
        </div>
      </div>

      {/* Album name (tablet & desktop) */}
      <span className="hidden truncate text-xs text-zinc-400 sm:block">
        {track.albumTitle}
      </span>

      {/* Row Actions: Playlist Picker, Remove (if inside playlist), Favourite */}
      <div
        className="flex items-center gap-1"
        onKeyDown={(e) => e.stopPropagation()}
      >
        <PlaylistPickerButton
          trackId={track.id}
          onRequestCreatePlaylist={onRequestCreatePlaylist}
        />

        {onRemoveFromPlaylist && (
          <button
            type="button"
            aria-label={`Remove ${track.title} from playlist`}
            title="Remove from playlist"
            onClick={(e) => {
              e.stopPropagation();
              onRemoveFromPlaylist(track.id);
            }}
            className="rounded-lg p-1.5 text-zinc-500 opacity-70 transition-all hover:scale-110 hover:text-rose-400 group-hover:opacity-100 focus:opacity-100 focus:outline-none focus:ring-2 focus:ring-rose-400"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        )}

        <button
          type="button"
          aria-label={
            isFavourite
              ? `Remove ${track.title} from favourites`
              : `Add ${track.title} to favourites`
          }
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavourite(track.id);
          }}
          className={`rounded-lg p-1.5 transition-all duration-200 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-sonora-accent ${
            isFavourite
              ? 'text-sonora-coral opacity-100'
              : 'text-zinc-500 opacity-60 hover:text-zinc-200 group-hover:opacity-100'
          }`}
        >
          <Heart className={`h-4 w-4 ${isFavourite ? 'fill-current' : ''}`} />
        </button>
      </div>

      {/* Track Duration */}
      <span className="hidden text-right text-xs tabular-nums text-zinc-400 sm:block">
        {formatTime(track.duration)}
      </span>
    </div>
  );
}
