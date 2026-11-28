import { Check, ListPlus, Plus } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useLibrary } from '../../context/LibraryContext';

export function PlaylistPickerButton({ trackId, onRequestCreatePlaylist }) {
  const { playlists, toggleTrackInPlaylist } = useLibrary();
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    const handleEsc = (e) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    window.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      window.removeEventListener('keydown', handleEsc);
    };
  }, [isOpen]);

  return (
    <div
      ref={containerRef}
      className="relative"
      onClick={(e) => e.stopPropagation()}
      onKeyDown={(e) => e.stopPropagation()}
    >
      <button
        type="button"
        aria-label="Add to playlist"
        aria-expanded={isOpen}
        title="Add to playlist"
        onClick={() => setIsOpen((prev) => !prev)}
        className="rounded-lg p-1.5 text-zinc-400 opacity-70 transition-all hover:scale-110 hover:text-white group-hover:opacity-100 focus:opacity-100 focus:outline-none focus:ring-2 focus:ring-sonora-accent"
      >
        <ListPlus className="h-4 w-4" />
      </button>

      {isOpen && (
        <div
          role="menu"
          className="absolute right-0 top-full z-40 mt-1.5 w-56 rounded-2xl border border-white/10 bg-sonora-panel p-1.5 shadow-2xl shadow-black/70 backdrop-blur-xl"
        >
          <p className="px-2.5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-zinc-500">
            Save to Playlist
          </p>

          <div className="max-h-48 space-y-0.5 overflow-y-auto">
            {playlists.length > 0 ? (
              playlists.map((pl) => {
                const isAdded = pl.trackIds.includes(trackId);
                return (
                  <button
                    key={pl.id}
                    type="button"
                    role="menuitem"
                    onClick={() => toggleTrackInPlaylist(pl.id, trackId)}
                    className="flex w-full items-center justify-between gap-2 rounded-xl px-2.5 py-2 text-left text-xs font-medium text-zinc-200 transition-colors hover:bg-white/10"
                  >
                    <span className="truncate">{pl.name}</span>
                    {isAdded && (
                      <Check className="h-3.5 w-3.5 shrink-0 text-sonora-accentSoft" />
                    )}
                  </button>
                );
              })
            ) : (
              <p className="px-2.5 py-2 text-xs text-zinc-500">
                No playlists yet
              </p>
            )}
          </div>

          {onRequestCreatePlaylist && (
            <button
              type="button"
              onClick={() => {
                setIsOpen(false);
                onRequestCreatePlaylist();
              }}
              className="mt-1 flex w-full items-center gap-2 border-t border-white/10 px-2.5 pt-2 pb-1.5 text-xs font-semibold text-sonora-accentSoft transition-colors hover:text-white"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>New Playlist</span>
            </button>
          )}
        </div>
      )}
    </div>
  );
}
