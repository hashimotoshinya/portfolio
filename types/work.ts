export type WorkClassification = '受託開発' | 'スクール模擬案件' | '個人開発'

export type WorkStatus = '完成' | '継続中'

export type Work = {
  id: string
  slug: string
  title: string
  classification: WorkClassification
  category: string
  summary: string
  background?: string
  responsibilities: string[]
  features: string[]
  technologies: string[]
  challenges?: string[]
  solutions?: string[]
  tests: string[]
  teamSize: number
  role: string[]
  status: WorkStatus
  githubUrl?: string
  demoUrl?: string
  image?: string
  imageAlt?: string
  imageNote?: string
  isPublic: boolean
  featured: boolean
}

export type WorkDraft = Pick<
  Work,
  'id' | 'slug' | 'title' | 'classification' | 'category' | 'isPublic' | 'featured'
> &
  Partial<Omit<Work, 'id' | 'slug' | 'title' | 'classification' | 'category' | 'isPublic' | 'featured'>>
