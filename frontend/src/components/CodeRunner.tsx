import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react'
import { EditorView, basicSetup } from 'codemirror'
import { python } from '@codemirror/lang-python'
import { oneDark } from '@codemirror/theme-one-dark'
import { getPyodide, runPython } from '../lib/pyodide'

export interface CodeRunnerHandle {
  setCode: (code: string) => void
  getCode: () => string
}

const DEFAULT_CODE = `print("你好，Python！")
print(1 + 2 * 3)
`

type Status = 'idle' | 'loading' | 'running'

export const CodeRunner = forwardRef<CodeRunnerHandle, object>(function CodeRunner(_props, ref) {
  const containerRef = useRef<HTMLDivElement>(null)
  const viewRef = useRef<EditorView | null>(null)
  const [status, setStatus] = useState<Status>('idle')
  const [output, setOutput] = useState('')
  const [hint, setHint] = useState('')

  useEffect(() => {
    if (!containerRef.current) return
    const view = new EditorView({
      doc: DEFAULT_CODE,
      extensions: [basicSetup, python(), oneDark],
      parent: containerRef.current,
    })
    viewRef.current = view
    return () => {
      view.destroy()
      viewRef.current = null
    }
  }, [])

  // 后台预加载 Pyodide，让首次运行更快
  useEffect(() => {
    getPyodide().then(
      () => setHint('Pyodide 已就绪'),
      () => setHint('Pyodide 加载失败'),
    )
  }, [])

  useImperativeHandle(ref, () => ({
    setCode(code: string) {
      const view = viewRef.current
      if (!view) return
      view.dispatch({ changes: { from: 0, to: view.state.doc.length, insert: code } })
      view.focus()
    },
    getCode() {
      return viewRef.current ? viewRef.current.state.doc.toString() : ''
    },
  }))

  async function handleRun() {
    const view = viewRef.current
    if (!view) return
    const code = view.state.doc.toString()
    setOutput('')
    setStatus('loading')
    setHint('正在加载 Python 运行时…')
    try {
      await getPyodide()
      setHint('')
      setStatus('running')
      const res = await runPython(code)
      if (res.error) {
        setOutput(res.error)
      } else {
        setOutput(res.output || (res.result !== undefined ? String(res.result) : '（无输出）'))
      }
    } catch (e) {
      setOutput(e instanceof Error ? e.message : String(e))
    } finally {
      setStatus('idle')
    }
  }

  return (
    <div className="flex h-full flex-col bg-panel">
      <div className="flex items-center justify-between border-b border-border px-3 py-2">
        <span className="font-mono text-sm text-text-secondary">代码编辑器 · Python</span>
        <button
          onClick={handleRun}
          disabled={status !== 'idle'}
          className="rounded-md bg-pyblue px-4 py-1.5 text-sm font-medium text-white transition hover:bg-[#2f628f] disabled:cursor-not-allowed disabled:opacity-50"
        >
          {status === 'idle' ? '▶ 运行' : status === 'loading' ? '加载中…' : '运行中…'}
        </button>
      </div>
      <div ref={containerRef} className="min-h-[200px] flex-1 overflow-auto" />
      <div className="border-t border-border">
        <div className="border-b border-border px-3 py-1 text-xs text-text-secondary">
          输出 {hint && <span className="ml-2 text-accent">{hint}</span>}
        </div>
        <pre className="max-h-[180px] overflow-auto whitespace-pre-wrap px-3 py-2 font-mono text-sm text-text-primary">
          {output || <span className="text-text-secondary">（运行后在此显示结果）</span>}
        </pre>
      </div>
    </div>
  )
})
