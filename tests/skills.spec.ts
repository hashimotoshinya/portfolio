import { describe, expect, it } from 'vitest'
import { skills } from '../data/skills'
import { works } from '../data/works'

describe('skills', () => {
  it('各スキルに実装経験と関連する制作物を設定している', () => {
    for (const skill of skills) {
      expect(skill.summary).toBeTruthy()
      expect(skill.relatedWorkIds?.length).toBeGreaterThan(0)

      for (const relatedWorkId of skill.relatedWorkIds ?? []) {
        expect(works.some((work) => work.id === relatedWorkId && work.isPublic)).toBe(true)
      }
    }
  })
})
