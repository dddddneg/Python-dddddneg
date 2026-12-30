# 🐍 Python 学习站

面向中文零基础学习者的 Python 学习网站 MVP。核心亮点：**在浏览器里直接运行 Python**（Pyodide/WASM，无需安装、无需服务器），配套系统化课程（14 章）、练习题自动判分和本地进度打卡。

## 技术栈

| 层 | 技术 |
|----|------|
| 前端 | React + TypeScript + Vite + Tailwind CSS（暗色极客风） |
| 代码编辑器 | CodeMirror 6 |
| 在线运行 | Pyodide（浏览器本地执行，CDN 加载） |
| 课程内容 | 静态 Markdown + JSON（前端直接加载，无需后端） |
| 进度 | 本地 localStorage（无需登录，按设备独立） |

> 网站可**独立运行**（纯静态）。`backend/` 是为后续扩展（登录、云端进度同步等）预留的 FastAPI 后端，当前非必需。

## 目录结构

```
.
├── frontend/                  # 前端（React + TS + Vite）
│   ├── public/content/        # 课程内容（静态，前端直接读取）
│   │   ├── courses.json       # 课程与章节元数据
│   │   ├── chapters/*.md      # 章节内容（Markdown）
│   │   └── exercises/*.json   # 每章练习题
│   ├── src/
│   │   ├── App.tsx            # 主布局（侧边栏 + 内容 + 代码运行器）
│   │   ├── components/        # CodeRunner / Sidebar / CourseView / ExerciseCard
│   │   └── lib/               # pyodide / storage / api
│   └── ...
├── backend/                   # 可选后端（FastAPI，预留）
│   ├── main.py
│   └── content/               # 后端版课程内容（与 frontend 同步）
└── vercel.json                # Vercel 部署配置
```

## 本地运行

只需前端即可：

```bash
cd frontend
npm install   # 或 pnpm install
npm run dev
```

浏览器打开 `http://localhost:5173`。

（可选）如需后端：`cd backend && pip install -r requirements.txt && uvicorn main:app --reload --port 8000`，但前端默认已不依赖后端。

## 部署到公网（Vercel）

1. 把项目推送到 GitHub（已配置根目录 `vercel.json`）。
2. 打开 [vercel.com](https://vercel.com) → 用 GitHub 登录 → **Add New → Project** → Import 仓库 `Python-dddddneg`。
3. Vercel 会自动读取 `vercel.json`（构建命令、输出目录已配好）。
4. 点 **Deploy**，几秒后得到公网地址 `https://xxx.vercel.app`。

> 也可用 Netlify / GitHub Pages 等任何静态托管，构建命令 `npm run build`、输出目录 `frontend/dist`。

## 如何添加/修改课程内容

课程内容以**静态文件**存放，直接编辑即可（改完重新构建部署）：

1. **新增章节**：在 `frontend/public/content/chapters/` 放 `章节id.md`，并在 `courses.json` 的 `chapters` 里登记。
2. **添加练习**：在 `frontend/public/content/exercises/` 放 `章节id.json`。

> 提示：`backend/content/` 是给可选后端用的副本，改内容时以 `frontend/public/content/` 为准（或两处同步）。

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
