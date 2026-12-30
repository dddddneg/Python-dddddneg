// Pyodide 加载与 Python 代码执行（浏览器本地运行）

export interface PyodideLike {
  runPythonAsync(code: string): Promise<unknown>
  setStdout(options: { batched: (text: string) => void }): void
  setStderr(options: { batched: (text: string) => void }): void
  loadPackage(names: string[] | string): Promise<void>
}

const PYODIDE_VERSION = '0.26.4'
const PYODIDE_CDN = `https://cdn.jsdelivr.net/pyodide/v${PYODIDE_VERSION}/full/`

let pyodidePromise: Promise<PyodideLike> | null = null

declare global {
  interface Window {
    loadPyodide?: (options: { indexURL: string }) => Promise<PyodideLike>
  }
}

function injectScript(src: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const existing = document.querySelector(`script[src="${src}"]`)
    if (existing) {
      resolve()
      return
    }
    const script = document.createElement('script')
    script.src = src
    script.onload = () => resolve()
    script.onerror = () => reject(new Error(`加载 Pyodide 脚本失败：${src}`))
    document.head.appendChild(script)
  })
}

async function loadPyodideFromCDN(): Promise<PyodideLike> {
  await injectScript(`${PYODIDE_CDN}pyodide.js`)
  if (typeof window.loadPyodide !== 'function') {
    throw new Error('Pyodide 未正确加载（window.loadPyodide 不存在）')
  }
  return window.loadPyodide({ indexURL: PYODIDE_CDN })
}

/** 获取（懒加载、单例）Pyodide 实例 */
export function getPyodide(): Promise<PyodideLike> {
  if (!pyodidePromise) {
    pyodidePromise = loadPyodideFromCDN()
  }
  return pyodidePromise
}

/** 运行 Python 代码，返回输出 / 错误 / 结果 */
export async function runPython(code: string): Promise<{ output: string; error: string | null; result: unknown }> {
  const pyodide = await getPyodide()
  let output = ''
  pyodide.setStdout({ batched: (text) => (output += text) })
  pyodide.setStderr({ batched: (text) => (output += text) })

  let error: string | null = null
  let result: unknown
  try {
    result = await pyodide.runPythonAsync(code)
  } catch (e) {
    error = e instanceof Error ? e.message : String(e)
  }
  return { output, error, result }
}
