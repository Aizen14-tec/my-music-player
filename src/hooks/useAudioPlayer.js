import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { readStorage, writeStorage } from '../utils/storage';

/**
 * Encapsulates HTML5 Audio API playback, queue management, seeking, volume,
 * shuffle, and repeat logic in a single reusable hook.
 */
export function useAudioPlayer({ tracks, initialTrackId, onTrackPlayed }) {
  const audioRef = useRef(null);
  const isSeekingRef = useRef(false);
  const latestSeekTimeRef = useRef(0);
  const shouldAutoPlayRef = useRef(false);
  const onEndedRef = useRef(null);
  const onTrackPlayedRef = useRef(onTrackPlayed);
  onTrackPlayedRef.current = onTrackPlayed;

  const [queue, setQueue] = useState(tracks);
  const [currentTrackId, setCurrentTrackId] = useState(
    initialTrackId || tracks[0]?.id || null
  );
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(() => {
    const saved = readStorage('sonora_volume_v1', 0.8);
    return typeof saved === 'number' && saved >= 0 && saved <= 1 ? saved : 0.8;
  });
  const [isMuted, setIsMuted] = useState(() =>
    Boolean(readStorage('sonora_muted_v1', false))
  );
  const [isShuffle, setIsShuffle] = useState(false);
  const [repeatMode, setRepeatMode] = useState('off'); // 'off' | 'all' | 'one'
  const [audioError, setAudioError] = useState(null);

  const currentTrack = useMemo(
    () =>
      tracks.find((t) => t.id === currentTrackId) ||
      queue.find((t) => t.id === currentTrackId) ||
      tracks[0] ||
      null,
    [tracks, queue, currentTrackId]
  );

  // Create the single HTML5 Audio instance once and wire core events
  useEffect(() => {
    const audio = new Audio();
    audio.preload = 'metadata';
    audioRef.current = audio;

    const handleLoadedMetadata = () => {
      if (Number.isFinite(audio.duration)) {
        setDuration(audio.duration);
      }
    };

    const handleTimeUpdate = () => {
      if (!isSeekingRef.current) {
        setCurrentTime(audio.currentTime);
      }
    };

    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);
    const handleError = () => {
      setIsPlaying(false);
      setAudioError('Could not load or play this audio track.');
    };
    const handleEnded = () => {
      if (onEndedRef.current) {
        onEndedRef.current();
      }
    };

    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('play', handlePlay);
    audio.addEventListener('pause', handlePause);
    audio.addEventListener('error', handleError);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.pause();
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('pause', handlePause);
      audio.removeEventListener('error', handleError);
      audio.removeEventListener('ended', handleEnded);
      audio.src = '';
    };
  }, []);

  // Keep HTML5 Audio volume and mute synced with React state & LocalStorage
  useEffect(() => {
    writeStorage('sonora_volume_v1', volume);
    writeStorage('sonora_muted_v1', isMuted);
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = volume;
    audio.muted = isMuted;
  }, [volume, isMuted]);

  // Load new track source whenever currentTrack changes
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !currentTrack) return;

    setAudioError(null);
    setCurrentTime(0);
    setDuration(currentTrack.duration || 0);

    if (!currentTrack.audioUrl) {
      audio.pause();
      audio.removeAttribute('src');
      setIsPlaying(false);
      return;
    }

    audio.src = currentTrack.audioUrl;
    audio.load();

    if (shouldAutoPlayRef.current) {
      shouldAutoPlayRef.current = false;
      audio
        .play()
        .then(() => {
          setIsPlaying(true);
        })
        .catch((err) => {
          if (err?.name !== 'AbortError') {
            setIsPlaying(false);
            setAudioError('Playback was blocked or failed for this track.');
          }
        });
    }
  }, [currentTrack?.id, currentTrack?.audioUrl]);

  const switchToTrack = useCallback(
    (track, autoPlay = true) => {
      if (!track) return;

      // If the queue has 1 track (or navigation lands on the active track),
      // React won't re-run the track-change effect, so restart playback directly.
      if (track.id === currentTrackId) {
        const audio = audioRef.current;
        if (audio) {
          audio.currentTime = 0;
          setCurrentTime(0);
          if (autoPlay && track.audioUrl) {
            audio.play().catch((err) => {
              if (err?.name !== 'AbortError') {
                setIsPlaying(false);
                setAudioError('Playback was blocked or failed for this track.');
              }
            });
          }
        }
        if (autoPlay && onTrackPlayedRef.current) {
          onTrackPlayedRef.current(track.id);
        }
        return;
      }

      shouldAutoPlayRef.current = autoPlay;
      setCurrentTrackId(track.id);
      if (autoPlay && onTrackPlayedRef.current) {
        onTrackPlayedRef.current(track.id);
      }
    },
    [currentTrackId]
  );

  const togglePlay = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || !currentTrack?.audioUrl) return;

    if (audio.paused) {
      setAudioError(null);
      audio
        .play()
        .then(() => {
          if (onTrackPlayedRef.current) {
            onTrackPlayedRef.current(currentTrack.id);
          }
        })
        .catch((err) => {
          if (err?.name !== 'AbortError') {
            setAudioError('Unable to start playback.');
          }
        });
    } else {
      audio.pause();
    }
  }, [currentTrack]);

  const playTrack = useCallback(
    (track, customQueue) => {
      if (!track) return;
      if (Array.isArray(customQueue) && customQueue.length > 0) {
        setQueue(customQueue);
      }

      if (track.id === currentTrackId) {
        togglePlay();
        return;
      }

      switchToTrack(track, true);
    },
    [currentTrackId, togglePlay, switchToTrack]
  );

  const playCollection = useCallback(
    (collectionTracks) => {
      if (!Array.isArray(collectionTracks) || collectionTracks.length === 0) {
        return;
      }
      setQueue(collectionTracks);
      const first = collectionTracks[0];
      if (first.id === currentTrackId) {
        const audio = audioRef.current;
        if (audio) {
          audio.currentTime = 0;
          setCurrentTime(0);
          audio.play().catch(() => {});
        }
      } else {
        switchToTrack(first, true);
      }
    },
    [currentTrackId, switchToTrack]
  );

  const pickNextShuffleTrack = useCallback(() => {
    if (queue.length <= 1) return queue[0] || null;
    const candidates = queue.filter((t) => t.id !== currentTrackId);
    return candidates[Math.floor(Math.random() * candidates.length)];
  }, [queue, currentTrackId]);

  const nextTrack = useCallback(() => {
    if (queue.length === 0) return;

    if (isShuffle && queue.length > 1) {
      switchToTrack(pickNextShuffleTrack(), true);
      return;
    }

    const idx = queue.findIndex((t) => t.id === currentTrackId);
    const nextIdx = idx === -1 ? 0 : (idx + 1) % queue.length;
    switchToTrack(queue[nextIdx], true);
  }, [queue, currentTrackId, isShuffle, pickNextShuffleTrack, switchToTrack]);

  const prevTrack = useCallback(() => {
    const audio = audioRef.current;
    if (queue.length === 0) return;

    // Standard player behavior: restart current track if past 3 seconds
    if (audio && audio.currentTime > 3) {
      audio.currentTime = 0;
      setCurrentTime(0);
      return;
    }

    const idx = queue.findIndex((t) => t.id === currentTrackId);
    const prevIdx =
      idx === -1 ? 0 : (idx - 1 + queue.length) % queue.length;
    switchToTrack(queue[prevIdx], true);
  }, [queue, currentTrackId, switchToTrack]);

  // Keep ended handler fresh with latest repeat/shuffle/queue state
  onEndedRef.current = () => {
    const audio = audioRef.current;
    if (!audio || queue.length === 0) {
      setIsPlaying(false);
      return;
    }

    if (repeatMode === 'one') {
      audio.currentTime = 0;
      setCurrentTime(0);
      audio.play().catch(() => setIsPlaying(false));
      return;
    }

    if (isShuffle) {
      if (queue.length === 1) {
        if (repeatMode === 'all') {
          audio.currentTime = 0;
          setCurrentTime(0);
          audio.play().catch(() => setIsPlaying(false));
        } else {
          setIsPlaying(false);
          setCurrentTime(0);
          audio.currentTime = 0;
        }
        return;
      }
      switchToTrack(pickNextShuffleTrack(), true);
      return;
    }

    const idx = queue.findIndex((t) => t.id === currentTrackId);
    const isLastTrack = idx === queue.length - 1;

    if (isLastTrack && repeatMode === 'off') {
      setIsPlaying(false);
      setCurrentTime(0);
      audio.currentTime = 0;
      return;
    }

    const nextIdx = idx === -1 ? 0 : (idx + 1) % queue.length;
    switchToTrack(queue[nextIdx], true);
  };

  const commitSeek = useCallback(
    (newTime) => {
      const maxDuration = duration || currentTrack?.duration || 0;
      const clamped = Math.max(0, Math.min(newTime, maxDuration));
      isSeekingRef.current = false;
      latestSeekTimeRef.current = clamped;
      setCurrentTime(clamped);
      if (audioRef.current) {
        audioRef.current.currentTime = clamped;
      }
    },
    [duration, currentTrack?.duration]
  );

  const startSeeking = useCallback(() => {
    isSeekingRef.current = true;
    const handleGlobalRelease = () => {
      if (isSeekingRef.current) {
        commitSeek(latestSeekTimeRef.current);
      }
    };
    window.addEventListener('pointerup', handleGlobalRelease, { once: true });
    window.addEventListener('touchend', handleGlobalRelease, { once: true });
  }, [commitSeek]);

  const seekTo = useCallback(
    (newTime) => {
      const maxDuration = duration || currentTrack?.duration || 0;
      const clamped = Math.max(0, Math.min(newTime, maxDuration));
      latestSeekTimeRef.current = clamped;
      setCurrentTime(clamped);

      // Update audio element immediately when not mid-drag (e.g., click or arrow key)
      if (!isSeekingRef.current && audioRef.current) {
        audioRef.current.currentTime = clamped;
      }
    },
    [duration, currentTrack?.duration]
  );

  const changeVolume = useCallback(
    (nextVolume) => {
      const clamped = Math.max(0, Math.min(1, nextVolume));
      setVolume(clamped);
      if (clamped > 0 && isMuted) {
        setIsMuted(false);
      }
    },
    [isMuted]
  );

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => !prev);
  }, []);

  const toggleShuffle = useCallback(() => {
    setIsShuffle((prev) => !prev);
  }, []);

  const cycleRepeat = useCallback(() => {
    setRepeatMode((prev) =>
      prev === 'off' ? 'all' : prev === 'all' ? 'one' : 'off'
    );
  }, []);

  // Spacebar play/pause shortcut when focus is not in an interactive input or button
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.code !== 'Space') return;
      const tag = document.activeElement?.tagName;
      if (
        tag === 'INPUT' ||
        tag === 'TEXTAREA' ||
        tag === 'BUTTON' ||
        tag === 'SELECT'
      ) {
        return;
      }
      e.preventDefault();
      togglePlay();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [togglePlay]);

  return {
    queue,
    setQueue,
    currentTrack,
    currentTrackId,
    isPlaying,
    currentTime,
    duration,
    volume,
    isMuted,
    isShuffle,
    repeatMode,
    audioError,
    togglePlay,
    playTrack,
    playCollection,
    nextTrack,
    prevTrack,
    startSeeking,
    seekTo,
    commitSeek,
    changeVolume,
    toggleMute,
    toggleShuffle,
    cycleRepeat,
  };
}
