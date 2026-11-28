import {
  Heart,
  Pause,
  Play,
  Repeat,
  Repeat1,
  Shuffle,
  SkipBack,
  SkipForward,
  Volume1,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { formatTime } from '../../utils/formatTime';

export function PlayerBar({
  currentTrack,
  isPlaying,
  currentTime,
  duration,
  volume,
  isMuted,
  isShuffle,
  repeatMode,
  audioError,
  isFavourite,
  onTogglePlay,
  onPrev,
  onNext,
  onStartSeeking,
  onSeek,
  onCommitSeek,
  onVolumeChange,
  onToggleMute,
  onToggleShuffle,
  onCycleRepeat,
  onToggleFavourite,
}) {
  const safeDuration = duration || currentTrack?.duration || 0;
  const maxSlider = safeDuration > 0 ? safeDuration : 100;
  const clampedTime = Math.min(currentTime, maxSlider);
  const progressPct =
    safeDuration > 0 ? Math.min(100, (clampedTime / safeDuration) * 100) : 0;

  const effectiveVolume = isMuted ? 0 : volume;
  const VolumeIcon =
    effectiveVolume === 0 ? VolumeX : effectiveVolume < 0.5 ? Volume1 : Volume2;

  const renderProgressSlider = (heightClass) => (
    <input
      type="range"
      min={0}
      max={maxSlider}
      step={0.1}
      value={clampedTime}
      disabled={!currentTrack || safeDuration <= 0}
      onPointerDown={onStartSeeking}
      onMouseDown={onStartSeeking}
      onTouchStart={onStartSeeking}
      onChange={(e) => onSeek(Number(e.target.value))}
      onPointerUp={(e) => onCommitSeek(Number(e.currentTarget.value))}
      onMouseUp={(e) => onCommitSeek(Number(e.currentTarget.value))}
      onTouchEnd={(e) => onCommitSeek(Number(e.currentTarget.value))}
      aria-label="Seek track progress"
      style={{
        background: `linear-gradient(to right, #8b5cf6 ${progressPct}%, rgba(255,255,255,0.14) ${progressPct}%)`,
      }}
      className={`${heightClass} w-full cursor-pointer appearance-none rounded-full accent-white disabled:cursor-not-allowed disabled:opacity-50`}
    />
  );

  return (
    <footer className="z-30 border-t border-sonora-border bg-sonora-panel/95 px-3 py-2.5 backdrop-blur-xl sm:px-5 sm:py-3">
      {audioError && (
        <div
          role="alert"
          className="mx-auto mb-2 max-w-screen-2xl rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 py-1 text-center text-xs text-rose-300"
        >
          {audioError}
        </div>
      )}

      <div className="mx-auto grid max-w-screen-2xl grid-cols-[minmax(0,1fr)_auto] items-center gap-2 sm:gap-3 md:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)_minmax(0,1fr)] md:gap-4">
        {/* Left: Current Track Info */}
        <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
          {currentTrack ? (
            <>
              <img
                src={currentTrack.artwork}
                alt={currentTrack.title}
                className="h-11 w-11 shrink-0 rounded-xl object-cover shadow-md ring-1 ring-white/10 sm:h-12 sm:w-12"
              />
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-white">
                  {currentTrack.title}
                </p>
                <p className="truncate text-xs text-zinc-400">
                  {currentTrack.artist}
                </p>
              </div>
              <button
                type="button"
                aria-label={
                  isFavourite ? 'Remove from favourites' : 'Add to favourites'
                }
                onClick={() => onToggleFavourite(currentTrack.id)}
                className={`shrink-0 rounded-lg p-1.5 transition-transform hover:scale-110 ${
                  isFavourite
                    ? 'text-sonora-coral'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                <Heart
                  className={`h-4 w-4 ${isFavourite ? 'fill-current' : ''}`}
                />
              </button>
            </>
          ) : (
            <div className="text-xs text-zinc-500">Select a track to play</div>
          )}
        </div>

        {/* Center: Playback Controls + Progress Bar */}
        <div className="flex flex-col items-end gap-1.5 md:items-center">
          <div className="flex items-center gap-1 sm:gap-4">
            <button
              type="button"
              aria-label="Toggle shuffle"
              aria-pressed={isShuffle}
              title={isShuffle ? 'Shuffle: On' : 'Shuffle: Off'}
              onClick={onToggleShuffle}
              className={`hidden rounded-lg p-1.5 transition-colors md:inline-flex ${
                isShuffle
                  ? 'text-sonora-accentSoft'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              <Shuffle className="h-4 w-4" />
            </button>

            <button
              type="button"
              aria-label="Previous track"
              onClick={onPrev}
              className="rounded-lg p-1.5 text-zinc-300 transition-colors hover:text-white"
            >
              <SkipBack className="h-5 w-5 fill-current" />
            </button>

            <button
              type="button"
              aria-label={isPlaying ? 'Pause' : 'Play'}
              onClick={onTogglePlay}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-zinc-950 shadow-lg transition-transform duration-150 hover:scale-105 active:scale-95 sm:h-10 sm:w-10"
            >
              {isPlaying ? (
                <Pause className="h-4 w-4 fill-current sm:h-5 sm:w-5" />
              ) : (
                <Play className="ml-0.5 h-4 w-4 fill-current sm:h-5 sm:w-5" />
              )}
            </button>

            <button
              type="button"
              aria-label="Next track"
              onClick={onNext}
              className="rounded-lg p-1.5 text-zinc-300 transition-colors hover:text-white"
            >
              <SkipForward className="h-5 w-5 fill-current" />
            </button>

            <button
              type="button"
              aria-label={`Repeat mode: ${repeatMode}`}
              title={`Repeat: ${repeatMode}`}
              onClick={onCycleRepeat}
              className={`hidden rounded-lg p-1.5 transition-colors md:inline-flex ${
                repeatMode !== 'off'
                  ? 'text-sonora-accentSoft'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              {repeatMode === 'one' ? (
                <Repeat1 className="h-4 w-4" />
              ) : (
                <Repeat className="h-4 w-4" />
              )}
            </button>
          </div>

          {/* Seek Progress Bar (desktop & tablet) */}
          <div className="hidden w-full max-w-lg items-center gap-2.5 md:flex">
            <span className="w-9 text-right text-[11px] tabular-nums text-zinc-400">
              {formatTime(clampedTime)}
            </span>
            {renderProgressSlider('h-1.5')}
            <span className="w-9 text-[11px] tabular-nums text-zinc-400">
              {formatTime(safeDuration)}
            </span>
          </div>
        </div>

        {/* Right: Volume Control */}
        <div className="hidden items-center justify-end gap-2 md:flex">
          <button
            type="button"
            aria-label={isMuted ? 'Unmute' : 'Mute'}
            onClick={onToggleMute}
            className="rounded-lg p-1.5 text-zinc-400 transition-colors hover:text-white"
          >
            <VolumeIcon className="h-4 w-4" />
          </button>
          <input
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={effectiveVolume}
            onChange={(e) => onVolumeChange(Number(e.target.value))}
            aria-label="Volume"
            style={{
              background: `linear-gradient(to right, #a78bfa ${
                effectiveVolume * 100
              }%, rgba(255,255,255,0.14) ${effectiveVolume * 100}%)`,
            }}
            className="h-1.5 w-24 cursor-pointer appearance-none rounded-full accent-white lg:w-28"
          />
        </div>
      </div>

      {/* Compact Mobile Progress + Secondary Controls Row */}
      <div className="mt-2 flex items-center gap-2 md:hidden">
        <button
          type="button"
          aria-label="Toggle shuffle"
          aria-pressed={isShuffle}
          onClick={onToggleShuffle}
          className={`shrink-0 rounded p-1 transition-colors ${
            isShuffle ? 'text-sonora-accentSoft' : 'text-zinc-400'
          }`}
        >
          <Shuffle className="h-3.5 w-3.5" />
        </button>

        <span className="text-[10px] tabular-nums text-zinc-400">
          {formatTime(clampedTime)}
        </span>
        {renderProgressSlider('h-1')}
        <span className="text-[10px] tabular-nums text-zinc-400">
          {formatTime(safeDuration)}
        </span>

        <button
          type="button"
          aria-label={`Repeat mode: ${repeatMode}`}
          onClick={onCycleRepeat}
          className={`shrink-0 rounded p-1 transition-colors ${
            repeatMode !== 'off' ? 'text-sonora-accentSoft' : 'text-zinc-400'
          }`}
        >
          {repeatMode === 'one' ? (
            <Repeat1 className="h-3.5 w-3.5" />
          ) : (
            <Repeat className="h-3.5 w-3.5" />
          )}
        </button>

        <button
          type="button"
          aria-label={isMuted ? 'Unmute' : 'Mute'}
          onClick={onToggleMute}
          className="shrink-0 rounded p-1 text-zinc-400"
        >
          <VolumeIcon className="h-3.5 w-3.5" />
        </button>
      </div>
    </footer>
  );
}
