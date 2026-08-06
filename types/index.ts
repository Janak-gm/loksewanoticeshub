export type NoticeType = 'vacancy' | 'result' | 'admit_card' | 'syllabus_update' | 'other'

export interface Notice {
  id: number
  title: string
  type: NoticeType
  organization: string
  sourceUrl: string
  pdfUrl?: string
  pdfExternalUrl?: string
  categoryId?: number
  postId?: number
  postedDate?: string
  deadline?: string
  createdAt: string
}

export interface Summary {
  id: number
  noticeId: number
  internalSummary: string
  aiSummaryEn: string
  aiSummaryNp: string
  createdAt: string
}

export interface Syllabus {
  id: number
  title: string
  postId: number
  categoryId: number
  sourceUrl: string
  pdfExternalUrl: string
  fileSize?: number
  postedDate?: string
  version: number
  createdAt: string
}

export interface Category {
  id: number
  name: string
  slug: string
}

export interface Post {
  id: number
  categoryId: number
  title: string
  titleEn?: string
  slug: string
}

export interface User {
  id: number
  name?: string
  email: string
  image?: string
  createdAt: string
}

export interface Bookmark {
  id: number
  userId: number
  noticeId?: number
  syllabusId?: number
  createdAt: string
}

export interface FilterState {
  type?: NoticeType
  categoryId?: number
  organization?: string
  dateFrom?: string
  dateTo?: string
  search?: string
  page: number
}

export interface DashboardStats {
  newNoticesToday: number
  totalNotices: number
  totalBookmarks: number
  followedPosts: number
}
