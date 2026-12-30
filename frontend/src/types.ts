// 全局类型定义

export type CourseLevel = 'beginner' | 'intermediate' | 'advanced'

export interface CourseChapter {
  id: string
  title: string
  order: number
}

export interface Course {
  id: string
  title: string
  description: string
  level: CourseLevel
  chapters: CourseChapter[]
}

export type ExerciseType = 'predict_output' | 'coding'
export type ExerciseDifficulty = 'easy' | 'medium' | 'hard'

export interface Exercise {
  id: string
  chapterId: string
  type: ExerciseType
  difficulty: ExerciseDifficulty
  prompt: string
  starterCode?: string
  expectedOutput?: string
  explanation?: string
}

export interface ChapterContent {
  id: string
  title: string
  content: string
  exercises: Exercise[]
}

export interface RunResult {
  output: string
  error: string | null
  result: unknown
}

export interface Progress {
  completedChapters: string[]
  exerciseResults: Record<string, 'passed' | 'failed'>
  streakDays: number
  lastActiveDate: string
}
