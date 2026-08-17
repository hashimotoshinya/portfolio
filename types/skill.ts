export type SkillCategory =
  | 'Backend'
  | 'Frontend'
  | 'Database'
  | 'Test'
  | 'Infrastructure / Tools'
  | 'Other'

export type SkillExperienceType = '受託開発' | 'スクール模擬案件' | '個人開発' | '学習'

export type Skill = {
  id: string
  name: string
  category: SkillCategory
  experienceType: SkillExperienceType
  summary?: string
  relatedWorkIds?: string[]
}
