# 🐍 Python 学习站

面向中文零基础学习者的 Python 学习网站 MVP。核心亮点：**在浏览器里直接运行 Python**（Pyodide/WASM，无需安装、无需服务器），配套系统化课程、练习题自动判分和本地进度打卡。

## 技术栈

| 层 | 技术 |
|----|------|
| 前端 | React + TypeScript + Vite + Tailwind CSS（暗色极客风） |
| 代码编辑器 | CodeMirror 6 |
| 在线运行 | Pyodide（浏览器本地执行，CDN 加载） |
| 后端 | FastAPI（服务课程内容 + 题库） |
| 进度 | 本地 localStorage（无需登录，按设备独立） |

## 目录结构

```
.
├── frontend/                 # 前端（React + TS + Vite）
│   ├── src/
│   │   ├── App.tsx           # 主布局（侧边栏 + 内容 + 代码运行器）
│   │   ├── components/       # CodeRunner / Sidebar / CourseView / ExerciseCard
│   │   └── lib/              # pyodide / storage / api
│   └── ...
└── backend/                  # 后端（FastAPI）
    ├── main.py               # API 入口
    ├── requirements.txt
    └── content/
        ├── courses.json      # 课程与章节元数据
        ├── chapters/*.md     # 章节内容（Markdown，直接编辑即可）
        └── exercises/*.json  # 每章练习题
```

## 本地运行

### 1. 后端

```bash
cd backend
python -m venv .venv
# Windows:
.venv\Scripts\activate
# macOS/Linux:
source .venv/bin/activate

pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

后端默认监听 `http://127.0.0.1:8000`，接口：

- `GET /api/health` — 健康检查
- `GET /api/courses` — 课程列表
- `GET /api/courses/{course_id}/chapters/{chapter_id}` — 章节内容 + 练习题

### 2. 前端

```bash
cd frontend
npm install   # 或 pnpm install
npm run dev
```

浏览器打开 `http://localhost:5173`。Vite 已配置 `/api` 代理到 `http://127.0.0.1:8000`。

## 如何添加/修改课程内容

课程内容以**文件形式**存放，直接编辑即可，无需改代码：

1. **新增章节**：在 `backend/content/chapters/` 放一个 `章节id.md`，并在 `courses.json` 的 `chapters` 里登记。
2. **添加练习**：在 `backend/content/exercises/` 放 `章节id.json`。

练习字段说明：

```json
{
  "id": "ex-hello-world-1",
  "chapterId": "hello-world",
  "type": "coding",              // coding=编程题 | predict_output=预测输出
  "difficulty": "easy",          // easy | medium | hard
  "prompt": "题目描述",
  "starterCode": "print()",      // 初始代码（可选）
  "expectedOutput": "Hello, World!",  // 期望输出/正确答案
  "explanation": "答案解析"
}
```

## 说明

- **在线运行**：Python 代码由 Pyodide 在用户浏览器本地执行，首次运行会从 CDN 加载运行时（约几秒）。
- **进度**：保存在浏览器 localStorage，不同设备进度独立、不同步。
- `input()` 在浏览器环境支持有限，课程内容以 `print()` 输出练习为主。
