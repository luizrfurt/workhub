export const NOTIFICATION_SOUND = {
  id: 'som-12',
  file: 'som-12.mp3',
} as const

export function notificationSoundSrc(): string {
  return `/sounds/${NOTIFICATION_SOUND.file}`
}
