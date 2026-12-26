const INTRO_KEY = 'huzaif:intro-seen:v1'

export function shouldShowPrelude(): boolean {
  if (typeof window === 'undefined') return false
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false

  try {
    return window.sessionStorage.getItem(INTRO_KEY) !== '1'
  } catch {
    return true
  }
}

export function rememberIntro(): void {
  try {
    window.sessionStorage.setItem(INTRO_KEY, '1')
  } catch {
    return
  }
}
