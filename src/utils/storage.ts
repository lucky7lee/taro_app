import type { SavedReading } from '../types/tarot'

const STORAGE_KEY = 'arcana_atelier_readings_v1'
const MAX_HISTORY = 30

export function loadSavedReadings(): SavedReading[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed
  } catch {
    return []
  }
}

export function saveReadingToHistory(entry: SavedReading): SavedReading[] {
  const existing = loadSavedReadings().filter((item) => item.id !== entry.id)
  const updated = [entry, ...existing].slice(0, MAX_HISTORY)
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
  } catch {
    // Ignore storage quota issues
  }
  return updated
}

export function deleteReadingFromHistory(id: string): SavedReading[] {
  const updated = loadSavedReadings().filter((item) => item.id !== id)
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
  } catch {
    // Ignore storage issues
  }
  return updated
}

export function formatReadingDate(timestamp: number): string {
  const d = new Date(timestamp)
  const month = d.getMonth() + 1
  const day = d.getDate()
  const hours = String(d.getHours()).padStart(2, '0')
  const minutes = String(d.getMinutes()).padStart(2, '0')
  return `${month}월 ${day}일 ${hours}:${minutes}`
}
