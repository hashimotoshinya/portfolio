export type ContentSectionId =
  | 'header'
  | 'hero'
  | 'about'
  | 'strengths'
  | 'skills'
  | 'works'
  | 'career'
  | 'github'
  | 'contact'
  | 'footer'

export type ContentSlot = {
  id: string
  label: string
  guidance: string
}

export type ContentSection = {
  id: ContentSectionId
  title: string
  description: string
  slots: ContentSlot[]
}
