// In-memory flag resets on full page load/reload while preventing replays
// during client-side SPA navigation back to '/'.
let hasPlayedIntro = false

export function getHasPlayedIntro() {
  return hasPlayedIntro
}

export function markIntroPlayed() {
  hasPlayedIntro = true
}

export function resetIntroPlayback() {
  hasPlayedIntro = false
}
