export type LangCode = 'ko' | 'en' | 'es' | 'fr' | 'ru'

export interface LangMeta {
  code: LangCode
  buttonLabel: string
  nativeName: string
  htmlLang: string
  locale: string
}

export const LANGUAGES: LangMeta[] = [
  { code: 'ko', buttonLabel: '한글', nativeName: '한국어', htmlLang: 'ko', locale: 'ko-KR' },
  { code: 'en', buttonLabel: 'ENG', nativeName: 'English', htmlLang: 'en', locale: 'en-US' },
  { code: 'es', buttonLabel: 'ESP', nativeName: 'Español', htmlLang: 'es', locale: 'es-ES' },
  { code: 'fr', buttonLabel: 'FRA', nativeName: 'Français', htmlLang: 'fr', locale: 'fr-FR' },
  { code: 'ru', buttonLabel: 'RUS', nativeName: 'Русский', htmlLang: 'ru', locale: 'ru-RU' },
]

export const LANG_STORAGE_KEY = 'arcana_atelier_lang_v1'

export function detectDeviceLanguage(overrideLang?: string): LangCode {
  const primaryRaw =
    overrideLang ??
    (typeof navigator !== 'undefined'
      ? navigator.language || (Array.isArray(navigator.languages) ? navigator.languages[0] : '') || 'en'
      : 'en')

  const lower = String(primaryRaw || 'en').toLowerCase().trim()
  if (lower.startsWith('ko')) return 'ko'
  if (lower.startsWith('es')) return 'es'
  if (lower.startsWith('fr')) return 'fr'
  if (lower.startsWith('ru')) return 'ru'
  return 'en'
}

export function loadInitialLanguage(): LangCode {
  try {
    const saved = localStorage.getItem(LANG_STORAGE_KEY)
    if (saved === 'ko' || saved === 'en' || saved === 'es' || saved === 'fr' || saved === 'ru') {
      return saved
    }
  } catch {
    // ignore
  }
  return detectDeviceLanguage()
}

export function saveLanguagePreference(lang: LangCode): void {
  try {
    localStorage.setItem(LANG_STORAGE_KEY, lang)
  } catch {
    // ignore
  }
}

export function getLangMeta(lang: LangCode): LangMeta {
  return LANGUAGES.find((l) => l.code === lang) ?? LANGUAGES[1]
}
