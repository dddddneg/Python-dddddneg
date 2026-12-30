// 本地学习进度存储（localStorage，按设备独立）
import type { Progress } from '../types'

const STORAGE_KEY = 'python-learn-progress'

function today(): string {
  const d = new Date()
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

function yesterday(): string {
  const d = new Date()
  d.setDate(d.getDate() - 1)
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

export function loadProgress(): Progress {
  const empty: Progress = {
    completedChapters: [],
    exerciseResults: {},
    streakDays: 0,
    lastActiveDate: '',
  }
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return empty
    const parsed = JSON.parse(raw) as Progress
    return { ...empty, ...parsed }
  } catch {
    return empty
  }
}

export function saveProgress(progress: Progress): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
  } catch {
    // 忽略存储失败
  }
}

/** 记录「今日活跃」，更新连续打卡天数 */
export function touchToday(progress: Progress): Progress {
  const t = today()
  if (progress.lastActiveDate === t) return progress
  let streak = progress.streakDays
  if (progress.lastActiveDate === yesterday()) {
    streak += 1
  } else {
    streak = 1
  }
  return { ...progress, streakDays: streak, lastActiveDate: t }
}

export function markChapterComplete(chapterId: string): void {
  const progress = touchToday(loadProgress())
  if (!progress.completedChapters.includes(chapterId)) {
    progress.completedChapters.push(chapterId)
  }
  saveProgress(progress)
}

export function recordExerciseResult(exerciseId: string, passed: boolean): void {
  const progress = touchToday(loadProgress())
  progress.exerciseResults[exerciseId] = passed ? 'passed' : 'failed'
  saveProgress(progress)
}
