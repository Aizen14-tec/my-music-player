const LOCAL_ARTWORKS = [
  '/artwork/midnight-horizon.svg',
  '/artwork/neon-drift.svg',
  '/artwork/velvet-echoes.svg',
  '/artwork/solar-bloom.svg',
  '/artwork/obsidian-pulse.svg',
  '/artwork/ambient-tides.svg',
];

/**
 * Parses a filename like "Artist - Song Name.mp3" into { title, artist }.
 */
export function parseAudioFilename(filename) {
  const withoutExt = filename.replace(/\.[^/.]+$/, '').trim();
  const parts = withoutExt.split(/\s+-\s+/);
  if (parts.length >= 2) {
    return {
      artist: parts[0].trim() || 'Local Artist',
      title: parts.slice(1).join(' - ').trim() || withoutExt,
    };
  }
  return {
    artist: 'Local Upload',
    title: withoutExt || 'Untitled Track',
  };
}

/**
 * Reads the real duration (in seconds) of an audio Object URL using HTML5 Audio.
 */
export function readAudioDuration(objectUrl) {
  return new Promise((resolve) => {
    const probe = new Audio();
    probe.preload = 'metadata';

    const cleanup = () => {
      probe.removeEventListener('loadedmetadata', onLoaded);
      probe.removeEventListener('error', onError);
      probe.src = '';
    };

    const onLoaded = () => {
      const secs = Number.isFinite(probe.duration) ? probe.duration : 0;
      cleanup();
      resolve(secs);
    };

    const onError = () => {
      cleanup();
      resolve(0);
    };

    probe.addEventListener('loadedmetadata', onLoaded);
    probe.addEventListener('error', onError);
    probe.src = objectUrl;
  });
}

/**
 * Converts a browser File into a SONORA track object with an Object URL.
 */
export async function createTrackFromFile(file, indexOffset = 0) {
  const objectUrl = URL.createObjectURL(file);
  const { title, artist } = parseAudioFilename(file.name);
  const duration = await readAudioDuration(objectUrl);
  const artwork = LOCAL_ARTWORKS[indexOffset % LOCAL_ARTWORKS.length];

  return {
    id: `local-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    title,
    artist,
    albumId: 'alb-local-uploads',
    albumTitle: 'Local Uploads',
    genre: 'Local Audio',
    duration,
    artwork,
    audioUrl: objectUrl,
    isLocal: true,
    fileName: file.name,
  };
}
