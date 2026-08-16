import { describe, expect, test } from 'vitest'

describe('shell check', () => {
  test('environment works', () => {
    expect(typeof process).toBe('object')
  })
})
