import { describe, expect, it } from 'vitest'
import { contentOutline } from '../data/contentOutline'

describe('コンテンツの骨組み', () => {
  it('必要なセクションの入力枠を持つ', () => {
    expect(contentOutline.map((section) => section.id)).toEqual([
      'header',
      'hero',
      'about',
      'strengths',
      'skills',
      'works',
      'career',
      'github',
      'contact',
      'footer',
    ])

    expect(contentOutline.every((section) => section.slots.length > 0)).toBe(true)
  })
})
