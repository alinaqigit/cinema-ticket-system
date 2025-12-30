/**
 * MOVIE UTILITIES
 * Helper functions for determining movie status and timing
 */

export interface Movie {
  id: string;
  name: string;
  startTime: string;
  duration: number; // in minutes
}

export type MovieStatus = "not-started" | "playing" | "ended";

/**
 * Get the current status of a movie
 * @param startTime - ISO string of movie start time
 * @param duration - Movie duration in minutes
 * @returns Current status of the movie
 */
export function getMovieStatus(
  startTime: string,
  duration: number
): MovieStatus {
  const now = new Date().getTime();
  const start = new Date(startTime).getTime();
  const end = start + duration * 60 * 1000;

  if (now < start) {
    return "not-started";
  } else if (now >= start && now < end) {
    return "playing";
  } else {
    return "ended";
  }
}

/**
 * Check if a movie has started (playing or ended)
 * @param startTime - ISO string of movie start time
 * @param duration - Movie duration in minutes
 * @returns true if movie has started
 */
export function hasMovieStarted(startTime: string, duration: number): boolean {
  const status = getMovieStatus(startTime, duration);
  return status === "playing" || status === "ended";
}

/**
 * Check if a movie is currently playing
 * @param startTime - ISO string of movie start time
 * @param duration - Movie duration in minutes
 * @returns true if movie is playing
 */
export function isMoviePlaying(startTime: string, duration: number): boolean {
  return getMovieStatus(startTime, duration) === "playing";
}
