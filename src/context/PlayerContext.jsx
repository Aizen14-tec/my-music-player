import { createContext, useContext } from 'react';
import { useAudioPlayer } from '../hooks/useAudioPlayer';

const PlayerContext = createContext(null);

export function PlayerProvider({
  tracks,
  initialTrackId,
  onTrackPlayed,
  children,
}) {
  const player = useAudioPlayer({ tracks, initialTrackId, onTrackPlayed });
  return (
    <PlayerContext.Provider value={player}>{children}</PlayerContext.Provider>
  );
}

export function usePlayer() {
  const ctx = useContext(PlayerContext);
  if (!ctx) {
    throw new Error('usePlayer must be used inside a PlayerProvider');
  }
  return ctx;
}
