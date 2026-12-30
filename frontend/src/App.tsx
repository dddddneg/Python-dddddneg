import { useCallback, useEffect, useRef, useState } from 'react'
import Sidebar from './components/Sidebar'
import CourseView from './components/CourseView'
import { CodeRunner, type CodeRunnerHandle } from './components/CodeRunner'
import { fetchCourses, fetchChapter } from './lib/api'
import { runPython } from './lib/pyodide'
import { loadProgress, markChapterComplete, recordExerciseResult } from './lib/storage'
import type { ChapterContent, Course, Exercise, Progress } from './types'
import type { JudgeResult } from './components/ExerciseCard'

export default function App() {
  const [courses, setCourses] = useState<Course[]>([])
  const [selectedCourseId, setSelectedCourseId] = useState('')
  const [selectedChapterId, setSelectedChapterId] = useState('')
  const [chapter, setChapter] = useState<ChapterContent | null>(null)
  const [progress, setProgress] = useState<Progress>(() => loadProgress())
  const [error, setError] = useState<string | null>(null)
  const codeRunnerRef = useRef<CodeRunnerHandle>(null)

  useEffect(() => {
    fetchCourses()
      .then((cs) => {
        setCourses(cs)
        if (cs.length > 0) {
          setSelectedCourseId(cs[0].id)
          if (cs[0].chapters.length > 0) {
            setSelectedChapterId(cs[0].chapters[0].id)
          }
        }
      })
      .catch((e) => setError(e instanceof Error ? e.message : String(e)))
  }, [])

  useEffect(() => {
    if (!selectedCourseId || !selectedChapterId) return
    setChapter(null)
    fetchChapter(selectedCourseId, selectedChapterId)
      .then(setChapter)
      .catch((e) => setError(e instanceof Error ? e.message : String(e)))
  }, [selectedCourseId, selectedChapterId])

  const handleSelectChapter = useCallback((courseId: string, chapterId: string) => {
    setSelectedCourseId(courseId)
    setSelectedChapterId(chapterId)
  }, [])

  const handleRunCode = useCallback((code: string) => {
    codeRunnerRef.current?.setCode(code)
  }, [])

  const handleJudgeCoding = useCallback(async (exercise: Exercise): Promise<JudgeResult> => {
    const code = codeRunnerRef.current?.getCode() ?? ''
    const res = await runPython(code)
    const expected = (exercise.expectedOutput ?? '').trim()
    const passed = !res.error && res.output.trim() === expected
    return { passed, output: res.output, error: res.error }
  }, [])

  const handleRecordResult = useCallback((exerciseId: string, passed: boolean) => {
    recordExerciseResult(exerciseId, passed)
    setProgress(loadProgress())
  }, [])

  const handleMarkComplete = useCallback((chapterId: string) => {
    markChapterComplete(chapterId)
    setProgress(loadProgress())
  }, [])

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar
        courses={courses}
        selectedCourseId={selectedCourseId}
        selectedChapterId={selectedChapterId}
        progress={progress}
        onSelectChapter={handleSelectChapter}
      />
      <main className="flex-1 overflow-y-auto bg-bg">
        {error ? (
          <div className="p-8 text-red-400">
            <div>加载失败：{error}</div>
            <div className="mt-2 text-text-secondary">
              请确认后端已启动（uvicorn backend.main:app --reload），并已通过 npm run dev 启动前端。
            </div>
          </div>
        ) : (
          <CourseView
            chapter={chapter}
            progress={progress}
            onRunCode={handleRunCode}
            onJudgeCoding={handleJudgeCoding}
            onRecordResult={handleRecordResult}
            onMarkComplete={handleMarkComplete}
          />
        )}
      </main>
      <div className="w-[420px] shrink-0 border-l border-border">
        <CodeRunner ref={codeRunnerRef} />
      </div>
    </div>
  )
}
