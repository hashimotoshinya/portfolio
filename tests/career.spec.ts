import { describe, expect, it } from 'vitest'
import { career } from '../data/career'

describe('career', () => {
  it('各経験に現在の強みにつながる説明を設定している', () => {
    expect(career).toHaveLength(5)
    expect(career.every((item) => item.summary)).toBe(true)
  })
})
