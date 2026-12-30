// 后端 API 客户端
import type { Course, ChapterContent } from '../types'

const BASE = '/api'

async function request<T>(path: string): Promise<T> {
  const res = await fetch(`${BASE}${path}`)
  if (!res.ok) {
    throw new Error(`请求失败：${res.status} ${res.statusText}`)
  }
  return res.json() as Promise<T>
}

export function fetchCourses(): Promise<Course[]> {
  return request<Course[]>('/courses')
}

export function fetchChapter(courseId: string, chapterId: string): Promise<ChapterContent> {
  return request<ChapterContent>(`/courses/${courseId}/chapters/${chapterId}`)
}
