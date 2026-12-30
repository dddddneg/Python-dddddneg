import { useState } from 'react'
import type { Exercise } from '../types'

export interface JudgeResult {
  passed: boolean
  output: string
  error: string | null
}

interface ExerciseCardProps {
  exercise: Exercise
  passed: 'passed' | 'failed' | null
  onLoadCode: (code: string) => void
  onJudgeCoding: (exercise: Exercise) => Promise<JudgeResult>
  onRecordResult: (exerciseId: string, passed: boolean) => void
}

const difficultyLabel: Record<string, string> = {
  easy: '简单',
  medium: '中等',
  hard: '困难',
}

const difficultyColor: Record<string, string> = {
  easy: 'text-green-400',
  medium: 'text-yellow-400',
  hard: 'text-red-400',
}

export default function ExerciseCard({
  exercise,
  passed,
  onLoadCode,
  onJudgeCoding,
  onRecordResult,
}: ExerciseCardProps) {
  const [prediction, setPrediction] = useState('')
  const [judging, setJudging] = useState(false)
  const [judgeResult, setJudgeResult] = useState<JudgeResult | null>(null)
  const [predictionResult, setPredictionResult] = useState<boolean | null>(null)

  async function handleJudgeCoding() {
    setJudging(true)
    setJudgeResult(null)
    try {
      const result = await onJudgeCoding(exercise)
      setJudgeResult(result)
      onRecordResult(exercise.id, result.passed)
    } finally {
      setJudging(false)
    }
  }

  function handleCheckPrediction() {
    const expected = (exercise.expectedOutput ?? '').trim()
    const ok = prediction.trim() === expected
    setPredictionResult(ok)
    onRecordResult(exercise.id, ok)
  }

  return (
    <div className="rounded-lg border border-border bg-panel p-4">
      <div className="mb-2 flex items-center gap-2">
        <span className="rounded bg-panel2 px-2 py-0.5 text-xs text-text-secondary">
          {exercise.type === 'coding' ? '编程题' : '预测输出'}
        </span>
        <span className={`text-xs font-medium ${difficultyColor[exercise.difficulty]}`}>
          {difficultyLabel[exercise.difficulty]}
        </span>
        {passed === 'passed' && (
          <span className="ml-auto text-xs font-medium text-green-400">✓ 已通过</span>
        )}
        {passed === 'failed' && (
          <span className="ml-auto text-xs font-medium text-red-400">✗ 未通过</span>
        )}
      </div>

      <p className="whitespace-pre-wrap text-sm text-text-primary">{exercise.prompt}</p>

      {exercise.starterCode && (
        <pre className="mt-3 overflow-auto rounded-md bg-bg p-3 font-mono text-xs text-text-primary">
          {exercise.starterCode}
        </pre>
      )}

      {exercise.type === 'coding' ? (
        <div className="mt-3 flex items-center gap-2">
          {exercise.starterCode && (
            <button
              onClick={() => onLoadCode(exercise.starterCode ?? '')}
              className="rounded-md border border-border px-3 py-1.5 text-sm text-text-secondary hover:bg-panel2"
            >
              在右侧打开代码
            </button>
          )}
          <button
            onClick={handleJudgeCoding}
            disabled={judging}
            className="rounded-md bg-pyblue px-3 py-1.5 text-sm text-white hover:bg-[#2f628f] disabled:opacity-50"
          >
            {judging ? '判分中…' : '运行并判分'}
          </button>
        </div>
      ) : (
        <div className="mt-3 space-y-2">
          <textarea
            value={prediction}
            onChange={(e) => setPrediction(e.target.value)}
            placeholder="输入你预测的输出结果…"
            rows={2}
            className="w-full rounded-md border border-border bg-bg px-3 py-2 font-mono text-sm text-text-primary outline-none focus:border-accent"
          />
          <button
            onClick={handleCheckPrediction}
            className="rounded-md bg-pyblue px-3 py-1.5 text-sm text-white hover:bg-[#2f628f]"
          >
            检查答案
          </button>
        </div>
      )}

      {judgeResult && (
        <div
          className={`mt-3 rounded-md p-3 text-sm ${
            judgeResult.passed
              ? 'border border-green-800 bg-green-900/20 text-green-300'
              : 'border border-red-800 bg-red-900/20 text-red-300'
          }`}
        >
          <div className="font-medium">{judgeResult.passed ? '✅ 通过！' : '❌ 未通过'}</div>
          {judgeResult.error && (
            <pre className="mt-1 whitespace-pre-wrap font-mono text-xs">{judgeResult.error}</pre>
          )}
          {!judgeResult.passed && !judgeResult.error && (
            <>
              <div className="mt-1 text-xs">你的输出：</div>
              <pre className="whitespace-pre-wrap font-mono text-xs">{judgeResult.output || '（空）'}</pre>
              <div className="mt-1 text-xs">期望输出：</div>
              <pre className="whitespace-pre-wrap font-mono text-xs">{exercise.expectedOutput}</pre>
            </>
          )}
        </div>
      )}

      {predictionResult !== null && (
        <div
          className={`mt-3 rounded-md p-3 text-sm ${
            predictionResult
              ? 'border border-green-800 bg-green-900/20 text-green-300'
              : 'border border-red-800 bg-red-900/20 text-red-300'
          }`}
        >
          {predictionResult ? '✅ 正确！' : `❌ 不对，正确答案是：${exercise.expectedOutput}`}
        </div>
      )}

      {exercise.explanation && (judgeResult || predictionResult !== null) && (
        <div className="mt-3 rounded-md border border-border bg-panel2 p-3 text-sm text-text-secondary">
          <span className="font-medium text-text-primary">解析：</span>
          {exercise.explanation}
        </div>
      )}
    </div>
  )
}
