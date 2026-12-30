"""Python 学习站 · 后端 API

提供课程列表与章节内容（Markdown + 练习题）的读取接口。
课程内容以文件形式存放在 content/ 目录，直接编辑文件即可更新。
"""
import json
from pathlib import Path

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="Python 学习站 API", version="0.1.0")

# 允许本地前端（Vite dev server）跨域访问；生产环境走反向代理时也可保留
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

CONTENT_DIR = Path(__file__).parent / "content"
COURSES_FILE = CONTENT_DIR / "courses.json"
CHAPTERS_DIR = CONTENT_DIR / "chapters"
EXERCISES_DIR = CONTENT_DIR / "exercises"


def _load_courses() -> list[dict]:
    if not COURSES_FILE.exists():
        return []
    return json.loads(COURSES_FILE.read_text(encoding="utf-8"))


@app.get("/api/health")
def health() -> dict:
    return {"status": "ok"}


@app.get("/api/courses")
def list_courses() -> list[dict]:
    return _load_courses()


@app.get("/api/courses/{course_id}/chapters/{chapter_id}")
def get_chapter(course_id: str, chapter_id: str) -> dict:
    course = next((c for c in _load_courses() if c.get("id") == course_id), None)
    if course is None:
        raise HTTPException(status_code=404, detail=f"课程不存在：{course_id}")

    chapter = next((ch for ch in course.get("chapters", []) if ch.get("id") == chapter_id), None)
    if chapter is None:
        raise HTTPException(status_code=404, detail=f"章节不存在：{chapter_id}")

    md_path = CHAPTERS_DIR / f"{chapter_id}.md"
    if not md_path.exists():
        raise HTTPException(status_code=404, detail=f"章节内容缺失：{chapter_id}.md")

    exercises: list[dict] = []
    ex_path = EXERCISES_DIR / f"{chapter_id}.json"
    if ex_path.exists():
        exercises = json.loads(ex_path.read_text(encoding="utf-8"))

    return {
        "id": chapter["id"],
        "title": chapter["title"],
        "content": md_path.read_text(encoding="utf-8"),
        "exercises": exercises,
    }
