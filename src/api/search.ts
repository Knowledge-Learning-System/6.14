import request from './request'

// 搜索结果接口
export interface SearchResult {
  id: number
  type: 'video' | 'document' | 'link'
  title: string
  description: string
  url: string
  highlight: string // 高亮的内容片段
  knowledgePointId?: string
  knowledgePointName?: string
  courseId?: number
  courseName?: string
  timestamp?: number // 视频时间戳（秒）
  createdAt?: string
}

export interface SearchParams {
  keyword: string
  type?: 'video' | 'document' | 'link' | 'all'
  courseId?: number
  page?: number
  pageSize?: number
}

export interface SearchResponse {
  videos: SearchResult[]
  documents: SearchResult[]
  links: SearchResult[]
  total: {
    videos: number
    documents: number
    links: number
  }
}

// 全文检索
export const search = (params: SearchParams) => {
  return request.get<SearchResponse, SearchResponse>('/search', { params })
}

// 搜索建议
export const getSearchSuggestions = (keyword: string) => {
  return request.get<string[], string[]>('/search/suggestions', {
    params: { keyword },
  })
}