import { ListPlus, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

export function CreatePlaylistModal({ isOpen, onClose, onCreate }) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;
    setName('');
    setDescription('');
    const timer = setTimeout(() => inputRef.current?.focus(), 20);
    return () => clearTimeout(timer);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    onCreate({ name, description });
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="create-playlist-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-3xl border border-white/10 bg-sonora-panel p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-5 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-sonora-accent to-sonora-coral text-white">
              <ListPlus className="h-4 w-4" />
            </div>
            <h2
              id="create-playlist-title"
              className="text-lg font-bold text-white"
            >
              Create Playlist
            </h2>
          </div>
          <button
            type="button"
            aria-label="Close modal"
            onClick={onClose}
            className="rounded-lg p-1.5 text-zinc-400 transition-colors hover:bg-white/10 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="playlist-name"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-zinc-400"
            >
              Playlist Name
            </label>
            <input
              ref={inputRef}
              id="playlist-name"
              type="text"
              maxLength={60}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Evening Coding Mix"
              className="w-full rounded-xl border border-white/10 bg-sonora-card px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 focus:border-sonora-accent focus:outline-none"
              required
            />
          </div>

          <div>
            <label
              htmlFor="playlist-description"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-zinc-400"
            >
              Description (Optional)
            </label>
            <textarea
              id="playlist-description"
              rows={2}
              maxLength={140}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe the vibe or mood..."
              className="w-full resize-none rounded-xl border border-white/10 bg-sonora-card px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 focus:border-sonora-accent focus:outline-none"
            />
          </div>

          <div className="flex items-center justify-end gap-2.5 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-full border border-white/10 px-4 py-2 text-xs font-semibold text-zinc-300 transition-colors hover:bg-white/10 hover:text-white"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!name.trim()}
              className="rounded-full bg-gradient-to-r from-sonora-accent to-sonora-coral px-5 py-2 text-xs font-semibold text-white shadow-lg transition-transform hover:scale-105 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Create Playlist
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
