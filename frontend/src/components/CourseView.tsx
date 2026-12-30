import Markdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import type { ChapterContent, Exercise, Progress } from '../types'
import ExerciseCard, { type JudgeResult } from './ExerciseCard'

interface CourseViewProps {
  chapter: ChapterContent | null
  progress: Progress
  onRunCode: (code: string) => void
  onJudgeCoding: (exercise: Exercise) => Promise<JudgeResult>
  onRecordResult: (exerciseId: string, passed: boolean) => void
  onMarkComplete: (chapterId: string) => void
}

export default function CourseView({
  chapter,
  progress,
  onRunCode,
  onJudgeCoding,
  onRecordResult,
  onMarkComplete,
}: CourseViewProps) {
  if (!chapter) {
    return (
      <div className="flex h-full items-center justify-center text-text-secondary">
        正在加载课程内容…
      </div>
    )
  }

  const isDone = progress.completedChapters.includes(chapter.id)

  return (
    <div className="mx-auto max-w-3xl px-8 py-8">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-text-primary">{chapter.title}</h2>
      </div>

      <article className="prose-invert max-w-none">
        <Markdown
          remarkPlugins={[remarkGfm]}
          components={{
            code(props) {
              const { className, children } = props
              const match = /language-(\w+)/.exec(className || '')
              const code = String(children).replace(/\n$/, '')
              if (!match) {
                return (
                  <code className="rounded bg-panel2 px-1.5 py-0.5 font-mono text-sm text-accent">
                    {children}
                  </code>
                )
              }
              const isPython = match[1] === 'python'
              return (
                <div className="my-4 overflow-hidden rounded-lg border border-border">
                  <div className="flex items-center justify-between border-b border-border bg-panel2 px-3 py-1.5">
                    <span className="font-mono text-xs text-text-secondary">
                      {match?.[1] ?? 'text'}
                    </span>
                    {isPython && (
                      <button
                        onClick={() => onRunCode(code)}
                        className="rounded bg-pyblue px-2.5 py-1 text-xs text-white hover:bg-[#2f628f]"
                      >
                        ▶ 运行这段代码
                      </button>
                    )}
                  </div>
                  <pre className="overflow-auto bg-bg p-3">
                    <code className="font-mono text-sm text-text-primary">{code}</code>
                  </pre>
                </div>
              )
            },
            // 让正文样式适配暗色主题
            h1: ({ children }) => <h1 className="mt-6 mb-3 text-2xl font-bold text-text-primary">{children}</h1>,
            h2: ({ children }) => <h2 className="mt-5 mb-2 text-xl font-bold text-text-primary">{children}</h2>,
            h3: ({ children }) => <h3 className="mt-4 mb-2 text-lg font-semibold text-text-primary">{children}</h3>,
            p: ({ children }) => <p className="my-3 leading-7 text-text-primary">{children}</p>,
            ul: ({ children }) => <ul className="my-3 list-disc space-y-1 pl-6 text-text-primary">{children}</ul>,
            ol: ({ children }) => <ol className="my-3 list-decimal space-y-1 pl-6 text-text-primary">{children}</ol>,
            li: ({ children }) => <li className="leading-7">{children}</li>,
            strong: ({ children }) => <strong className="font-semibold text-py-yellow">{children}</strong>,
            a: ({ children, href }) => (
              <a href={href} target="_blank" rel="noreferrer" className="text-accent underline">
                {children}
              </a>
            ),
            table: ({ children }) => (
              <div className="my-4 overflow-auto">
                <table className="w-full border-collapse text-sm">{children}</table>
              </div>
            ),
            th: ({ children }) => (
              <th className="border border-border bg-panel2 px-3 py-1.5 text-left text-text-primary">{children}</th>
            ),
            td: ({ children }) => (
              <td className="border border-border px-3 py-1.5 text-text-primary">{children}</td>
            ),
          }}
        >
          {chapter.content}
        </Markdown>
      </article>

      {chapter.exercises.length > 0 && (
        <section className="mt-10">
          <h3 className="mb-4 text-xl font-bold text-text-primary">📝 本章练习</h3>
          <div className="space-y-4">
            {chapter.exercises.map((ex) => (
              <ExerciseCard
                key={ex.id}
                exercise={ex}
                passed={progress.exerciseResults[ex.id] ?? null}
                onLoadCode={onRunCode}
                onJudgeCoding={onJudgeCoding}
                onRecordResult={onRecordResult}
              />
            ))}
          </div>
        </section>
      )}

      <div className="mt-10 border-t border-border pt-6">
        <button
          onClick={() => onMarkComplete(chapter.id)}
          className={`rounded-md px-4 py-2 text-sm font-medium transition ${
            isDone
              ? 'border border-green-800 bg-green-900/20 text-green-400'
              : 'bg-pyblue text-white hover:bg-[#2f628f]'
          }`}
        >
          {isDone ? '✓ 本章已完成' : '标记本章为已完成'}
        </button>
      </div>
    </div>
  )
}
