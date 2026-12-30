import type { Course, Progress } from '../types'

interface SidebarProps {
  courses: Course[]
  selectedCourseId: string
  selectedChapterId: string
  progress: Progress
  onSelectChapter: (courseId: string, chapterId: string) => void
}

export default function Sidebar({
  courses,
  selectedCourseId,
  selectedChapterId,
  progress,
  onSelectChapter,
}: SidebarProps) {
  const course = courses.find((c) => c.id === selectedCourseId) ?? courses[0]

  return (
    <aside className="flex w-64 shrink-0 flex-col border-r border-border bg-panel">
      <div className="border-b border-border px-4 py-4">
        <h1 className="text-lg font-bold text-text-primary">
          <span className="text-pyblue">🐍 Python</span> 学习站
        </h1>
        <p className="mt-1 text-xs text-text-secondary">零基础入门 · 边学边练</p>
        <div className="mt-3 inline-flex items-center gap-1 rounded-full border border-border bg-panel2 px-3 py-1 text-xs text-py-yellow">
          🔥 连续打卡 {progress.streakDays} 天
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto p-2">
        {course && (
          <div className="mb-2 px-2 text-xs font-semibold uppercase tracking-wider text-text-secondary">
            {course.title}
          </div>
        )}
        <ul className="space-y-1">
          {course?.chapters.map((ch, index) => {
            const active = ch.id === selectedChapterId
            const done = progress.completedChapters.includes(ch.id)
            return (
              <li key={ch.id}>
                <button
                  onClick={() => onSelectChapter(course.id, ch.id)}
                  className={`flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm transition ${
                    active
                      ? 'bg-panel2 text-text-primary ring-1 ring-accent'
                      : 'text-text-secondary hover:bg-panel2 hover:text-text-primary'
                  }`}
                >
                  <span
                    className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-xs ${
                      done ? 'bg-green-700 text-white' : 'bg-border text-text-secondary'
                    }`}
                  >
                    {done ? '✓' : index + 1}
                  </span>
                  <span className="truncate">{ch.title}</span>
                </button>
              </li>
            )
          })}
        </ul>
      </nav>

      <div className="border-t border-border px-4 py-3 text-xs text-text-secondary">
        进度保存在本设备 · 无需登录
      </div>
    </aside>
  )
}
