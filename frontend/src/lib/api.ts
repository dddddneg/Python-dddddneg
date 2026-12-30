// 课程内容客户端 —— 从静态文件加载，无需后端
import type { Course, ChapterContent } from '../types'

const BASE = import.meta.env.BASE_URL + 'content'

async function getJson<T>(path: string): Promise<T> {
  const res = await fetch(`${BASE}${path}`)
  if (!res.ok) {
    throw new Error(`加载失败：${res.status} ${res.statusText}`)
  }
  return res.json() as Promise<T>
}

export async function fetchCourses(): Promise<Course[]> {
  return getJson<Course[]>('/courses.json')
}

export async function fetchChapter(courseId: string, chapterId: string): Promise<ChapterContent> {
  const courses = await fetchCourses()
  const course = courses.find((c) => c.id === courseId)
  const chapter = course?.chapters.find((ch) => ch.id === chapterId)
  if (!chapter) {
    throw new Error(`章节不存在：${chapterId}`)
  }

  const [mdRes, exRes] = await Promise.all([
    fetch(`${BASE}/chapters/${chapterId}.md`),
    fetch(`${BASE}/exercises/${chapterId}.json`),
  ])
  if (!mdRes.ok) {
    throw new Error(`章节内容加载失败：${mdRes.status}`)
  }
  const content = await mdRes.text()
  let exercises: ChapterContent['exercises'] = []
  if (exRes.ok) {
    exercises = await exRes.json()
  }
  return { id: chapter.id, title: chapter.title, content, exercises }
}
