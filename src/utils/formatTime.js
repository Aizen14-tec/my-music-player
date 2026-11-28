/**
 * Formats a duration in seconds into a mm:ss string (e.g., 185 -> "3:05").
 * Returns "0:00" for invalid or non-finite values.
 */
export function formatTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) {
    return '0:00';
  }
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}
